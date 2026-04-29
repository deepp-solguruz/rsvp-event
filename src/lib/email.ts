import sgMail from '@sendgrid/mail'

if (process.env.SENDGRID_API_KEY) {
  sgMail.setApiKey(process.env.SENDGRID_API_KEY)
}

export interface SendEmailParams {
  to: string
  subject: string
  html: string
  text?: string
}

export async function sendEmail({ to, subject, html, text }: SendEmailParams) {
  if (!process.env.SENDGRID_API_KEY) {
    console.warn('SENDGRID_API_KEY not set. Skipping email.')
    return { success: false, error: 'MISSING_API_KEY' }
  }

  const msg = {
    to,
    from: {
      email: process.env.SENDGRID_FROM_EMAIL || 'hello@eventrsvp.app',
      name: process.env.SENDGRID_FROM_NAME || 'EventRSVP',
    },
    subject,
    text: text || subject,
    html,
    mailSettings: {
      sandboxMode: {
        enable: process.env.SENDGRID_SANDBOX === 'true',
      },
    },
  }

  try {
    const [response] = await sgMail.send(msg)
    return { success: true, messageId: response.headers['x-message-id'] }
  } catch (error: any) {
    console.error('SendGrid error:', error?.response?.body || error)
    return { success: false, error: error.message }
  }
}
