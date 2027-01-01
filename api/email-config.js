export default function handler(_req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json({
    serviceId: (process.env.VITE_EMAILJS_SERVICE_ID || '').trim(),
    templateId: (process.env.VITE_EMAILJS_TEMPLATE_ID || '').trim(),
    publicKey: (process.env.VITE_EMAILJS_PUBLIC_KEY || '').trim()
  });
}
