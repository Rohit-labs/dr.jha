import React from 'react'
import { Link } from 'react-router-dom'
import PageContainer from '../components/layout/PageContainer'
import SEO from '../components/common/SEO'
import Breadcrumbs from '../components/common/Breadcrumbs'
import { createBranchClinicSchema } from '../utils/seoStructuredData'

const niches = {
  'neuro-rehab-mira-road': {
    title: 'Best Neuro Rehabilitation Physiotherapist in Mira Road',
    description: 'Specialized neurological rehabilitation physiotherapy in Mira Road at Dr. Jha Centre for stroke recovery, paralysis, balance, gait retraining, and functional independence.',
    keywords: 'neuro rehab mira road, best neurological physiotherapist mira road, stroke paralysis rehabilitation mira road, balance gait training mira road, parkinsons physiotherapy mira road, dr pranab jha',
    heading: 'Neuro Rehabilitation',
    intro: 'Structured, goal-led rehabilitation for people rebuilding movement and confidence after neurological illness or injury.',
    services: ['Stroke and paralysis rehabilitation', 'Balance and gait retraining', 'Parkinson’s and neurodegenerative care', 'Functional strength and mobility training']
  },
  'acupuncture-mira-road': {
    title: 'Best Medical Acupuncture Clinic in Mira Road',
    description: 'Certified medical acupuncture in Mira Road by Dr. Pranab Jha for sciatica, chronic back and neck pain, nerve irritation, myofascial trigger points & pain relief.',
    keywords: 'acupuncture mira road, best medical acupuncturist mira road, acupuncture clinic mira road east, sciatica acupuncture mira road, chronic pain relief acupuncture mira road, dry needling mira road',
    heading: 'Medical Acupuncture',
    intro: 'Clinician-led acupuncture integrated with assessment, movement therapy, and practical recovery guidance.',
    services: ['Chronic back and neck pain', 'Sciatica and nerve irritation', 'Trigger point and myofascial pain', 'Acupuncture-supported rehabilitation']
  },
  'stroke-recovery-mira-road': {
    title: 'Best Stroke Recovery Physiotherapy in Mira Road',
    description: 'Dedicated post-stroke recovery physiotherapy in Mira Road for hemiplegia, paralysis mobilization, walking balance, upper-limb control & caregiver-guided neuro rehab.',
    keywords: 'stroke recovery mira road, best stroke physiotherapy mira road, paralysis rehabilitation mira road, hemiplegia physio mira road east, neuro physiotherapy mira road, dr jha stroke clinic',
    heading: 'Stroke Recovery',
    intro: 'A progressive rehabilitation pathway focused on meaningful daily tasks, safe movement, and measurable functional gains.',
    services: ['Post-stroke mobility assessment', 'Gait and balance retraining', 'Upper-limb and coordination practice', 'Caregiver-informed home programmes']
  }
}

export default function NicheLanding({ slug }) {
  const niche = niches[slug]
  if (!niche) return null

  const branch = {
    slug: 'mira-road',
    name: 'Mira Road',
    address: 'B-06 001, Sector 10, Shanti Nagar, beside Swami Narayan Temple',
    city: 'Mira Road East, Mira Bhayandar',
    state: 'Maharashtra',
    pincode: '401107',
    phone: '+91 91460 36559',
    geo: { latitude: 19.2812, longitude: 72.8561 },
    description: niche.description
  }

  return (
    <PageContainer>
      <SEO
        title={`${niche.title} | Dr. Jha Centre`}
        description={niche.description}
        keywords={niche.keywords}
        geoRegion="IN-MH"
        geoPlacename="Mira Road East, Mira Bhayandar, Maharashtra"
        canonicalUrl={`https://drjhaphysio.in/${slug}`}
        structuredData={createBranchClinicSchema(branch)}
      />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-14">
        <Breadcrumbs items={[{ label: 'Mira Road', href: '/mira-road' }, { label: niche.heading }]} />
        <div className="max-w-3xl mt-10">
          <span className="text-xs font-bold tracking-[0.2em] text-[#064C3B] uppercase">Mira Road specialist care</span>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold text-[#26332F] leading-tight mt-3">{niche.heading} in <span className="italic font-normal text-[#064C3B]">Mira Road</span></h1>
          <p className="text-lg text-stone-600 leading-relaxed mt-6">{niche.intro}</p>
          <div className="grid sm:grid-cols-2 gap-4 mt-10">
            {niche.services.map((service) => <div key={service} className="rounded-2xl border border-stone-200 bg-white p-5 font-semibold text-[#26332F]">{service}</div>)}
          </div>
          <div className="flex flex-wrap gap-3 mt-10">
            <a href="tel:+919146036559" className="rounded-full bg-[#064C3B] px-6 py-3 text-sm font-semibold text-white">Call Now</a>
            <a href="https://wa.me/919146036559?text=Hello%20Dr.%20Jha%2C%20I%20would%20like%20to%20book%20an%20appointment." target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white">WhatsApp</a>
            <Link to="/mira-road" className="rounded-full border border-[#064C3B] px-6 py-3 text-sm font-semibold text-[#064C3B]">Visit Mira Road clinic</Link>
          </div>
        </div>
      </div>
    </PageContainer>
  )
}
