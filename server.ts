import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import multer from 'multer';
import nodemailer from 'nodemailer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const CSRF_SECRET = process.env.SESSION_SECRET && process.env.SESSION_SECRET.length >= 16
  ? process.env.SESSION_SECRET
  : crypto.randomBytes(32).toString('hex');

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 8;
const ipSubmissionHistory = new Map<string, number[]>();

const ALLOWED_SERVICES = new Set([
  'General Plumbing & Diagnostics',
  'Plumbing Installations',
  'Plumbing Repairs & Leak Resolution',
  'Water Supply & Pipework',
  'Water Heating Systems',
  'Bathroom & Kitchen Plumbing',
  'Drainage & Flow Maintenance',
  'Other Plumbing Project',
]);

function signCsrfToken(): string {
  const issuedAt = Date.now().toString(36);
  const nonce = crypto.randomBytes(16).toString('hex');
  const payload = `${issuedAt}.${nonce}`;
  const sig = crypto.createHmac('sha256', CSRF_SECRET).update(payload).digest('hex');
  return `${payload}.${sig}`;
}

function verifyCsrfToken(token: string): { valid: boolean; reason?: string } {
  if (!token || typeof token !== 'string') {
    return { valid: false, reason: 'Missing security token.' };
  }
  const parts = token.split('.');
  if (parts.length !== 3) {
    return { valid: false, reason: 'Malformed security token.' };
  }
  const [issuedAtB36, nonce, providedSig] = parts;
  if (!issuedAtB36 || !nonce || !providedSig) {
    return { valid: false, reason: 'Incomplete security token.' };
  }
  const payload = `${issuedAtB36}.${nonce}`;
  const expectedSig = crypto.createHmac('sha256', CSRF_SECRET).update(payload).digest('hex');

  const providedBuf = Buffer.from(providedSig, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');
  if (providedBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(providedBuf, expectedBuf)) {
    return { valid: false, reason: 'Security token verification failed.' };
  }

  const issuedAt = Number.parseInt(issuedAtB36, 36);
  if (!Number.isFinite(issuedAt)) {
    return { valid: false, reason: 'Invalid token timestamp.' };
  }
  const ageMs = Date.now() - issuedAt;
  if (ageMs < 1500) {
    return { valid: false, reason: 'Submission occurred too rapidly. Please review your details and submit again.' };
  }
  if (ageMs > 2 * 60 * 60 * 1000) {
    return { valid: false, reason: 'Security token expired. Please refresh the form and try again.' };
  }
  return { valid: true };
}

function isAllowedImageBuffer(buf: Buffer, mimeType: string): boolean {
  if (buf.length < 12) return false;
  if (mimeType === 'image/jpeg') {
    return buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  }
  if (mimeType === 'image/png') {
    return buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47;
  }
  if (mimeType === 'image/webp') {
    return (
      buf.subarray(0, 4).toString('ascii') === 'RIFF' &&
      buf.subarray(8, 12).toString('ascii') === 'WEBP'
    );
  }
  return false;
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipSubmissionHistory.get(ip) || []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipSubmissionHistory.set(ip, timestamps);
    return false;
  }
  timestamps.push(now);
  ipSubmissionHistory.set(ip, timestamps);
  return true;
}

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 5,
  },
  fileFilter: (_req, file, cb) => {
    const allowedMimes = new Set(['image/jpeg', 'image/png', 'image/webp']);
    if (!allowedMimes.has(file.mimetype)) {
      cb(new Error('Only JPEG, PNG, and WebP photographs are supported.'));
      return;
    }
    cb(null, true);
  },
});

