import { useState } from 'react'
import { Mail, Phone, MapPin, Clock, CheckCircle, ChevronDown } from 'lucide-react'
import SectionHeader from '../components/ui/SectionHeader'

const faqs = [
  {
    q: 'How fresh is your produce?',
    a: 'All produce is harvested within 24 hours of delivery. We work directly with local farms to ensure maximum freshness.',
  },
  {
    q: 'What areas do you deliver to?',
    a: 'We currently deliver across the US West Coast (CA, OR, WA) with plans to expand. Enter your ZIP code at checkout to confirm availability.',
  },
  {
    q: 'What is your return/refund policy?',
    a: 'If any item doesn\'t meet your freshness expectations, contact us within 48 hours and we\'ll replace it or issue a full refund — no questions asked.',
  },
  {
    q: 'Do you offer subscription boxes?',
    a: 'Yes! Subscribe to our Weekly Veggie Box or Fruit Lovers Box and save 10% with free delivery. Cancel anytime.',
  },
  {
    q: 'Are all your products certified organic?',
    a: 'Absolutely. Every product carries a valid USDA Organic certification. We never use the word "organic" loosely.',
  },
  {
    q: 'How is packaging handled?',
    a: 'All our packaging is 100% compostable or recyclable. We\'re committed to zero-waste practices in our supply chain.',
  },
]

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left flex items-center justify-between px-5 py-4 text-sm font-semibold text-gray-800 hover:bg-gray-50 transition-colors"
        aria-expanded={open}
      >
        <span>{q}</span>
        <ChevronDown
          className={`w-4 h-4 text-gray-400 flex-shrink-0 ml-3 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && (
        <div className="px-5 pb-4 text-sm text-gray-500 leading-relaxed border-t border-gray-100">
          <p className="pt-3">{a}</p>
        </div>
      )}
    </div>
  )
}

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})

  const update = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }))
    if (errors[field]) setErrors((e) => ({ ...e, [field]: '' }))
  }

  const validate = () => {
    const newErrors = {}
    if (!form.name.trim()) newErrors.name = 'Required'
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = 'Enter a valid email'
    if (!form.message.trim()) newErrors.message = 'Required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    setSubmitted(true)
  }

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <div className="bg-primary-50 border-b border-primary-100 py-16 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <SectionHeader
            eyebrow="Get in Touch"
            title="We're here to help"
            subtitle="Have a question about an order, our produce, or just want to say hello? We'd love to hear from you."
            centered
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <h2 className="text-2xl font-display font-bold text-gray-900 mb-6">Send us a message</h2>

            {submitted ? (
              <div className="flex flex-col items-center justify-center py-16 text-center bg-primary-50 rounded-2xl border border-primary-100">
                <CheckCircle className="w-12 h-12 text-primary-600 mb-4" />
                <h3 className="text-xl font-display font-bold text-gray-900 mb-2">Message Sent!</h3>
                <p className="text-gray-500 text-sm max-w-xs">
                  Thanks for reaching out, {form.name}! We'll get back to you within 24 hours.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }) }}
                  className="btn-secondary mt-6 text-sm"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                      Your Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="name"
                      type="text"
                      value={form.name}
                      onChange={update('name')}
                      placeholder="John Doe"
                      className={`input-field ${errors.name ? 'border-red-400' : ''}`}
                    />
                    {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-medium text-gray-700 mb-1">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={update('email')}
                      placeholder="john@example.com"
                      className={`input-field ${errors.email ? 'border-red-400' : ''}`}
                    />
                    {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                  </div>
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
                    Subject
                  </label>
                  <select
                    id="subject"
                    value={form.subject}
                    onChange={update('subject')}
                    className="input-field"
                  >
                    <option value="">Select a topic...</option>
                    <option value="order">Order Issue</option>
                    <option value="freshness">Product Freshness</option>
                    <option value="delivery">Delivery Question</option>
                    <option value="subscription">Subscription</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    value={form.message}
                    onChange={update('message')}
                    placeholder="Tell us how we can help..."
                    rows={5}
                    className={`input-field resize-none ${errors.message ? 'border-red-400' : ''}`}
                  />
                  {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message}</p>}
                </div>
                <button type="submit" className="btn-primary w-full">
                  <Mail className="w-4 h-4" />
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Contact info + FAQ */}
          <div className="space-y-8">
            {/* Info cards */}
            <div>
              <h2 className="text-2xl font-display font-bold text-gray-900 mb-5">Contact Info</h2>
              <div className="space-y-4">
                {[
                  {
                    icon: Mail,
                    title: 'Email Us',
                    info: 'hello@greenbasket.com',
                    sub: 'We reply within 24 hours',
                    color: 'bg-primary-50 text-primary-600',
                  },
                  {
                    icon: Phone,
                    title: 'Call Us',
                    info: '(503) 555-0147',
                    sub: 'Mon–Fri, 8am–6pm PT',
                    color: 'bg-blue-50 text-blue-600',
                  },
                  {
                    icon: MapPin,
                    title: 'Visit Us',
                    info: '123 Farm Road, Portland, OR 97201',
                    sub: 'By appointment only',
                    color: 'bg-accent-50 text-accent-600',
                  },
                  {
                    icon: Clock,
                    title: 'Business Hours',
                    info: 'Mon–Fri: 8am–6pm PT',
                    sub: 'Sat: 9am–3pm · Sun: Closed',
                    color: 'bg-purple-50 text-purple-600',
                  },
                ].map(({ icon: Icon, title, info, sub, color }) => (
                  <div
                    key={title}
                    className="flex gap-4 p-4 bg-white rounded-xl border border-gray-100 shadow-sm"
                  >
                    <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center flex-shrink-0`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{title}</p>
                      <p className="text-sm text-gray-700">{info}</p>
                      <p className="text-xs text-gray-400">{sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQ */}
            <div id="faq">
              <h2 className="text-2xl font-display font-bold text-gray-900 mb-5">FAQ</h2>
              <div className="space-y-3">
                {faqs.map((item) => (
                  <FAQItem key={item.q} {...item} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
