import { Resend } from 'resend'
export default async function handler(req){
  const resend = new Resend(process.env.RESEND_API_KEY)
  const form = await req.formData()
  const body = Array.from(form.entries()).map(([k,v])=>`${k}: ${v}`).join('\n')
  const disclaimer = ''await resend.emails.send({
    from: 'info@corp-xpress.com',
    to: [process.env.ADMIN_EMAIL || 'info@corp-xpress.com'],
    subject: 'New Incorporation Intake',
    text: body + disclaimer
  })
  return new Response('ok', {status:200})
}