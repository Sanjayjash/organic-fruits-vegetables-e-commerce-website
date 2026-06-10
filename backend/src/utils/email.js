import nodemailer from 'nodemailer'

const createTransporter = () =>
  nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT),
    secure: false,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  })

export const sendOrderConfirmation = async (order) => {
  if (process.env.NODE_ENV !== 'production') {
    console.log(`📧 [DEV] Order confirmation email for ${order.shippingAddress.email} — ${order.orderNumber}`)
    return
  }
  try {
    const transporter = createTransporter()
    const itemsHtml = order.items
      .map(i => `<tr><td>${i.name}</td><td>${i.quantity}</td><td>$${(i.price * i.quantity).toFixed(2)}</td></tr>`)
      .join('')

    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to:   order.shippingAddress.email,
      subject: `Order Confirmed — ${order.orderNumber} 🌿`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:auto">
          <div style="background:#16a34a;padding:24px;text-align:center;border-radius:12px 12px 0 0">
            <h1 style="color:white;margin:0">🌿 GreenBasket</h1>
          </div>
          <div style="padding:24px;background:#fff;border:1px solid #e5e7eb">
            <h2>Your order is confirmed!</h2>
            <p>Hi ${order.shippingAddress.firstName}, thank you for your order.</p>
            <p><strong>Order #:</strong> ${order.orderNumber}</p>
            <table style="width:100%;border-collapse:collapse;margin:16px 0">
              <thead><tr style="background:#f3f4f6">
                <th style="padding:8px;text-align:left">Item</th>
                <th style="padding:8px;text-align:left">Qty</th>
                <th style="padding:8px;text-align:left">Price</th>
              </tr></thead>
              <tbody>${itemsHtml}</tbody>
            </table>
            <p style="font-size:18px"><strong>Total: $${order.totalAmount.toFixed(2)}</strong></p>
            <p style="color:#6b7280;font-size:13px">Expected delivery: 1–3 business days</p>
          </div>
          <div style="padding:16px;text-align:center;color:#9ca3af;font-size:12px">
            DLF Mall of India, Noida 201301 · hello@greenbasket.com
          </div>
        </div>`,
    })
  } catch (err) {
    console.error('Email send error:', err.message)
  }
}

export const sendWelcomeEmail = async (user) => {
  if (process.env.NODE_ENV !== 'production') {
    console.log(`📧 [DEV] Welcome email for ${user.email}`)
    return
  }
  try {
    const transporter = createTransporter()
    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to:   user.email,
      subject: 'Welcome to GreenBasket 🌿',
      html: `<p>Hi ${user.name}, welcome to GreenBasket! Start shopping organic produce today.</p>`,
    })
  } catch (err) {
    console.error('Welcome email error:', err.message)
  }
}
