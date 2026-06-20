const fs = require('fs');
const path = require('path');
const nodemailer = require('nodemailer');

// Configuration via environment variables:
// SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, FROM_EMAIL (optional), TO_EMAIL (optional)

const SMTP_HOST = process.env.SMTP_HOST;
const SMTP_PORT = process.env.SMTP_PORT || 465;
const SMTP_USER = process.env.SMTP_USER;
const SMTP_PASS = process.env.SMTP_PASS;
const FROM_EMAIL = process.env.FROM_EMAIL || SMTP_USER;
const TO_EMAIL = process.env.TO_EMAIL || 'pawanmudgade@gmail.com';

if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
  console.error('Missing SMTP configuration. Set SMTP_HOST, SMTP_USER and SMTP_PASS environment variables.');
  process.exit(1);
}

async function collectAttachments() {
  const attachments = [];
  const reportDir = path.join(__dirname, 'playwright-report');
  const screenshotsDir = path.join(__dirname, 'screenshots');

  // Attach index.html if present
  const indexHtml = path.join(reportDir, 'index.html');
  if (fs.existsSync(indexHtml)) {
    attachments.push({ filename: 'playwright-report-index.html', path: indexHtml });
  }

  // Attach any files in playwright-report root
  if (fs.existsSync(reportDir)) {
    const files = fs.readdirSync(reportDir).filter(f => f !== 'index.html');
    for (const f of files) {
      const p = path.join(reportDir, f);
      if (fs.statSync(p).isFile()) attachments.push({ filename: `playwright-report-${f}`, path: p });
    }
  }

  // Attach screenshots
  if (fs.existsSync(screenshotsDir)) {
    const shots = fs.readdirSync(screenshotsDir).filter(f => /\.png$/.test(f));
    for (const s of shots) {
      attachments.push({ filename: s, path: path.join(screenshotsDir, s) });
    }
  }

  return attachments;
}

async function send() {
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: Number(SMTP_PORT) === 465,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  });

  const attachments = await collectAttachments();

  const info = await transporter.sendMail({
    from: FROM_EMAIL,
    to: TO_EMAIL,
    subject: `Playwright Test Report - ${new Date().toISOString()}`,
    text: 'Attached Playwright report and screenshots from the latest test run.',
    attachments,
  });

  console.log('Message sent: %s', info.messageId);
}

send().catch(err => {
  console.error('Failed to send report:', err);
  process.exit(1);
});
