
require('dotenv').config();

console.log("SMTP USER =>", process.env.SMTP_USER);
console.log("SMTP PASS LENGTH =>", process.env.SMTP_PASS?.length);
console.log("SMTP PASS RAW =>", process.env.SMTP_PASS);
const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('frontend')); // Serve your frontend files

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

// Contact form endpoint
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // Validation
    if (!name || !email || !message) {
      return res.status(400).json({ 
        ok: false, 
        error: 'All fields are required' 
      });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ 
        ok: false, 
        error: 'Invalid email format' 
      });
    }

    // Create transporter
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 465),
      secure: Number(process.env.SMTP_PORT || 465) === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });

    // Email content
    const mailOptions = {
      from: `"SpringTech Solutions" <${process.env.SMTP_USER}>`,
      to: process.env.TO_EMAIL,
      replyTo: email,
      subject: `New website inquiry from ${name}`,
      text: `
Name: ${name}
Email: ${email}

Message:
${message}

---
Sent from SpringTech Solutions website
      `,
      html: `
        <div style="font-family: system-ui, -apple-system, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #18181b; margin-bottom: 20px;">New Website Inquiry</h2>
          
          <div style="background: #f4f4f5; padding: 20px; border-radius: 12px; margin-bottom: 20px;">
            <p style="margin: 0 0 10px 0;"><strong>Name:</strong> ${name}</p>
            <p style="margin: 0 0 10px 0;"><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
          </div>
          
          <div style="background: #ffffff; border: 1px solid #e4e4e7; padding: 20px; border-radius: 12px;">
            <p style="margin: 0 0 10px 0; font-weight: 600;">Message:</p>
            <p style="margin: 0; white-space: pre-wrap; color: #52525b;">${message}</p>
          </div>
          
          <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e4e4e7; color: #71717a; font-size: 14px;">
            <p style="margin: 0;">Sent from SpringTech Solutions website</p>
          </div>
        </div>
      `
    };

    // Send email
    await transporter.sendMail(mailOptions);

    // Success response
    res.json({ 
      ok: true, 
      message: 'Email sent successfully' 
    });

  } catch (error) {
    console.error('Contact form error:', error);
    res.status(500).json({ 
      ok: false, 
      error: 'Failed to send email. Please try again.' 
    });
  }
});

// 404 handler for API routes
app.use('/api/*', (req, res) => {
  res.status(404).json({ 
    ok: false, 
    error: 'API endpoint not found' 
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
  console.log(`📧 Contact API available at http://localhost:${PORT}/api/contact`);
});