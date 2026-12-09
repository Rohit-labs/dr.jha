import React, { useEffect } from 'react'
import { useLocation, useParams } from 'react-router-dom'
import PageContainer from '../components/layout/PageContainer'
import SEO from '../components/common/SEO'
import Hero from '../components/home/Hero'
import ExploreCare from '../components/home/ExploreCare'
import ClinicalTeam from '../components/home/ClinicalTeam'
import ConditionDiscovery from '../components/home/ConditionDiscovery'
import BranchClinicSection from '../components/branches/BranchClinicSection'
import PatientReviews from '../components/home/PatientReviews'
import FollowPrompt from '../components/home/FollowPrompt'
import RecoveryStories from '../components/home/RecoveryStories'
import NotFound from './NotFound'
import { getBranchBySlug } from '../data/branches'
import { useBranchContext } from '../context/BranchContext'
import { createBranchClinicSchema } from '../utils/seoStructuredData'

export default function BranchHome({ branchSlug: propSlug }) {
  const { pathname } = useLocation()
  const { slug: paramSlug } = useParams()
  const slug = propSlug || paramSlug
  const branch = getBranchBySlug(slug)
  const { setSelectedBranchSlug } = useBranchContext()

  // Sync context with branch route
  useEffect(() => {
    if (branch) {
      setSelectedBranchSlug(branch.slug)
    }
  }, [branch, setSelectedBranchSlug])

  if (!branch) {
    return <NotFound />
  }

  const structuredData = createBranchClinicSchema(branch)
  const isRootHome = pathname === '/'

  return (
    <PageContainer>
      <SEO
        title={isRootHome
          ? 'Best Physiotherapist & Acupuncture Clinic | Dr. Pranab Jha | Mira Road, Vasai & Surat'
          : (branch.seo?.pageTitle || `Best Physiotherapist in ${branch.name} | Dr. Jha Centre`)}
        description={isRootHome
          ? 'Consult Dr. Pranab Jha, best physiotherapist & medical acupuncturist across Mira Road, Vasai & Surat clinics for back pain, sciatica, knee rehab & stroke recovery.'
          : (branch.seo?.metaDescription || branch.description)}
        keywords={isRootHome
          ? 'best physiotherapist, dr pranab jha, dr jha physiotherapy clinic, medical acupuncture clinic, physiotherapist mira road, physiotherapist vasai, physiotherapist surat, sciatica back pain stroke rehab'
          : branch.seo?.keywords}
        geoRegion={isRootHome ? 'IN-MH;IN-GJ' : (branch.seo?.geoRegion || 'IN-MH')}
        geoPlacename={isRootHome ? 'Mira Road, Thane, Vasai, Surat' : (branch.seo?.geoPlacename || branch.city)}
        canonicalUrl={isRootHome
          ? 'https://drjhaphysio.in/'
          : branch.seo?.canonicalUrl || `https://drjhaphysio.in/${branch.slug}`}
        ogImage={branch.image}
        structuredData={structuredData}
      />

      {/* 1. Hero with natural location integration */}
      <Hero branch={branch} />

      {/* 2. Explore Care areas */}
      <ExploreCare branch={branch} />

      {/* 3. Featured Doctor / Dr. Pranab Jha */}
      <ClinicalTeam branch={branch} />

      {/* 4. Conditions We Help With */}
      <ConditionDiscovery branch={branch} />

      {/* 5. Location-specific Clinic Section (Mira Road / Vasai / Surat Clinic) */}
      <BranchClinicSection branch={branch} />

      {/* 6. Patient Reviews */}
      <PatientReviews branch={branch} />
      <RecoveryStories />

      <FollowPrompt />
    </PageContainer>
  )
}
