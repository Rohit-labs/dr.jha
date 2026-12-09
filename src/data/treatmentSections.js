/**
 * Treatment category sections — used for URL-driven filtering & SEO.
 * Each entry maps to a URL slug: /treatments/<id>
 */
export const treatmentSections = [
  {
    id: 'physiotherapy-rehab',
    label: 'Physiotherapy & Rehab',
    slugs: ['physiotherapy', 'exercise-therapy', 'manual-therapy', 'dry-needling'],
    seo: {
      pageTitle: 'Physiotherapy & Rehabilitation Services | Mira Road, Vasai & Surat | Dr. Jha',
      metaDescription: 'Specialized physiotherapy, manual joint mobilization, exercise therapy & myofascial dry needling for lasting pain recovery in Mira Road, Vasai & Surat.',
      keywords: 'physiotherapy rehab, clinical physiotherapy mira road vasai surat, manual therapy, exercise rehabilitation, myofascial dry needling, best physiotherapist',
      canonicalUrl: 'https://drjhaphysio.in/treatments/physiotherapy-rehab'
    }
  },
  {
    id: 'acupuncture-specialized',
    label: 'Acupuncture & Specialized',
    slugs: ['acupuncture', 'scalp-acupuncture', 'auriculotherapy', 'bloodletting-therapy', 'cosmetic-acupuncture-laser'],
    seo: {
      pageTitle: 'Medical Acupuncture & Specialized Therapies | Mira Road, Vasai & Surat | Dr. Jha',
      metaDescription: 'Clinically supervised medical acupuncture, scalp neuro-acupuncture, auriculotherapy & cosmetic facial acupuncture in Mira Road, Vasai & Surat.',
      keywords: 'medical acupuncture, specialized acupuncture mira road vasai surat, scalp acupuncture, auriculotherapy ear seeds, cosmetic acupuncture, pain management',
      canonicalUrl: 'https://drjhaphysio.in/treatments/acupuncture-specialized'
    }
  },
  {
    id: 'cupping-detoxification',
    label: 'Cupping & Detoxification',
    slugs: ['dry-cupping-therapy', 'wet-cupping-therapy', 'fire-cupping', 'guasa-therapy'],
    seo: {
      pageTitle: 'Cupping & Detoxification Therapy | Hijama, Dry & Fire Cupping | Dr. Jha',
      metaDescription: 'Clinical cupping and detoxification therapies including dry cupping, sterile wet cupping (Hijama), fire cupping & Gua Sha in Mira Road, Vasai & Surat.',
      keywords: 'cupping therapy mira road vasai surat, hijama wet cupping clinic, dry cupping myofascial decompression, fire cupping, gua sha iastm therapy',
      canonicalUrl: 'https://drjhaphysio.in/treatments/cupping-detoxification'
    }
  },
  {
    id: 'advanced-thermal',
    label: 'Advanced & Thermal',
    slugs: ['laser-therapy', 'shockwave-therapy', 'moxibustion-therapy', 'ginger-moxibustion'],
    seo: {
      pageTitle: 'Advanced LASER, Shockwave & Thermal Therapies | Dr. Jha Centre',
      metaDescription: 'Advanced non-surgical healing with High/Low LASER (LLLT), Extracorporeal Shockwave (ESWT) & Moxibustion thermal care in Mira Road, Vasai & Surat.',
      keywords: 'laser therapy lllt, shockwave therapy eswt mira road vasai surat, moxibustion therapy, ginger moxibustion, advanced pain healing dr jha',
      canonicalUrl: 'https://drjhaphysio.in/treatments/advanced-thermal'
    }
  }
]

/** SEO defaults for the base /treatments (all-categories) route */
export const allTreatmentsSEO = {
  pageTitle: 'All Treatments & Therapies | Physiotherapy & Acupuncture | Dr. Jha Centre',
  metaDescription: 'Explore 17 clinical therapies including physiotherapy, medical acupuncture, dry needling, cupping, LASER & shockwave therapy in Mira Road, Vasai & Surat.',
  keywords: 'physiotherapy treatments, medical acupuncture modalities, cupping hijama, laser shockwave dry needling, mira road vasai surat dr jha centre',
  canonicalUrl: 'https://drjhaphysio.in/treatments'
}
