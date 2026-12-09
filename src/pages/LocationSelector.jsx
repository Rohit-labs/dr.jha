import React from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import PageContainer from '../components/layout/PageContainer'
import SEO from '../components/common/SEO'
import Breadcrumbs from '../components/common/Breadcrumbs'
import { branches } from '../data/branches'
import { getImageDimensions } from '../utils/imageDimensions'
import { useBranchContext } from '../context/BranchContext'
import { CLINIC_ORGANIZATION, createBreadcrumbSchema } from '../utils/seoStructuredData'
import { MapPin, Clock, Phone, ArrowRight, Compass } from 'lucide-react'

export default function LocationSelector() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const { switchBranch } = useBranchContext()
  const isBranchesRoute = pathname === '/branches'

  const handleSelectBranch = (slug) => {
    switchBranch(slug)
    navigate(`/${slug}`)
  }

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      CLINIC_ORGANIZATION,
      createBreadcrumbSchema([
        { name: 'Home', url: '/' },
        { name: 'Locations', url: '/locations' }
      ])
    ]
  }

  return (
    <PageContainer>
      <SEO
        title={isBranchesRoute
          ? 'Our Physiotherapy Clinic Branches | Mira Road, Vasai & Surat | Dr. Jha'
          : 'Clinic Locations | Best Physiotherapist in Mira Road, Vasai & Surat | Dr. Jha'}
        description={isBranchesRoute
          ? 'Browse all three Dr. Jha Physiotherapy & Acupuncture clinic branches in Mira Road East, Vasai West, and Vesu Surat with timings, directions, and helplines.'
          : 'Find our nearest physiotherapy and medical acupuncture clinic location in Mira Road East (Thane), Vasai West (Palghar), and Vesu (Surat).'}
        keywords={isBranchesRoute
          ? 'physiotherapy branches, dr jha clinic branches mira road vasai surat, physiotherapy centre near me, branch timings phone numbers'
          : 'physiotherapy clinic locations, best physiotherapist mira road vasai surat, dr jha clinic addresses, green heritage mira road, sai arcade vasai, vesu surat'}
        canonicalUrl="https://drjhaphysio.in/locations"
        structuredData={structuredData}
      />

      <div className="w-full py-8 sm:py-12 lg:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Breadcrumbs */}
          <Breadcrumbs items={[{ label: 'Our Locations' }]} />

          {/* ═══════════ HEADER / WELCOME ═══════════ */}
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            {/* Pill Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FCFBF7] border border-[#DCDDD5] text-xs font-semibold text-[#064C3B] tracking-wider uppercase mb-4 shadow-xs">
              <Compass className="w-3.5 h-3.5" />
              <span>Our Regional Centres</span>
            </div>

            {/* Main Heading */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-bold text-[#26332F] tracking-tight leading-[1.12] mb-4">
              Our Clinic Locations. <br />
              <span className="italic font-normal text-[#064C3B]">Personalized care, near you.</span>
            </h1>

            {/* Supporting Copy */}
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed font-normal max-w-xl mx-auto">
              Please choose your preferred clinic location to explore specialized physiotherapy, neurological rehabilitation, and medical acupuncture tailored to your recovery.
            </p>
          </div>

          {/* ═══════════ 3 LOCATION CHOICES ═══════════ */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {branches.map((branch) => (
              <article
                key={branch.slug}
                className="bg-[#FCFBF7] border border-[#DCDDD5] rounded-[30px] sm:rounded-[34px] overflow-hidden shadow-xs hover:shadow-lg hover:border-[#064C3B]/40 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Photo Container */}
                  <div className="w-full h-52 sm:h-56 bg-stone-100 overflow-hidden relative">
                    <img
                      src={branch.image}
                      alt={`Dr. Jha clinic facility in ${branch.name}`}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      loading="eager"
                      width={getImageDimensions(branch.image).width}
                      height={getImageDimensions(branch.image).height}
                    />
                    <div className="absolute top-4 left-4">
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 sm:p-7 space-y-3">
                    <div>
                      <span className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#064C3B] block mb-1">
                        {branch.city}
                      </span>
                      <h2 className="font-serif text-2xl font-bold text-[#26332F] leading-tight">
                        {branch.name}
                      </h2>
                      <p className="text-xs text-stone-600 mt-2 leading-relaxed font-normal">
                        {branch.shortDescription}
                      </p>
                    </div>

                    {/* Quick Metadata */}
                    <div className="space-y-2.5 text-xs pt-2 border-t border-stone-100">
                      <div className="flex items-start gap-2.5 text-black font-semibold">
                        <MapPin className="w-4 h-4 text-black shrink-0 mt-0.5" />
                        <span className="leading-relaxed text-black font-semibold">{branch.fullAddress}</span>
                      </div>

                      <div className="flex items-start gap-2.5 text-black font-semibold">
                        <Clock className="w-4 h-4 text-black shrink-0 mt-0.5" />
                        <span className="leading-relaxed text-black font-semibold">{branch.openingHours}</span>
                      </div>

                      <div className="flex items-center gap-2.5 text-black font-semibold">
                        <Phone className="w-4 h-4 text-black shrink-0" />
                        <span className="font-semibold text-black">{branch.phone}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Select Clinic CTA */}
                <div className="px-6 pb-6 sm:px-7 sm:pb-7 pt-0">
                  <button
                    type="button"
                    onClick={() => handleSelectBranch(branch.slug)}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-xs sm:text-sm font-semibold text-white bg-[#064C3B] hover:bg-[#073D32] group-hover:shadow-md group-hover:shadow-[#064C3B]/20 transition-all duration-200 active:scale-[0.98] cursor-pointer"
                  >
                    <span>View {branch.name}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* ═══════════ BOTTOM REASSURANCE STRIP ═══════════ */}
          <div className="mt-14 sm:mt-18 text-center border-t border-stone-200/70 pt-8">
            <p className="text-xs text-stone-500 font-medium">
              Direct practitioner assessment and verified clinical protocols under Dr. Pranab Jha across all 3 centres.
            </p>
          </div>

        </div>
      </div>
    </PageContainer>
  )
}
