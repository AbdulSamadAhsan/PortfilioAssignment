const recipient = 'abdulsamadahsan@gmail.com';
const subjects = new Set(['Job opportunity','Laravel / backend development','Full-stack web development','AI and workflow automation','Project collaboration','Other inquiry']);
const attempts = new Map();
const windowMs = 10 * 60 * 1000;
const limit = 5;
const maxBytes = 8192;
const escape = s => s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const respond = (status, body, extra = {}) => Response.json(body, { status, headers: { 'Cache-Control':'no-store', ...extra } });
function allowAttempt(request) {
  const now = Date.now();
  for (const [key, value] of attempts) if (value.until <= now) attempts.delete(key);
  const key = (request.headers.get('x-vercel-forwarded-for') || request.headers.get('x-forwarded-for') || 'unknown').split(',')[0].trim().slice(0,128);
  let record = attempts.get(key);
  if (!record) {
    if (attempts.size >= 2000) return false;
    record = { count:0, until:now + windowMs };
    attempts.set(key,record);
  }
  return ++record.count <= limit;
}
export function buildEmail(data, now = new Date()) {
  const stamp = new Intl.DateTimeFormat('en-PK',{timeZone:'Asia/Karachi',dateStyle:'full',timeStyle:'short'}).format(now) + ' PKT (UTC+05:00)';
  const rows = [['Name',data.name],['Email',data.email],['Subject',data.subject],['Submitted',stamp]];
  const htmlRows = rows.map(([label,value]) => '<tr><td style="padding:12px;color:#536179;font-weight:bold;border-bottom:1px solid #e2e8f0;vertical-align:top">'+label+'</td><td style="padding:12px;color:#172033;border-bottom:1px solid #e2e8f0;word-break:break-word">'+escape(value)+'</td></tr>').join('');
  return {
    to:[recipient], reply_to:data.email,
    subject:'New Portfolio Inquiry – '+data.subject,
    text: 'New Portfolio Inquiry\n\n'+rows.map(([label,value])=>label+': '+value).join('\n')+'\n\nMessage:\n'+data.message+'\n\nSource: Developer Portfolio',
    html: '<!doctype html><html lang="en"><body style="margin:0;background:#f1f5f9;font-family:Arial,sans-serif;color:#172033"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px 12px"><table role="presentation" width="100%" style="max-width:600px;background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden" cellpadding="0" cellspacing="0"><tr><td style="background:#14283f;padding:24px;color:#ffffff"><p style="margin:0 0 8px;font-size:13px;letter-spacing:1px">DEVELOPER PORTFOLIO</p><h1 style="margin:0;font-size:24px">New Portfolio Inquiry</h1></td></tr><tr><td style="padding:24px"><p style="margin:0 0 16px">A visitor has submitted the contact form.</p><table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse">'+htmlRows+'</table><h2 style="font-size:17px;margin:24px 0 12px">Message</h2><div style="background:#f8fafc;padding:16px;line-height:1.6;word-break:break-word">'+escape(data.message).replace(/\r?\n/g,'<br>')+'</div><p style="font-size:13px;color:#536179;margin:24px 0 0">Reply to this email to contact the visitor. Sender address is supplied by the visitor and is not verified.</p></td></tr></table></td></tr></table></body></html>'
  };
}
async function readPayload(request) {
  if (!request.body) throw Error('body');
  const reader = request.body.getReader();
  const decoder = new TextDecoder('utf-8',{fatal:true});
  let size = 0, raw = '';
  try {
    for (;;) {
      const {done,value} = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxBytes) { await reader.cancel(); throw Error('size'); }
      raw += decoder.decode(value,{stream:true});
    }
    return JSON.parse(raw+decoder.decode());
  } finally { reader.releaseLock(); }
}
export async function POST(request) {
  const origin = request.headers.get('origin');
  if (origin !== new URL(request.url).origin || request.headers.get('sec-fetch-site') === 'cross-site') return respond(403,{error:'Request not allowed.'});
  if (request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json') return respond(415,{error:'Invalid request format.'});
  if (Number(request.headers.get('content-length')) > maxBytes) return respond(413,{error:'Request too large.'});
  if (!allowAttempt(request)) return respond(429,{error:'Too many attempts. Please wait 10 minutes or use the direct contact links.'},{'Retry-After':'600'});
  let body;
  try { body = await readPayload(request); } catch { return respond(400,{error:'Invalid or oversized submission.'}); }
  if (!body || typeof body !== 'object' || Array.isArray(body)) return respond(400,{error:'Invalid submission.'});
  if (typeof body.website !== 'string' || body.website !== '') return respond(400,{error:'Unable to validate submission.'});
  const data = {};
  for (const [field,max] of Object.entries({name:100,email:254,subject:100,message:1500})) {
    if (typeof body[field] !== 'string' || body[field].length > max || !body[field].trim()) return respond(400,{error:'Please check all required fields and their lengths.'});
    data[field] = body[field].trim();
  }
  if (!/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/i.test(data.email) || /[\r\n\u0000-\u001f\u007f]/.test(data.name) || !subjects.has(data.subject) || /[\u0000]/.test(data.message)) return respond(400,{error:'Please enter a valid email, name and inquiry type.'});
  const key = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM;
  if (!key || !from) return respond(503,{error:'Automatic email is temporarily unavailable. Please use the direct email or WhatsApp links.'});
  try {
    const result = await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify({from,...buildEmail(data)}),signal:AbortSignal.timeout(9000)});
    if (!result.ok) return respond(502,{error:'Email could not be sent. Please try again later or use a direct contact link.'});
    const sent = await result.json();
    if (typeof sent.id !== 'string' || !sent.id) return respond(502,{error:'Email could not be confirmed. Please use a direct contact link.'});
    return respond(200,{ok:true});
  } catch { return respond(502,{error:'Email delivery could not be confirmed. Please use a direct contact link.'}); }
}