function cleanText(input: unknown, maxLen: number): string {
  if (typeof input !== 'string') return '';
  return input.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, maxLen);
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '256kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    const smtpConfigured = Boolean(
      process.env.CONTACT_TO_EMAIL &&
        process.env.SMTP_HOST &&
        process.env.SMTP_USER &&
        process.env.SMTP_PASS
    );
    res.json({ ok: true, smtpConfigured });
  });

  app.get('/api/csrf-token', (_req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json({ csrfToken: signCsrfToken() });
  });

  app.post(
    '/api/enquiry',
    (req: Request, res: Response, next: NextFunction) => {
      upload.array('photos', 5)(req, res, (err: unknown) => {
        if (err instanceof multer.MulterError) {
          res.status(400).json({
            ok: false,
            error:
              err.code === 'LIMIT_FILE_SIZE'
                ? 'Each uploaded photograph must be 5 MB or smaller.'
                : 'Up to 5 photographs may be attached.',
          });
          return;
        }
        if (err instanceof Error) {
          res.status(400).json({ ok: false, error: err.message });
          return;
        }
        next();
      });
    },
    async (req: Request, res: Response) => {
      try {
        const requestedWith = req.get('X-Requested-With');
        if (requestedWith !== 'XMLHttpRequest') {
          res.status(403).json({ ok: false, error: 'Invalid request header.' });
          return;
        }

        const clientIp = req.ip || 'unknown';
        if (!checkRateLimit(clientIp)) {
          res.status(429).json({
            ok: false,
            error: 'Too many enquiries submitted recently. Please wait a few minutes or message @functional_plumbing_solutions on Instagram.',
          });
          return;
        }

        const body = req.body as Record<string, unknown>;
        const honeypot = cleanText(body.companyWebsite, 200);
        if (honeypot.length > 0) {
          res.status(400).json({ ok: false, error: 'Spam check failed.' });
          return;
        }

        const csrfCheck = verifyCsrfToken(cleanText(body.csrfToken, 300));
        if (!csrfCheck.valid) {
          res.status(403).json({ ok: false, error: csrfCheck.reason || 'Security check failed.' });
          return;
        }

        const name = cleanText(body.name, 120);
        const phone = cleanText(body.phone, 40);
        const email = cleanText(body.email, 160);
        const location = cleanText(body.location, 160);
        const service = cleanText(body.service, 100);
        const description = cleanText(body.description, 3000);

        const fieldErrors: Record<string, string> = {};
        if (name.length < 2) {
          fieldErrors.name = 'Please enter your name (at least 2 characters).';
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
          fieldErrors.email = 'Please enter a valid email address.';
        }
        if (phone.length < 7 || !/^[+\d\s().-]{7,40}$/.test(phone)) {
          fieldErrors.phone = 'Please enter a valid telephone number.';
        }
        if (location.length < 2) {
          fieldErrors.location = 'Please provide your city, neighborhood, or service location.';
        }
        if (!ALLOWED_SERVICES.has(service)) {
          fieldErrors.service = 'Please select a plumbing service category.';
        }
        if (description.length < 15) {
          fieldErrors.description = 'Please describe your plumbing project (at least 15 characters).';
        }

        const files = (req.files as Express.Multer.File[] | undefined) || [];
        for (const file of files) {
          if (!isAllowedImageBuffer(file.buffer, file.mimetype)) {
            fieldErrors.photos = 'One or more uploaded files do not appear to be valid JPEG, PNG, or WebP images.';
            break;
          }
        }

        if (Object.keys(fieldErrors).length > 0) {
          res.status(422).json({
            ok: false,
            error: 'Please review the highlighted fields before submitting.',
            fieldErrors,
          });
          return;
        }

        const referenceId = `FPS-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
        const contactToEmail = cleanText(process.env.CONTACT_TO_EMAIL, 200);
        const smtpHost = cleanText(process.env.SMTP_HOST, 200);
        const smtpUser = cleanText(process.env.SMTP_USER, 200);
        const smtpPass = typeof process.env.SMTP_PASS === 'string' ? process.env.SMTP_PASS : '';
        const smtpPort = Number(process.env.SMTP_PORT) || 587;
        const smtpSecure = process.env.SMTP_SECURE === 'true';
        const smtpFrom = cleanText(process.env.SMTP_FROM, 200) || smtpUser;

        if (!contactToEmail || !smtpHost || !smtpUser || !smtpPass) {
          res.status(200).json({
            ok: true,
            deliveryStatus: 'awaiting_smtp_configuration',
            referenceId,
            photoCount: files.length,
            message:
              'Your project details passed validation, however automated email delivery is not configured yet because an official business destination email and SMTP credentials have not been added. To reach the plumber directly right now, please message @functional_plumbing_solutions on Instagram DM.',
          });
          return;
        }

        const transporter = nodemailer.createTransport({
          host: smtpHost,
          port: smtpPort,
          secure: smtpSecure,
          auth: {
            user: smtpUser,
            pass: smtpPass,
          },
        });

        const plainTextBody = [
          `New Project Enquiry — Functional Plumbing Solutions`,
          `Reference: ${referenceId}`,
          `Submitted: ${new Date().toISOString()}`,
          ``,
          `Name: ${name}`,
          `Phone: ${phone}`,
          `Email: ${email}`,
          `Location: ${location}`,
          `Service Required: ${service}`,
          `Attached Photographs: ${files.length}`,
          ``,
          `Project Description:`,
          description,
        ].join('\n');

        await transporter.sendMail({
          from: smtpFrom,
          to: contactToEmail,
          replyTo: email,
          subject: `[${referenceId}] Plumbing Enquiry: ${service} (${location})`,
          text: plainTextBody,
          attachments: files.map((file, idx) => ({
            filename: `project-photo-${idx + 1}-${file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_')}`,
            content: file.buffer,
            contentType: file.mimetype,
          })),
        });

        res.status(200).json({
          ok: true,
          deliveryStatus: 'sent',
          referenceId,
          photoCount: files.length,
          message: `Your project enquiry (${referenceId}) has been dispatched via SMTP. You can also follow up directly via Instagram DM at @functional_plumbing_solutions.`,
        });
      } catch (err) {
        console.error('Enquiry handling error:', err);
        res.status(500).json({
          ok: false,
          error: 'An unexpected server error occurred while processing your enquiry. Please try again or contact @functional_plumbing_solutions via Instagram DM.',
        });
      }
    }
  );

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { index: false }));
    app.get('/{*splat}', (_req: Request, res: Response) => {
      const indexPath = path.join(distDir, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Functional Plumbing Solutions server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
