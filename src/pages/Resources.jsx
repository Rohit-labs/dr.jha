import React from 'react'
import { useLocation } from 'react-router-dom'
import PageContainer from '../components/layout/PageContainer'
import SEO from '../components/common/SEO'
import Breadcrumbs from '../components/common/Breadcrumbs'
import ResourceCard from '../components/resources/ResourceCard'
import { resources } from '../data/resources'
import { useBranchContext } from '../context/BranchContext'
import { CLINIC_ORGANIZATION, createBreadcrumbSchema } from '../utils/seoStructuredData'

export default function Resources() {
  const { currentBranch } = useBranchContext()
  const { pathname } = useLocation()
  const isResourcesPath = pathname.startsWith('/resources')

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      CLINIC_ORGANIZATION,
      {
        '@type': 'Blog',
        '@id': 'https://drjhaphysio.in/blogs#blog',
        'name': 'Clinical Blogs & Patient Knowledge Centre | Dr. Jha Physiotherapy',
        'description': 'Clinician-authored condition guides, physiotherapy recovery tips, and educational articles.',
        'publisher': {
          '@id': 'https://drjhaphysio.in/#organization'
        },
        'blogPost': resources.map((r) => ({
          '@type': 'BlogPosting',
          'headline': r.title,
          'description': r.summary,
          'url': `https://drjhaphysio.in/blogs/${r.slug}`
        }))
      },
      createBreadcrumbSchema([
        { name: 'Home', url: '/' },
        { name: 'Blogs', url: '/blogs' }
      ])
    ]
  }

  return (
    <PageContainer>
      <SEO
        title={isResourcesPath
          ? 'Patient Resources & Clinical Recovery Guides | Dr. Jha Physiotherapy'
          : 'Clinical Blogs & Patient Knowledge Centre | Dr. Jha Physiotherapy'}
        description={isResourcesPath
          ? 'Patient education resources, clinical recovery guides & physiotherapy self-care articles by Dr. Pranab Jha across Mira Road, Vasai & Surat.'
          : 'Clinician-authored physiotherapy blogs, pain recovery guides & acupuncture articles by Dr. Jha Centre across Mira Road, Vasai & Surat.'}
        keywords={isResourcesPath
          ? 'physiotherapy patient resources, clinical recovery guides, dr jha patient education mira road vasai surat'
          : 'physiotherapy blogs, back pain sciatica recovery guides, dr jha clinical blogs mira road vasai surat'}
        canonicalUrl="https://drjhaphysio.in/blogs"
        structuredData={structuredData}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <Breadcrumbs items={[{ label: 'Blogs' }]} />

        {/* Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <span className="text-xs font-bold tracking-[0.2em] text-[#064C3B] uppercase block mb-3">
            Patient Knowledge Centre &amp; Blogs
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#26332F] leading-tight mb-4">
            Educational Guides &amp; <span className="italic font-normal text-[#064C3B]">Clinical Blogs</span>
          </h1>
          <p className="text-sm sm:text-base text-stone-600 leading-relaxed font-normal">
            Understand the mechanics of pain, when to seek therapy, and what evidence-based rehabilitation entails through our certified clinician guides at the {currentBranch?.name || 'Dr. Jha'} clinic.
          </p>
        </div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {resources.map((resource) => (
            <ResourceCard key={resource.slug} resource={resource} />
          ))}
        </div>

      </div>
    </PageContainer>
  )
}
