// Free silent serverless endpoint (Vercel Functions — zero extra packages needed).
// Sends portfolio messages directly to your WhatsApp (via CallMeBot) and/or Gmail (via Web3Forms)
// without opening WhatsApp or exposing any API keys in browser code.
//
// Required server-side environment variables (set in Vercel Project Settings -> Environment Variables):
// - CALLMEBOT_PHONE   e.g. 916305784457
// - CALLMEBOT_APIKEY  free key sent to you by CallMeBot on WhatsApp
// - WEB3FORMS_KEY     free key from https://web3forms.com (for samarareddy437@gmail.com)

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
    const contact = String(body.contact || '').trim();
    const message = String(body.message || '').trim();

    if (!contact || !message) {
      return res.status(400).json({ ok: false, error: 'Contact and message are required.' });
    }

    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
    const digitsOnly = contact.replace(/[\s\-()+]/g, '');
    const isPhone = /^\d{7,15}$/.test(digitsOnly);

    if (!isEmail && !isPhone) {
      return res.status(400).json({ ok: false, error: 'Please provide a valid email or phone number.' });
    }

    const callmebotPhone = (process.env.CALLMEBOT_PHONE || '916305784457').replace(/\D/g, '');
    const callmebotKey = process.env.CALLMEBOT_APIKEY || '';
    const web3formsKey = process.env.WEB3FORMS_KEY || '';

    if (!callmebotKey && !web3formsKey) {
      return res.status(503).json({
        ok: false,
        error: 'Backend keys not configured yet. Add CALLMEBOT_APIKEY and/or WEB3FORMS_KEY in Vercel env vars.',
      });
    }

    const tasks = [];

    // 1. Silent WhatsApp notification to your number via CallMeBot (free)
    if (callmebotKey) {
      const waText = [
        'New Portfolio Message',
        `From (${isEmail ? 'Email' : 'Phone'}): ${contact}`,
        '',
        message,
      ].join('\n');
      const waUrl =
        `https://api.callmebot.com/whatsapp.php` +
        `?phone=${encodeURIComponent(callmebotPhone)}` +
        `&text=${encodeURIComponent(waText)}` +
        `&apikey=${encodeURIComponent(callmebotKey)}`;

      tasks.push(
        fetch(waUrl).then((r) => {
          if (!r.ok) throw new Error(`CallMeBot failed: ${r.status}`);
          return 'whatsapp';
        })
      );
    }

    // 2. Silent Gmail delivery to samarareddy437@gmail.com via Web3Forms (free)
    if (web3formsKey) {
      tasks.push(
        fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: web3formsKey,
            name: isEmail ? contact.split('@')[0] : 'Phone Visitor',
            ...(isEmail ? { email: contact, replyto: contact } : { phone: contact }),
            subject: `New portfolio message from ${contact}`,
            message: `Contact: ${contact}\n\n${message}`,
            from_name: 'Samara Portfolio',
          }),
        })
          .then((r) => r.json())
          .then((data) => {
            if (!data.success) throw new Error(data.message || 'Web3Forms failed');
            return 'email';
          })
      );
    }

    const results = await Promise.allSettled(tasks);
    const delivered = results
      .filter((r) => r.status === 'fulfilled')
      .map((r) => r.value);

    if (delivered.length === 0) {
      return res.status(502).json({
        ok: false,
        error: 'Could not deliver message right now. Please try again shortly.',
      });
    }

    return res.status(200).json({ ok: true, delivered });
  } catch {
    return res.status(500).json({ ok: false, error: 'Server error while sending message.' });
  }
}
