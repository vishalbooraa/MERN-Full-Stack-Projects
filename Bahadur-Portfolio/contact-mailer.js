const nodemailer = require('nodemailer');

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

async function sendContactEmails({ name, email, message }) {
  const senderAddress = process.env.EMAIL_USER;
  const senderPassword = process.env.EMAIL_PASS;

  if (!senderAddress || !senderPassword) {
    throw new Error('Email configuration is missing');
  }

  const adminAddress = process.env.ADMIN_EMAIL || senderAddress;
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replace(/\n/g, '<br>');
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: senderAddress, pass: senderPassword }
  });

  await transporter.sendMail({
    from: `"Bahadur Singh" <${senderAddress}>`,
    to: adminAddress,
    replyTo: email,
    subject: `New Contact Form Submission from ${name}`,
    html: `
      <h2>New Message from Portfolio Contact Form</h2>
      <p><strong>Name:</strong> ${safeName}</p>
      <p><strong>Email:</strong> ${safeEmail}</p>
      <p><strong>Message:</strong></p>
      <p>${safeMessage}</p>
    `,
    text: `New Message from Portfolio Contact Form\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
  });

  await transporter.sendMail({
    from: `"Bahadur Singh" <${senderAddress}>`,
    to: email,
    replyTo: adminAddress,
    subject: 'Thank you for contacting Bahadur Singh',
    html: `
      <h2>Hello ${safeName},</h2>
      <p>Thank you for reaching out! I've received your message and will get back to you as soon as possible.</p>
      <p>Best regards,<br>Bahadur Singh</p>
    `,
    text: `Hello ${name},\n\nThank you for reaching out! I've received your message and will get back to you as soon as possible.\n\nBest regards,\nBahadur Singh`
  });
}

module.exports = { sendContactEmails };
