import React, { useEffect, useState } from 'react'
import { Facebook, Instagram, X, Youtube } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { useBranchContext } from '../../context/BranchContext'

const HOME_ROUTES = ['/', '/mira-road', '/vasai', '/surat']

export default function FollowPrompt() {
  const location = useLocation()
  const { currentBranch } = useBranchContext()
  const [isOpen, setIsOpen] = useState(false)
  const [isFooterVisible, setIsFooterVisible] = useState(false)
  const branchKey = currentBranch?.slug || 'mira-road'
  const storageKey = `drjha_follow_prompt_seen_${branchKey}`
  const isHomeRoute = HOME_ROUTES.includes(location.pathname)

  useEffect(() => {
    setIsOpen(false)
    if (!isHomeRoute) return

    try {
      if (localStorage.getItem(storageKey)) return
    } catch (error) {
      // Allow the prompt when browser storage is unavailable.
    }

    const handleScroll = () => {
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight
      const threshold = Math.min(450, Math.max(0, scrollableHeight * 0.4))
      if (window.scrollY > 0 && window.scrollY >= threshold) {
        setIsOpen(true)
        window.removeEventListener('scroll', handleScroll)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [isHomeRoute, storageKey])

  useEffect(() => {
    setIsFooterVisible(false)
    if (!isHomeRoute || typeof IntersectionObserver === 'undefined') return

    const footer = document.querySelector('footer')
    if (!footer) return

    const observer = new IntersectionObserver(([entry]) => {
      setIsFooterVisible(entry.isIntersecting)
    })
    observer.observe(footer)

    return () => observer.disconnect()
  }, [isHomeRoute])

  const closePrompt = () => {
    setIsOpen(false)
    try {
      localStorage.setItem(storageKey, 'true')
    } catch (error) {
      // Continue without persistence when storage is unavailable.
    }
  }

  if (!isOpen || !isHomeRoute || isFooterVisible) return null

  const socialLinks = [
    { label: 'YouTube', href: currentBranch?.socials?.youtube, icon: Youtube },
    { label: 'Facebook', href: currentBranch?.socials?.facebook, icon: Facebook },
    { label: 'Instagram', href: currentBranch?.socials?.instagram, icon: Instagram }
  ].filter((social) => social.href)

  return (
    <aside
      className="follow-prompt-enter fixed bottom-3 right-3 z-40 w-fit max-w-[64vw] rounded-2xl border-2 border-[#26332F] bg-[#FCFBF7]/95 p-3 text-left text-[#26332F] shadow-xl backdrop-blur-md sm:bottom-4 sm:right-4 sm:max-w-[40vw] sm:p-4 lg:max-w-[24vw]"
      role="region"
      aria-label="Follow Dr. Jha"
    >
      <button
        type="button"
        onClick={closePrompt}
        aria-label="Close follow prompt"
        className="absolute right-2 top-2 inline-flex h-7 w-7 items-center justify-center rounded-full text-stone-500 transition-colors hover:bg-stone-200/70 hover:text-stone-900 sm:right-3 sm:top-3 sm:h-8 sm:w-8"
      >
        <X className="h-4 w-4 sm:h-5 sm:w-5" />
      </button>

      <p className="mb-1 pr-7 text-[9px] font-bold uppercase tracking-[0.16em] text-[#064C3B] sm:mb-2 sm:text-[10px] sm:tracking-[0.2em]">
        Stay Connected
      </p>
      <h2 className="pr-5 font-serif text-sm font-bold leading-tight text-[#26332F] sm:text-base">
        Help us grow by leaving us a follow
      </h2>
      <p className="mt-2 hidden text-sm leading-relaxed text-stone-600 sm:block">
        Follow Dr. Jha for clinical guidance, recovery updates, and helpful wellness content.
      </p>

      <div className="mt-3 flex items-center justify-center gap-2 sm:mt-4 sm:gap-3">
        {socialLinks.map(({ label, href, icon: Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Follow us on ${label}`}
            onClick={closePrompt}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#064C3B] text-white shadow-md transition-transform hover:-translate-y-0.5 hover:bg-[#073D32] sm:h-10 sm:w-10"
          >
            <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
          </a>
        ))}
      </div>
    </aside>
  )
}
