import 'dotenv/config';
import express, { type Request, type Response, type NextFunction } from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import nodemailer from 'nodemailer';
import multer from 'multer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const MAIL_TO = (process.env.MAIL_TO || 'info@rheinfinanz.com').trim();
const MAX_FILES = 20;
const MAX_SINGLE_FILE_BYTES = 15 * 1024 * 1024; // 15 MB per file
const MAX_TOTAL_UPLOAD_BYTES = 25 * 1024 * 1024; // 25 MB total per submission

const ALLOWED_EXTENSIONS = ['.pdf', '.jpg', '.jpeg', '.png'];
const ALLOWED_MIME_TYPES = new Set(['application/pdf', 'image/jpeg', 'image/png']);
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Simple in-memory rate limiter (15 submissions per 15 minutes per IP)
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 15;
const rateBuckets = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateBuckets.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateBuckets.set(ip, timestamps);
  return false;
}

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim().slice(0, 200);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeFilename(name: string): string {
  const base = path.basename(name).replace(/[^a-zA-Z0-9._-]/g, '_');
  return base.slice(0, 140) || 'dokument';
}

function hasValidMagicBytes(buffer: Buffer, filename: string, mimeType: string): boolean {
  if (buffer.length < 4) return false;
  const lower = filename.toLowerCase();

  // PDF: %PDF-
  if (lower.endsWith('.pdf') || mimeType === 'application/pdf') {
    return (
      buffer[0] === 0x25 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x44 &&
      buffer[3] === 0x46
    );
  }

  // JPEG: FF D8 FF
  if (lower.endsWith('.jpg') || lower.endsWith('.jpeg') || mimeType === 'image/jpeg') {
    return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }

  // PNG: 89 50 4E 47
  if (lower.endsWith('.png') || mimeType === 'image/png') {
    return (
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47
    );
  }

  return false;
}

function getSmtpConfig() {
  const host = (process.env.SMTP_HOST || 'smtp.strato.de').trim();
  const user = (process.env.SMTP_USER || 'info@rheinfinanz.com').trim();
  const pass = process.env.SMTP_PASS?.trim();
  const port = Number(process.env.SMTP_PORT) || 465;
  const secureEnv = process.env.SMTP_SECURE?.trim().toLowerCase();
  const secure = secureEnv ? secureEnv === 'true' : port === 465;
  const from = (process.env.MAIL_FROM || user).trim();

  if (!pass) {
    return null;
  }

  return { host, port, secure, user, pass, from };
}

function createTransporter() {
  const cfg = getSmtpConfig();
  if (!cfg) return null;

  return {
    from: cfg.from,
    transporter: nodemailer.createTransport({
      host: cfg.host,
      port: cfg.port,
      secure: cfg.secure,
      auth: {
        user: cfg.user,
        pass: cfg.pass,
      },
      connectionTimeout: 15000,
      greetingTimeout: 15000,
      socketTimeout: 30000,
    }),
  };
}

