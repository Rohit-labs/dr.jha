import React from 'react'

const directories = [
  {
    name: 'Google Maps',
    href: 'https://www.google.com/maps/search/Dr+Jha+Physiotherapy+Mira+Road',
    description: 'See directions, hours, and patient reviews.'
  },
  {
    name: 'Justdial',
    href: 'https://www.justdial.com/Mumbai/Physiotherapists-in-Mira-Road',
    description: 'Compare local physiotherapy services in Mira Road.'
  },
  {
    name: 'Practo',
    href: 'https://www.practo.com/mumbai/physiotherapist',
    description: 'Browse physiotherapy providers in the Mumbai area.'
  }
]

export default function LocalDirectoryLinks({ branch }) {
  if (branch?.slug !== 'mira-road') return null

  return (
    <section className="w-full bg-[#F4F2EC] py-12 sm:py-16" aria-labelledby="local-directories-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-bold tracking-[0.2em] text-[#064C3B] uppercase">Local directory guide</p>
        <h2 id="local-directories-heading" className="font-serif text-3xl sm:text-4xl font-bold text-[#26332F] mt-2">Find physiotherapy care in Mira Road</h2>
        <p className="text-sm text-stone-600 mt-3 max-w-2xl">Use these established local search directories to verify clinic details, directions, and independent patient feedback before booking.</p>
        <div className="grid md:grid-cols-3 gap-4 mt-8">
          {directories.map((directory) => (
            <a key={directory.name} href={directory.href} target="_blank" rel="noopener noreferrer" className="rounded-2xl border border-stone-200 bg-white p-5 hover:border-[#064C3B] transition-colors">
              <span className="font-semibold text-[#26332F]">{directory.name}</span>
              <span className="block text-sm text-stone-600 mt-2">{directory.description}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
