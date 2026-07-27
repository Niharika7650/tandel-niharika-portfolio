# Portfolio (Starter)

This is a minimal Vite + React starter scaffold for the Full Stack Developer portfolio project.

Getting started:

```bash
cd Portfolio/portfolio
npm install
npm run dev
```

Next step: set up Tailwind CSS and global styles.

Email (Contact form) setup (EmailJS)
1. Create a free account at https://www.emailjs.com and add an email service (e.g., Gmail, or an SMTP service).
2. Create an EmailJS template with fields: `from_name`, `from_email`, `subject`, `message`.
3. Copy your **Service ID**, **Template ID**, and **Public Key** from the EmailJS dashboard.
4. Create a `.env` file in the project root (next to `package.json`) and set the variables shown in `.env.example`:

```env
# .env
VITE_EMAILJS_SERVICE_ID=service_XXXX
VITE_EMAILJS_TEMPLATE_ID=template_YYYY
VITE_EMAILJS_PUBLIC_KEY=user_ZZZZ
```

5. Restart the dev server (`npm run dev`) so Vite picks up the environment variables.

Notes & debugging
- If EmailJS variables are missing, the contact form will surface an error message telling you to add them to `.env`.
- To test sending locally, use a real Service/Template/Public key pair from EmailJS and check the EmailJS dashboard for delivery logs.
- Common error: mismatched template field names — ensure the template expects `from_name`, `from_email`, `subject`, and `message`.

