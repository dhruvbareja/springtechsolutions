# SpringTech Solutions Website

High-trust websites for growing businesses. Design + development + content, delivered in milestones.

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Environment Variables
```bash
# Copy the example file
cp .env.example .env

# Edit .env with your SMTP credentials
```

### 3. Configure SMTP (Email)

Choose one of these providers:

#### **Option A: Gmail (Easiest for testing)**
1. Enable 2-Factor Authentication on your Gmail account
2. Generate an App Password: https://myaccount.google.com/apppasswords
3. Add to `.env`:
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-16-char-app-password
TO_EMAIL=hello@springtechsolutions.com
```

#### **Option B: SendGrid (Recommended for production)**
1. Sign up at https://sendgrid.com (Free tier: 100 emails/day)
2. Create an API key
3. Add to `.env`:
```env
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=465
SMTP_USER=apikey
SMTP_PASS=your-sendgrid-api-key
TO_EMAIL=hello@springtechsolutions.com
```

#### **Option C: Mailgun**
1. Sign up at https://mailgun.com
2. Get SMTP credentials from dashboard
3. Add to `.env`

### 4. Run the Server

**Development (with auto-reload):**
```bash
npm run dev
```

**Production:**
```bash
npm start
```

Server will run on `http://localhost:3000`

---

## 📁 Project Structure

```
springtechsolutions/
├── frontend/              # Frontend files
│   ├── index.html        # Main HTML file
│   ├── style.css         # Styles
│   ├── script.js         # Client-side JavaScript
│   └── assets/           # Images, etc.
├── api/                  # API endpoints (legacy)
│   └── contact.js        # Contact form handler (now in server.js)
├── server.js             # Express server
├── package.json          # Dependencies
├── .env                  # Environment variables (create this)
├── .env.example          # Environment template
├── .gitignore           # Git ignore rules
└── README.md            # This file
```

---

## 🔧 API Endpoints

### `POST /api/contact`
Handle contact form submissions

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "I'd like to discuss a project..."
}
```

**Success Response:**
```json
{
  "ok": true,
  "message": "Email sent successfully"
}
```

**Error Response:**
```json
{
  "ok": false,
  "error": "Error message here"
}
```

---

## 🚢 Deployment Options

### **Option 1: Vercel (Easiest)**
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Add environment variables in Vercel dashboard.

### **Option 2: Heroku**
```bash
# Install Heroku CLI
# Login
heroku login

# Create app
heroku create springtech-solutions

# Add environment variables
heroku config:set SMTP_HOST=smtp.gmail.com
heroku config:set SMTP_PORT=465
heroku config:set SMTP_USER=your-email@gmail.com
heroku config:set SMTP_PASS=your-password
heroku config:set TO_EMAIL=hello@springtechsolutions.com

# Deploy
git push heroku main
```

### **Option 3: DigitalOcean App Platform**
1. Connect GitHub repo
2. Set environment variables in dashboard
3. Deploy

### **Option 4: Railway**
1. Sign up at https://railway.app
2. Connect GitHub
3. Add environment variables
4. Deploy

---

## 🧪 Testing the Contact Form

### Test Locally:
```bash
# Using curl
curl -X POST http://localhost:3000/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "message": "This is a test message"
  }'

# Or use Postman/Insomnia
```

### Test from Frontend:
1. Open `http://localhost:3000` in browser
2. Fill out contact form
3. Check your `TO_EMAIL` inbox

---

## 🔐 Security Notes

1. **Never commit `.env` file** - It contains sensitive credentials
2. **Use app-specific passwords** - Don't use your main Gmail password
3. **Rate limiting** - Consider adding rate limiting in production (e.g., express-rate-limit)
4. **CORS** - Configure CORS properly for production domain

---

## 📝 Environment Variables

| Variable | Required | Description | Example |
|----------|----------|-------------|---------|
| `SMTP_HOST` | Yes | SMTP server hostname | `smtp.gmail.com` |
| `SMTP_PORT` | Yes | SMTP port (usually 465 or 587) | `465` |
| `SMTP_USER` | Yes | SMTP username/email | `your-email@gmail.com` |
| `SMTP_PASS` | Yes | SMTP password/API key | `abcd1234efgh5678` |
| `TO_EMAIL` | Yes | Where to send form submissions | `hello@springtechsolutions.com` |
| `PORT` | No | Server port (default: 3000) | `3000` |

---

## 🐛 Troubleshooting

### Email not sending?
1. Check `.env` file exists and has correct values
2. Verify SMTP credentials are correct
3. For Gmail: Enable 2FA and use App Password
4. Check server logs for error messages
5. Test SMTP connection: `telnet smtp.gmail.com 465`

### Port already in use?
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or change PORT in .env
PORT=4000
```

### Frontend not loading?
- Make sure frontend files are in `frontend/` directory
- Check server logs for 404 errors
- Verify `app.use(express.static('frontend'))` in server.js

---

## 📞 Support

- **Email:** hello@springtechsolutions.com
- **WhatsApp:** +91-XXXXXXXXXX

---

## 📄 License

© 2025 SpringTech Solutions. All rights reserved.