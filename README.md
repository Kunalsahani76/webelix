
# Premium Digital Agency Website

This is a code bundle for Premium Digital Agency Website. The original project is available at https://www.figma.com/design/RW5K6ONmyonsYbKd7C7oKV/Premium-Digital-Agency-Website.

## Contact Form Email Setup

The contact form now sends emails via EmailJS directly from frontend.

1. Install dependencies:
`npm i`
2. Create env file:
`cp .env.example .env`
3. Fill `.env` with your EmailJS keys:
- `VITE_EMAILJS_SERVICE_ID`
- `VITE_EMAILJS_TEMPLATE_ID`
- `VITE_EMAILJS_PUBLIC_KEY`
4. Start frontend:
`npm run dev`

When someone submits the form, email is sent through EmailJS.

## EmailJS Template Params

In your EmailJS template, use these variables:
- `{{from_name}}`
- `{{from_email}}`
- `{{phone}}`
- `{{message}}`
- `{{to_email}}` (set/allow this param for `kunalsahani76@gmail.com`)
  
