import React from 'react'
import { Phone, Instagram, Facebook } from 'lucide-react'

export default function HeroLeft({ branch }) {
  const branchHeroHeadings = {
    'mira-road': {
      line1: 'Dr. Jha Physiotherapy',
      line2: 'Best Physiotherapist in Mira Road',
    },
    'surat': {
      line1: 'Dr. Jha Physiotherapy',
      line2: 'Best Physiotherapist in Surat',
    },
    'vasai': {
      line1: 'Dr. Jha Physiotherapy',
      line2: 'Best Physiotherapist in Vasai',
    },
  }

  const heroHeading =
    branch?.heroTitle ||
    (branch?.slug && branchHeroHeadings[branch.slug.toLowerCase()]) || {
      line1: 'Dr. Jha Physiotherapy',
      line2: 'Best Physiotherapist in Mira Road',
    }

  const instagramUrl =
    branch?.socials?.instagram ||
    'https://www.instagram.com/drjhaphysiotherapy?igsi=dmgxdGJ1ejhsNnJq'

  const facebookUrl =
    branch?.socials?.facebook ||
    'https://www.facebook.com/Drjhahealthlab?rdid=mqnpl0d79hohRlkY&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F17mFYS6bCK%2F#'

  return (
    <div className="flex flex-col justify-center space-y-6 sm:space-y-7 max-w-xl lg:max-w-2xl">
      {/* Top Tag Pill */}
      <div>
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FCFBF7] border border-[#DCDDD5] text-xs font-semibold text-[#26332F] tracking-wide">
          <span className="w-2 h-2 rounded-full bg-[#064C3B]"></span>
          <span>Trusted Care</span>
          <span className="text-stone-400">•</span>
          <span>{branch ? branch.name : '3 Locations'}</span>
          <span className="text-stone-400">•</span>
          <span>10+ Years</span>
        </div>
      </div>

      {/* Main Heading */}
      <h1 className="space-y-1 sm:space-y-2">
        <span className="block font-serif text-[30px] min-[400px]:text-[34px] sm:text-[40px] md:text-[46px] lg:text-[46px] xl:text-[54px] font-bold text-[#26332F] tracking-tight leading-[1.14]">
          {heroHeading.line1}
        </span>
        <span className="block font-serif italic text-[26px] min-[400px]:text-[28px] sm:text-[34px] md:text-[38px] lg:text-[38px] xl:text-[44px] font-bold text-[#064C3B] tracking-tight leading-[1.16]">
          {heroHeading.line2}
        </span>
      </h1>

      {/* Subheading */}
      <p className="text-stone-600 text-base sm:text-[17px] leading-relaxed font-normal max-w-lg">
        {branch
          ? `Expert physiotherapy, rehabilitation and acupuncture care in ${branch.name}.`
          : 'Expert physiotherapy, rehabilitation and acupuncture care for a healthier, stronger and pain-free you.'}
      </p>

      {/* Primary Action Buttons */}
      <div className="flex flex-wrap items-center gap-3 pt-2">
        <a
          href={`tel:${branch?.phone ? branch.phone.replace(/[^0-9+]/g, '') : '+919146036559'}`}
          className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 rounded-full text-xs sm:text-sm font-semibold text-white bg-[#064C3B] hover:bg-[#073D32] active:scale-[0.98] transition-all duration-200 shadow-md shadow-[#064C3B]/20 cursor-pointer"
        >
          <Phone className="w-4 h-4 text-white/90" />
          <span>{branch?.secondaryPhone ? 'Call Dr. Pranab' : 'Call Us for Appointment'}</span>
          <span className="text-white/80 font-normal">→</span>
        </a>

        {branch?.secondaryPhone && (
          <a
            href={`tel:${branch.secondaryPhone.replace(/[^0-9+]/g, '')}`}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs sm:text-sm font-semibold text-[#064C3B] bg-white/90 hover:bg-white border border-[#064C3B]/30 hover:border-[#064C3B] active:scale-[0.98] transition-all duration-200 shadow-xs hover:shadow-sm cursor-pointer"
          >
            <Phone className="w-3.5 h-3.5 text-[#064C3B]" />
            <span>Call Dr. Anupam</span>
          </a>
        )}

        <a
          href={`https://wa.me/${(branch?.phone || '+919146036559').replace(/[^0-9]/g, '')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs sm:text-sm font-semibold text-stone-800 bg-white/80 hover:bg-white border border-stone-300/80 active:scale-[0.98] transition-all duration-200 shadow-xs hover:shadow-sm cursor-pointer"
        >
          {/* Custom WhatsApp Icon */}
          <svg
            className="w-4 h-4 fill-[#25D366]"
            viewBox="0 0 24 24"
          >
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
          </svg>
          <span>WhatsApp Us</span>
        </a>
      </div>

      {/* Social Links as per Branch */}
      {(instagramUrl || facebookUrl) && (
        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <span className="text-xs font-semibold text-stone-500">Connect:</span>
          {instagramUrl && (
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Follow Dr. Jha on Instagram (${branch?.name || 'Clinic'})`}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold text-stone-700 bg-white/90 hover:bg-white border border-stone-300/80 hover:border-[#E1306C]/50 hover:text-[#E1306C] active:scale-95 transition-all duration-200 shadow-xs hover:shadow-sm cursor-pointer"
            >
              <Instagram className="w-3.5 h-3.5 text-[#E1306C]" />
              <span>Instagram</span>
            </a>
          )}

          {facebookUrl && (
            <a
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Follow Dr. Jha on Facebook (${branch?.name || 'Clinic'})`}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold text-stone-700 bg-white/90 hover:bg-white border border-stone-300/80 hover:border-[#1877F2]/50 hover:text-[#1877F2] active:scale-95 transition-all duration-200 shadow-xs hover:shadow-sm cursor-pointer"
            >
              <Facebook className="w-3.5 h-3.5 text-[#1877F2]" />
              <span>Facebook</span>
            </a>
          )}
        </div>
      )}
    </div>
  )
}
