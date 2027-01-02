module.exports = function handler(_req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json({
    serviceId: (process.env.VITE_EMAILJS_SERVICE_ID || 'service_8s1xkdj').trim(),
    templateId: (process.env.VITE_EMAILJS_TEMPLATE_ID || 'template_47xqi0b').trim(),
    publicKey: (process.env.VITE_EMAILJS_PUBLIC_KEY || '2yjJFxIzgIcBcKf9-').trim()
  });
};