function buildHtmlTable(title: string, rows: Array<[string, string]>): string {
  const rowsHtml = rows
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid #ece9e1;font-weight:600;color:#1E2229;width:36%;vertical-align:top;">${escapeHtml(label)}</td>
          <td style="padding:10px 14px;border-bottom:1px solid #ece9e1;color:#374151;vertical-align:top;white-space:pre-line;">${escapeHtml(value)}</td>
        </tr>`
    )
    .join('');

  return `
    <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;background:#F7F6F2;padding:24px;">
      <div style="max-width:640px;margin:0 auto;background:#ffffff;border-radius:16px;border:1px solid #e8e4da;overflow:hidden;">
        <div style="background:#1E2229;padding:20px 24px;border-bottom:3px solid #c4a323;">
          <div style="font-size:12px;letter-spacing:1.4px;text-transform:uppercase;color:#c4a323;font-weight:700;">Rhein-Finanz · Automatische Weiterleitung</div>
          <h1 style="margin:6px 0 0;font-size:20px;color:#ffffff;font-weight:700;">${escapeHtml(title)}</h1>
        </div>
        <div style="padding:20px 24px;">
          <table style="width:100%;border-collapse:collapse;font-size:14px;">
            ${rowsHtml}
          </table>
        </div>
        <div style="padding:14px 24px;background:#faf9f6;border-top:1px solid #ece9e1;font-size:12px;color:#6b7280;">
          Versendet direkt über Ihre Rhein-Finanz Website an ${escapeHtml(MAIL_TO)}.
        </div>
      </div>
    </div>
  `;
}

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    files: MAX_FILES,
    fileSize: MAX_SINGLE_FILE_BYTES,
    fields: 30,
    fieldSize: 50 * 1024,
  },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (!ALLOWED_EXTENSIONS.includes(ext) || !ALLOWED_MIME_TYPES.has(file.mimetype)) {
      cb(new Error('Nur PDF-, JPG- oder PNG-Dateien sind zulässig.'));
      return;
    }
    cb(null, true);
  },
});

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '100kb' }));

  // 1. Unified JSON Form Endpoint for all calculators & inquiry forms
  app.post('/api/submit-form', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        success: false,
        message: 'Zu viele Anfragen in kurzer Zeit. Bitte warten Sie einige Minuten.',
      });
      return;
    }

    const body = req.body;
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      res.status(400).json({ success: false, message: 'Ungültige Formulardaten.' });
      return;
    }

    const mailer = createTransporter();
    if (!mailer) {
      res.status(503).json({
        success: false,
        code: 'SMTP_NOT_CONFIGURED',
        message:
          'Der direkte E-Mail-Versand ist noch nicht eingerichtet (SMTP-Zugangsdaten fehlen in den Server-Einstellungen). Bitte senden Sie Ihre Anfrage vorübergehend direkt an info@rheinfinanz.com.',
      });
      return;
    }

    const rawSubject =
      typeof body._subject === 'string' && body._subject.trim()
        ? body._subject
        : 'Neue Anfrage über Rhein-Finanz';
    const subject = sanitizeHeaderValue(rawSubject);

    const rawReplyTo =
      typeof body._replyto === 'string'
        ? body._replyto
        : typeof body.Email === 'string'
        ? body.Email
        : typeof body.email === 'string'
        ? body.email
        : '';
    const replyTo = EMAIL_REGEX.test(rawReplyTo.trim()) ? sanitizeHeaderValue(rawReplyTo) : undefined;

    const rows: Array<[string, string]> = [];
    for (const [key, val] of Object.entries(body)) {
      if (key.startsWith('_')) continue;
      if (val === undefined || val === null) continue;
      const cleanKey = key.replace(/_/g, ' ').slice(0, 80);
      const cleanVal = String(val).trim().slice(0, 3000);
      if (cleanVal) {
        rows.push([cleanKey, cleanVal]);
      }
    }

    if (rows.length === 0) {
      res.status(400).json({ success: false, message: 'Bitte füllen Sie die erforderlichen Felder aus.' });
      return;
    }

    rows.push(['Eingegangen am', new Date().toLocaleString('de-DE', { timeZone: 'Europe/Berlin' })]);

    const plainText = rows.map(([k, v]) => `${k}: ${v}`).join('\n');
    const html = buildHtmlTable(subject, rows);

    try {
      await mailer.transporter.sendMail({
        from: `"Rhein-Finanz Website" <${mailer.from}>`,
        to: MAIL_TO,
        replyTo,
        subject,
        text: plainText,
        html,
      });

      res.json({ success: true, message: 'Anfrage erfolgreich übermittelt.' });
    } catch (err) {
      console.error('SMTP sendMail error (/api/submit-form):', err instanceof Error ? err.message : err);
      res.status(502).json({
        success: false,
        message:
          'Die E-Mail konnte über den Mailserver momentan nicht zugestellt werden. Bitte versuchen Sie es erneut oder schreiben Sie direkt an info@rheinfinanz.com.',
      });
    }
  });

  // 2. Kundenportal Multipart Document Upload Endpoint
  app.post(
    '/api/kundenportal/upload',
    (req: Request, res: Response, next: NextFunction) => {
      const clientIp = req.ip || 'unknown';
      if (isRateLimited(clientIp)) {
        res.status(429).json({
          success: false,
          message: 'Zu viele Übermittlungen in kurzer Zeit. Bitte warten Sie einige Minuten.',
        });
        return;
      }

      upload.any()(req, res, (err) => {
        if (err) {
          if (err instanceof multer.MulterError) {
            if (err.code === 'LIMIT_FILE_SIZE') {
              res.status(400).json({
                success: false,
                message: 'Eine einzelne Datei ist größer als 15 MB. Bitte verkleinern Sie die Datei.',
              });
              return;
            }
            if (err.code === 'LIMIT_FILE_COUNT') {
              res.status(400).json({
                success: false,
                message: `Maximal ${MAX_FILES} Dateien pro Übermittlung möglich.`,
              });
              return;
            }
          }
          res.status(400).json({
            success: false,
            message: err instanceof Error ? err.message : 'Fehler beim Verarbeiten der Dateien.',
          });
          return;
        }
        next();
      });
    },
    async (req: Request, res: Response) => {
      const mailer = createTransporter();
      if (!mailer) {
        res.status(503).json({
          success: false,
          code: 'SMTP_NOT_CONFIGURED',
          message:
            'Der direkte E-Mail-Versand ist noch nicht eingerichtet (SMTP-Zugangsdaten fehlen in den Server-Einstellungen). Bitte senden Sie Ihre Unterlagen vorübergehend direkt an info@rheinfinanz.com.',
        });
        return;
      }

      const name = typeof req.body?.Name === 'string' ? req.body.Name.trim() : '';
      const email = typeof req.body?.Email === 'string' ? req.body.Email.trim() : '';
      const files = Array.isArray(req.files) ? (req.files as Express.Multer.File[]) : [];

      if (!name || name.length > 150) {
        res.status(400).json({ success: false, message: 'Bitte geben Sie Ihren Vor- und Nachnamen ein.' });
        return;
      }

      if (!EMAIL_REGEX.test(email)) {
        res.status(400).json({ success: false, message: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.' });
        return;
      }

      if (files.length === 0) {
        res.status(400).json({ success: false, message: 'Bitte laden Sie mindestens eine Datei hoch.' });
        return;
      }

      const totalBytes = files.reduce((sum, f) => sum + f.size, 0);
      if (totalBytes > MAX_TOTAL_UPLOAD_BYTES) {
        res.status(400).json({
          success: false,
          message: 'Die Gesamtgröße aller Dateien überschreitet 25 MB. Bitte senden Sie die Unterlagen in zwei Schritten.',
        });
        return;
      }

      // Verify real file signatures (magic bytes) before attaching
      for (const file of files) {
        if (!hasValidMagicBytes(file.buffer, file.originalname, file.mimetype)) {
          res.status(400).json({
            success: false,
            message: `Die Datei „${file.originalname}“ ist keine gültige PDF-, JPG- oder PNG-Datei.`,
          });
          return;
        }
      }

      const subject = sanitizeHeaderValue(`Kundenportal Unterlagen: ${name} – Rhein-Finanz`);
      const rows: Array<[string, string]> = [
        ['Vor- und Nachname', name],
        ['E-Mail-Adresse', email],
        ['Anzahl Dateien', `${files.length} Datei(en) (${(totalBytes / (1024 * 1024)).toFixed(2).replace('.', ',')} MB)`],
        ['Personalausweis', String(req.body?.Personalausweis || 'Keine Datei hochgeladen')],
        ['Gehaltsabrechnungen', String(req.body?.Gehaltsabrechnungen || 'Keine Datei hochgeladen')],
        ['Kontoauszüge', String(req.body?.Kontoauszüge || 'Keine Datei hochgeladen')],
        ['Weitere Unterlagen', String(req.body?.['Weitere Unterlagen'] || 'Keine Datei hochgeladen')],
        ['Datenschutzhinweise', 'Zur Kenntnis genommen'],
        ['Eingegangen am', new Date().toLocaleString('de-DE', { timeZone: 'Europe/Berlin' })],
      ];

      const attachments = files.map((file) => ({
        filename: sanitizeFilename(file.originalname),
        content: file.buffer,
        contentType: file.mimetype,
      }));

      try {
        await mailer.transporter.sendMail({
          from: `"Rhein-Finanz Kundenportal" <${mailer.from}>`,
          to: MAIL_TO,
          replyTo: sanitizeHeaderValue(email),
          subject,
          text: rows.map(([k, v]) => `${k}: ${v}`).join('\n'),
          html: buildHtmlTable(subject, rows),
          attachments,
        });

        res.json({ success: true, message: 'Unterlagen erfolgreich übermittelt.' });
      } catch (err) {
        console.error('SMTP sendMail error (/api/kundenportal/upload):', err instanceof Error ? err.message : err);
        res.status(502).json({
          success: false,
          message:
            'Die Unterlagen konnten über den Mailserver momentan nicht zugestellt werden. Bitte versuchen Sie es erneut oder senden Sie sie direkt an info@rheinfinanz.com.',
        });
      }
    }
  );

  // Serve Vite dev middleware in development or static dist in production
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Rhein-Finanz server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
