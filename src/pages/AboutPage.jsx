import { Link } from 'react-router-dom'
import { Leaf, Heart, Globe, Users, Award, ArrowRight } from 'lucide-react'
import SectionHeader from '../components/ui/SectionHeader'

const team = [
  {
    name: 'Maria Santos',
    role: 'Founder & CEO',
    bio: 'Former organic farmer with 15 years of experience. Maria started GreenBasket to make organic eating accessible to everyone.',
    initials: 'MS',
    color: 'bg-primary-500',
  },
  {
    name: 'David Kim',
    role: 'Head of Farm Relations',
    bio: 'David works directly with our 50+ farm partners to ensure quality standards and fair pricing for farmers.',
    initials: 'DK',
    color: 'bg-blue-500',
  },
  {
    name: 'Lisa Chen',
    role: 'Head of Operations',
    bio: 'Lisa oversees our cold-chain logistics to ensure every delivery arrives at peak freshness.',
    initials: 'LC',
    color: 'bg-accent-500',
  },
]

const values = [
  {
    icon: Leaf,
    title: 'Organic First',
    description: 'Every product we carry is certified USDA organic. We never compromise on this.',
    color: 'text-primary-600 bg-primary-50',
  },
  {
    icon: Heart,
    title: 'Farmer Welfare',
    description: 'We pay our farm partners above-market rates and provide fair, long-term contracts.',
    color: 'text-red-500 bg-red-50',
  },
  {
    icon: Globe,
    title: 'Sustainability',
    description: 'Carbon-neutral delivery, compostable packaging, and zero food waste commitment.',
    color: 'text-blue-600 bg-blue-50',
  },
  {
    icon: Users,
    title: 'Community',
    description: 'We donate 2% of revenue to local food banks and urban farming initiatives.',
    color: 'text-purple-600 bg-purple-50',
  },
]

const milestones = [
  { year: '2019', event: 'GreenBasket founded in Portland, OR with 5 farm partners' },
  { year: '2020', event: 'Expanded to Pacific Northwest with 500 weekly deliveries' },
  { year: '2021', event: 'Reached 5,000 customers and launched subscription boxes' },
  { year: '2022', event: 'B-Corp certification and carbon-neutral delivery achieved' },
  { year: '2023', event: '50+ farm partners, 15,000 customers across the US West Coast' },
  { year: '2024', event: 'Launched the Fruit Lovers & Veggie Bundle lines' },
]

export default function AboutPage() {
  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section
        className="relative py-24 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #14532d 0%, #15803d 100%)' }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1600&q=60)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
          aria-hidden="true"
        />
        <div className="relative max-w-4xl mx-auto px-4 text-center text-white">
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-sm font-medium mb-6">
            <Leaf className="w-4 h-4" />
            Our Story
          </span>
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
            Growing a healthier world, one basket at a time
          </h1>
          <p className="text-xl text-primary-100 leading-relaxed max-w-2xl mx-auto">
            We started GreenBasket with one simple belief: everyone deserves access to fresh, organic produce — without the premium hassle.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeader
                eyebrow="Our Mission"
                title="Farm to your door, the honest way"
                subtitle="GreenBasket was born from frustration. Finding fresh, truly organic produce shouldn't require driving to a specialty store 30 minutes away."
              />
              <p className="text-gray-500 mt-5 leading-relaxed">
                We built relationships directly with certified organic farmers across the United States, cut out the middlemen, and created a simple way for you to access the same produce that top chefs and health-conscious families have always sought out.
              </p>
              <p className="text-gray-500 mt-4 leading-relaxed">
                Every item we sell is traceable back to the specific farm and harvest date. We believe in radical transparency about where your food comes from.
              </p>
              <Link to="/shop" className="btn-primary mt-8 inline-flex">
                Shop Our Produce
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad?w=400&q=80"
                alt="Organic farm"
                className="rounded-2xl w-full h-56 object-cover shadow-lg"
              />
              <img
                src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=400&q=80"
                alt="Farm harvest"
                className="rounded-2xl w-full h-56 object-cover shadow-lg mt-8"
              />
              <img
                src="https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=400&q=80"
                alt="Fresh vegetables"
                className="rounded-2xl w-full h-48 object-cover shadow-lg"
              />
              <img
                src="https://images.unsplash.com/photo-1595475038784-bbe439ff41e6?w=400&q=80"
                alt="Organic certification"
                className="rounded-2xl w-full h-48 object-cover shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="What We Stand For"
            title="Our Values"
            centered
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {values.map(({ icon: Icon, title, description, color }) => (
              <div
                key={title}
                className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow text-center"
              >
                <div className={`w-14 h-14 rounded-2xl ${color} flex items-center justify-center mx-auto mb-4`}>
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="font-display font-bold text-lg text-gray-900 mb-2">{title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section id="farms" className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Our Journey"
            title="From a garage to 15,000 customers"
            centered
          />
          <div className="mt-12 relative">
            <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-primary-100" aria-hidden="true" />
            <div className="space-y-8">
              {milestones.map(({ year, event }) => (
                <div key={year} className="flex gap-6 relative">
                  <div className="w-10 h-10 rounded-full bg-primary-600 flex items-center justify-center flex-shrink-0 z-10">
                    <Award className="w-4 h-4 text-white" />
                  </div>
                  <div className="pt-1 pb-6">
                    <span className="text-xs font-bold text-primary-600 uppercase tracking-wider">{year}</span>
                    <p className="text-gray-700 mt-1">{event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="The People Behind GreenBasket"
            title="Meet our team"
            centered
          />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-12">
            {team.map(({ name, role, bio, initials, color }) => (
              <div
                key={name}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow"
              >
                <div
                  className={`w-16 h-16 rounded-full ${color} text-white flex items-center justify-center mx-auto mb-4 text-xl font-bold`}
                >
                  {initials}
                </div>
                <h3 className="font-display font-bold text-lg text-gray-900">{name}</h3>
                <p className="text-primary-600 text-sm font-medium mb-3">{role}</p>
                <p className="text-sm text-gray-500 leading-relaxed">{bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section id="certifications" className="py-16 bg-primary-700 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-display font-bold mb-4">
            Certifications & Standards
          </h2>
          <p className="text-primary-200 mb-8">
            We hold ourselves to the highest standards in organic farming and sustainability.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {['USDA Organic', 'Non-GMO Project', 'Rainforest Alliance', 'B-Corp Certified', 'Fair Trade USA', 'Carbon Neutral'].map((cert) => (
              <span
                key={cert}
                className="px-5 py-2.5 bg-white/10 rounded-full text-sm font-semibold text-white border border-white/20"
              >
                ✓ {cert}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-display font-bold text-gray-900 mb-4">
            Ready to eat better?
          </h2>
          <p className="text-gray-500 mb-8">
            Join 15,000+ families who've made the switch to certified organic.
          </p>
          <Link to="/shop" className="btn-primary text-base px-10 py-4">
            Start Shopping
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}
