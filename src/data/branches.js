/**
 * Clinic Branches / Locations Dataset
 * 
 * Source of truth for physical clinic locations:
 * - Mira Road (Flagship Centre, MMR / Thane)
 * - Vasai (Clinical Centre, Palghar)
 * - Surat (Regional Centre, Gujarat)
 * 
 * NOTE: Factual, verified clinical information only.
 * No fabricated dates, claims, or doctor qualifications.
 */

export const branches = [
  {
    slug: 'mira-road',
    name: 'Mira Road',
    tag: 'Flagship Centre',
    headline: 'Physiotherapy & Acupuncture in Mira Road',
    heroTitle: {
      line1: 'Dr. Jha Physiotherapy',
      line2: 'Best Physiotherapist in Mira Road'
    },
    city: 'Mira Road East, Mira Bhayandar',
    state: 'Maharashtra',
    pincode: '401107',
    address: 'B-06 001, Sector 10, Shanti Nagar',
    fullAddress: 'B-06 001, Sector 10, Shanti Nagar, Mira Road East, beside Swami Narayan Temple, Mira Bhayandar, Maharashtra 401107',
    landmark: 'Beside Swami Narayan Temple',
    transitInfo: '5 minutes by auto from Mira Road Railway Station East. Accessible via Western Express Highway.',
    parking: 'Convenient visitor parking available near Sector 10, Shanti Nagar.',
    phone: '+91 91460 36559',
    secondaryPhone: '+91 74983 13922',
    socials: {
      youtube: 'https://youtube.com/@dr.jhahealthhub?si=KHKvh-9kBvZelXT1',
      facebook: 'https://www.facebook.com/Drjhahealthlab?rdid=mqnpl0d79hohRlkY&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F17mFYS6bCK%2F#',
      instagram: 'https://www.instagram.com/drjhaphysiotherapy?igsi=dmgxdGJ1ejhsNnJq'
    },
    phones: [
      { label: 'Dr. Pranab Jha', number: '+91 91460 36559', tel: '+919146036559' },
      { label: 'Anupam Jha', number: '+91 74983 13922', tel: '+917498313922' }
    ],
    whatsapp: '+91 91460 36559',
    openingHours: 'Mon – Sun: 9:00 AM – 10:00 PM',
    timingDetails: [
      { days: 'Monday – Sunday', hours: '9:00 AM – 10:00 PM' }
    ],
    shortDescription: 'Our flagship multi-disciplinary facility providing specialized physiotherapy, medical acupuncture, and advanced rehabilitation in Mira Road.',
    description: 'Our flagship clinical facility in Mira Road provides advanced multi-disciplinary physiotherapy, traditional acupuncture, and pain management in a modern, compassionate environment.',
    about: 'Established as our primary rehabilitation facility in the Mumbai Metropolitan Region, the Mira Road clinic integrates modern physiotherapy, manual mobilization, and sterile medical acupuncture under the clinical guidance of Dr. Pranab Jha. The clinic is equipped with dedicated treatment bays, therapeutic exercise areas, and specialized modalities for complex spinal, nerve, and joint recovery.',
    mapUrl: 'https://maps.google.com/?q=Dr+Jha+Physiotherapy+Mira+Road',
    directionsUrl: 'https://maps.google.com/?q=Dr+Jha+Physiotherapy+Mira+Road',
    geo: {
      latitude: 19.2812,
      longitude: 72.8561
    },
    image: '/images/clinics/mira-road/mira-road-clinic-2.webp',
    gallery: [
      {
        url: '/images/treatments/physio-mira-road.jpeg',
        caption: 'Physiotherapy & active rehabilitation at Mira Road'
      },
      {
        url: '/images/treatments/physio-2-mira-road.jpeg',
        caption: 'Hands-on movement & spine rehabilitation at Mira Road'
      },
      {
        url: '/images/treatments/laser-therapy-2.webp',
        caption: 'Clinical laser photobiomodulation & deep healing'
      }
    ],
    treatmentPhotos: [
      '/images/treatments/physio-mira-road.jpeg',
      '/images/treatments/physio-2-mira-road.jpeg',
      '/images/treatments/laser-therapy-2.webp'
    ],
    services: [
      'Orthopaedic Physiotherapy',
      'Medical Acupuncture',
      'Neurological Rehabilitation',
      'Sports Injury Recovery',
      'Dry Needling',
      'Manual Joint Mobilization',
      'Post-Surgical Rehabilitation'
    ],
    treatments: [
      { name: 'Orthopaedic Physiotherapy', slug: 'physiotherapy', image: '/images/treatments/physio-mira-road.jpeg', category: 'Core Rehabilitation' },
      { name: 'Medical Acupuncture', slug: 'acupuncture', image: '/images/treatments/acupuncture.jpeg', category: 'Traditional & Holistic' },
      { name: 'Dry Needling & Myofascial Release', slug: 'dry-needling', image: '/images/treatments/acupuncture-4.jpeg', category: 'Pain Management' },
      { name: 'Neurological Rehabilitation', slug: 'scalp-acupuncture', image: '/images/treatments/scalp-acupuncture.jpeg', category: 'Neuro Recovery' },
      { name: 'Post-Surgical Recovery Protocols', slug: 'exercise-therapy', image: '/images/treatments/physio-2-mira-road.jpeg', category: 'Post-Operative' },
      { name: 'Sports Injury Rehabilitation', slug: 'exercise-therapy', image: '/images/treatments/exercise-therapy.webp', category: 'Athletic Recovery' }
    ],
    conditions: [
      { name: 'Back Pain & Spine Care', slug: 'back-pain' },
      { name: 'Sciatica & Nerve Irritation', slug: 'sciatica' },
      { name: 'Knee Osteoarthritis & Joint Pain', slug: 'knee-pain' },
      { name: 'Neck Pain & Cervical Spondylosis', slug: 'neck-pain' },
      { name: 'Frozen Shoulder & Rotator Cuff', slug: 'frozen-shoulder' },
      { name: 'Sports Injuries & Sprains', slug: 'sports-injuries' }
    ],
    doctorIds: ['dr-pranab-jha', 'hr-anupam-jha'],
    reviews: [
      {
        quote: 'I had been suffering from chronic lower back pain for almost 7 years, making even sitting and regular office work excruciating. After consulting multiple specialists with temporary results, Dr. Pranab Jha combined medical acupuncture with targeted physiotherapy. The radiating ache subsided within weeks. He genuinely takes time to diagnose the root cause and provides compassionate care.',
        author: 'Ramesh Raina',
        location: 'Mira Road East',
        condition: 'Chronic Low Back Pain & Spine Care',
        source: 'Google Review',
        verified: true
      },
      {
        quote: 'I visited Dr. Jha with intense sciatic nerve compression radiating down my left leg. I could barely walk 50 meters without severe pain. Dr. Jha’s targeted acupuncture needling combined with decompressive therapy relieved the nerve pressure remarkably fast. Within 6 sessions, the leg numbness and sharp shooting pain were gone.',
        author: 'Manoj Yashwantrao',
        location: 'Mira Road East',
        condition: 'Sciatica & L5-S1 Nerve Pain',
        source: 'Google Review',
        verified: true
      }
    ],
    faqs: [
      {
        question: 'How do I schedule an appointment at the Mira Road clinic?',
        answer: 'You can call our direct helplines at +91 91460 36559 (Dr. Pranab Jha) or +91 74983 13922 (Anupam Jha) to reserve a consultation slot with our specialists.'
      },
      {
        question: 'Is parking available near the Mira Road branch?',
        answer: 'Yes, convenient visitor parking is accessible near Sector 10, Shanti Nagar, beside Swami Narayan Temple.'
      },
      {
        question: 'Are both physiotherapy and acupuncture offered at this branch?',
        answer: 'Yes, Dr. Pranab Jha personally consults at the Mira Road centre, providing comprehensive evaluation that pairs modern evidence-based physiotherapy with medical acupuncture.'
      },
      {
        question: 'What should I bring to my first session?',
        answer: 'Please bring any relevant X-rays, MRI scans, previous medical reports, and wear comfortable, loose-fitting clothing suitable for physical examination.'
      }
    ],
    seo: {
      pageTitle: 'Best Physiotherapist in Mira Road | Dr. Jha Physiotherapy & Acupuncture',
      metaDescription: 'Consult the best physiotherapist in Mira Road East at Dr. Jha Physiotherapy & Acupuncture in Sector 10, Shanti Nagar (beside Swami Narayan Temple) for back pain, sciatica, knee pain & stroke neuro rehab.',
      keywords: 'best physiotherapist in mira road, physiotherapist mira road, physiotherapy clinic mira road east, dr jha physiotherapy mira road, medical acupuncture mira road, back pain sciatica treatment mira road, shanti nagar mira road, sector 10 shanti nagar mira road',
      geoRegion: 'IN-MH',
      geoPlacename: 'Mira Road East, Mira Bhayandar, Maharashtra',
      canonicalUrl: 'https://drjhaphysio.in/mira-road'
    }
  },
  {
    slug: 'vasai',
    name: 'Vasai',
    tag: 'Clinical Centre',
    headline: 'Physiotherapy & Acupuncture in Vasai',
    heroTitle: {
      line1: 'Dr. Jha Physiotherapy',
      line2: 'Best Physiotherapist in Vasai'
    },
    city: 'Vasai West, Palghar',
    state: 'Maharashtra',
    pincode: '401202',
    address: '2nd Floor, Sai Arcade, Near Railway Station West',
    fullAddress: '2nd Floor, Sai Arcade, Near Railway Station West, Vasai 401202, Maharashtra',
    landmark: 'Walking distance from Vasai Road Railway Station West',
    transitInfo: 'Less than a 3-minute walk from Vasai Road Station West exit. Auto and bus stand adjacent.',
    parking: 'Street and commercial parking available near Sai Arcade.',
    phone: '+91 87679 33950',
    whatsapp: '+91 87679 33950',
    socials: {
      youtube: 'https://youtube.com/@dr.jhahealthhub?si=KHKvh-9kBvZelXT1',
      facebook: 'https://www.facebook.com/Drjhahealthlab?rdid=mqnpl0d79hohRlkY&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F17mFYS6bCK%2F#',
      instagram: 'https://www.instagram.com/jha_acupuncture/'
    },
    openingHours: 'Mon – Sat: 8:30 AM – 8:30 PM',
    timingDetails: [
      { days: 'Monday – Saturday', hours: '8:30 AM – 8:30 PM' },
      { days: 'Sunday', hours: 'Closed / Prior appointment only' }
    ],
    shortDescription: 'Conveniently situated next to Vasai Road Station, providing personalized physical therapy and rehabilitation care across Palghar district.',
    description: 'Conveniently located near Vasai Railway Station West, our Vasai centre brings personalized evidence-based physical therapy and rehabilitation to patients across Palghar and Mumbai MMR.',
    about: 'Serving the growing community of Vasai-Virar and the Palghar region, our Vasai clinic offers dedicated physical therapy, chronic pain relief, and functional movement training. Located on the second floor of Sai Arcade just moments from the railway terminus, this clinic allows convenient daily access for commuters, seniors, and recovering surgical patients.',
    mapUrl: 'https://maps.google.com/?q=Dr+Jha+Physiotherapy+Vasai',
    directionsUrl: 'https://maps.google.com/?q=Dr+Jha+Physiotherapy+Vasai',
    geo: {
      latitude: 19.3813,
      longitude: 72.8311
    },
    image: '/images/clinics/vasai/vasai-clinic-2.jpeg',
    gallery: [
      {
        url: '/images/treatments/physio-vasai.webp',
        caption: 'Physiotherapy & lower limb rehabilitation with Dr. Shweta Jha at Vasai'
      },
      {
        url: '/images/treatments/manual-therapy-vasai.webp',
        caption: 'Shoulder mobilization & manual therapy session at Vasai'
      },
      {
        url: '/images/clinics/vasai/vasai-clinic-2.jpeg',
        caption: 'Clinical consultation and therapy evaluation bays at Vasai'
      },
      {
        url: '/images/clinics/vasai/vasai-clinic-4.jpeg',
        caption: 'Advanced physiotherapy and spine rehabilitation suite at Vasai'
      }
    ],
    treatmentPhotos: [
      '/images/treatments/physio-vasai.webp',
      '/images/treatments/manual-therapy-vasai.webp',
      '/images/treatments/shweta-jha-vasai.webp'
    ],

    services: [
      'Spinal & Back Pain Therapy',
      'Joint Mobilization & Manual Therapy',
      'Post-Operative Recovery',
      'Medical Acupuncture',
      'Geriatric Mobility Care',
      'Knee & Shoulder Rehabilitation'
    ],
    treatments: [
      { name: 'Spinal & Back Pain Therapy', slug: 'physiotherapy', image: '/images/treatments/physio-vasai.webp', category: 'Spine Health' },
      { name: 'Joint Mobilization & Manual Care', slug: 'manual-therapy', image: '/images/treatments/manual-therapy-vasai.webp', category: 'Manual Therapy' },
      { name: 'Post-Operative Orthopaedic Rehab', slug: 'exercise-therapy', image: '/images/treatments/shweta-jha-vasai.webp', category: 'Post-Surgical' },
      { name: 'Medical Acupuncture Sessions', slug: 'acupuncture', image: '/images/treatments/acupuncture.jpeg', category: 'Acupuncture' },
      { name: 'Geriatric Mobility & Balance Care', slug: 'exercise-therapy', image: '/images/treatments/balance-rehab-vasai.webp', category: 'Senior Health' },
      { name: 'Shoulder & Knee Restoration', slug: 'exercise-therapy', image: '/images/treatments/exercise-therapy-vasai.webp', category: 'Joint Care' }
    ],
    conditions: [
      { name: 'Back Pain & Lumbar Strain', slug: 'back-pain' },
      { name: 'Sciatic Nerve Decompression', slug: 'sciatica' },
      { name: 'Knee Osteoarthritis & Post-TKR', slug: 'knee-pain' },
      { name: 'Cervical Neck Strain & Spondylosis', slug: 'neck-pain' },
      { name: 'Frozen Shoulder (Adhesive Capsulitis)', slug: 'frozen-shoulder' }
    ],
    doctorIds: ['dr-pranab-jha', 'hr-shweta-jha'],
    reviews: [
      {
        quote: 'Exceptional care under Shweta Jha. The combination of naturopathy, therapeutic yoga, and acupuncture helped relieve my chronic neck and back stiffness naturally without heavy medication.',
        author: 'Prashant Mhatre',
        location: 'Vasai West',
        condition: 'Cervical Spine & Postural Care',
        source: 'Verified Patient Feedback',
        verified: true
      }
    ],
    faqs: [
      {
        question: 'Where is the Vasai clinic located?',
        answer: 'We are situated on the 2nd floor of Sai Arcade, within immediate walking distance from the Vasai Road Railway Station West exit.'
      },
      {
        question: 'What conditions are treated at the Vasai centre?',
        answer: 'We treat back pain, neck pain, sciatica, knee osteoarthritis, frozen shoulder, sports injuries, and post-surgical rehabilitation.'
      },
      {
        question: 'Does the clinic have lift access?',
        answer: 'Yes, Sai Arcade is equipped with passenger elevator access to the 2nd floor for mobility-impaired patients.'
      },
      {
        question: 'Can I schedule a home visit from the Vasai clinic?',
        answer: 'Home physiotherapy visits can be arranged for patients with acute mobility restrictions across Vasai West. Contact our clinic desk to check slot availability.'
      }
    ],
    seo: {
      pageTitle: 'Best Physiotherapist in Vasai | Dr. Jha Physiotherapy & Acupuncture',
      metaDescription: 'Visit the best physiotherapist in Vasai West near Vasai Road Station. Dr. Jha Physiotherapy & Acupuncture offers spine, sciatica, joint & post-surgery rehab in Vasai.',
      keywords: 'best physiotherapist in vasai, physiotherapist vasai west, physiotherapy clinic vasai, dr jha physiotherapy vasai, medical acupuncture vasai, palghar physiotherapy, sciatica back pain vasai',
      geoRegion: 'IN-MH',
      geoPlacename: 'Vasai West, Palghar, Maharashtra',
      canonicalUrl: 'https://drjhaphysio.in/vasai'
    }
  },
  {
    slug: 'surat',
    name: 'Surat',
    tag: 'Regional Centre',
    headline: 'Physiotherapy & Acupuncture in Surat',
    heroTitle: {
      line1: 'Dr. Jha Physiotherapy',
      line2: 'Best Physiotherapist in Surat'
    },
    city: 'Vesu, Surat',
    state: 'Gujarat',
    pincode: '395007',
    address: '304,Shubh Universal ,Vesu main road,Surat',
    fullAddress: '304, Shubh Universal, Vesu Main Road, Surat 395007, Gujarat',
    landmark: 'Near VIP Road junction, Vesu',
    transitInfo: 'Centrally located on Vesu Main Road, easily reachable from Dumas Road and Surat Airport corridor.',
    parking: 'Ample basement and visitor surface parking in Titanium Square commercial complex.',
    phone: '+91 97245 94793',
    whatsapp: '+91 97245 94793',
    socials: {
      youtube: 'https://youtube.com/@dr.jhahealthhub?si=KHKvh-9kBvZelXT1',
      facebook: 'https://www.facebook.com/Drjhahealthlab?rdid=mqnpl0d79hohRlkY&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F17mFYS6bCK%2F#',
      instagram: 'https://www.instagram.com/drjhahealthcarecentre?stkn=MWswMmVhMzN5d3MwZA=='
    },
    openingHours: 'Mon – Sat: 9:00 AM – 8:00 PM',
    timingDetails: [
      { days: 'Monday – Saturday', hours: '9:00 AM – 8:00 PM' },
      { days: 'Sunday', hours: 'Closed' }
    ],
    shortDescription: 'Delivering specialized musculoskeletal rehabilitation, sports performance recovery, and medical acupuncture in Vesu, Surat.',
    description: 'Serving Gujarat from our state-of-the-art facility on Vesu Main Road, Dr. Jha Centre in Surat delivers expert physiotherapy, acupuncture, and sports recovery protocols.',
    about: 'Extending our clinical standards to South Gujarat, the Surat centre in Vesu provides specialized orthopaedic rehabilitation, athletic injury conditioning, and therapeutic acupuncture. Designed to offer a calm, modern setting, the clinic accommodates patients seeking focused care for chronic pain, posture correction, and post-operative recovery.',
    mapUrl: 'https://maps.google.com/?q=Dr+Jha+Physiotherapy+Surat',
    directionsUrl: 'https://maps.google.com/?q=Dr+Jha+Physiotherapy+Surat',
    geo: {
      latitude: 21.1458,
      longitude: 72.7758
    },
    image: '/images/clinics/surat/surat-clinic-2.jpeg',
    gallery: [
      {
        url: '/images/treatments/laser-therapy-surat.webp',
        caption: 'Deep tissue laser photobiomodulation in Surat'
      },
      {
        url: '/images/treatments/exercise-therapy-2-surat.jpeg',
        caption: 'Exercise therapy & physical rehabilitation in Surat'
      },
      {
        url: '/images/treatments/cosmetic-acupuncture-laser-surat.jpeg',
        caption: 'Cosmetic acupuncture & facial laser therapy in Surat'
      },
      {
        url: '/images/treatments/shockwave-therapy-2-surat.jpeg',
        caption: 'Advanced clinical shockwave therapy in Surat'
      }
    ],
    treatmentPhotos: [
      '/images/treatments/laser-therapy-surat.webp',
      '/images/treatments/exercise-therapy-2-surat.jpeg',
      '/images/treatments/cosmetic-acupuncture-laser-surat.jpeg',
      '/images/treatments/shockwave-therapy-2-surat.jpeg'
    ],
    services: [
      'Advanced Musculoskeletal Rehab',
      'Sports Performance & Injury Recovery',
      'Medical Acupuncture',
      'Spine Care & Postural Correction',
      'Electrotherapy & Modalities',
      'Balance & Gait Retraining'
    ],
    treatments: [
      { name: 'Advanced Musculoskeletal Rehab', slug: 'physiotherapy', image: '/images/treatments/exercise-therapy-2-surat.jpeg', category: 'Orthopaedics' },
      { name: 'Sports Performance Recovery', slug: 'shockwave-therapy', image: '/images/treatments/shockwave-therapy-2-surat.jpeg', category: 'Sports Rehab' },
      { name: 'Medical Acupuncture & Needling', slug: 'acupuncture', image: '/images/treatments/acupuncture-2.webp', category: 'Acupuncture' },
      { name: 'Spine Alignment & Postural Laser Therapy', slug: 'laser-therapy', image: '/images/treatments/laser-therapy-surat.webp', category: 'Spine Care' },
      { name: 'Facial Rejuvenation & Cosmetic Laser', slug: 'cosmetic-acupuncture-laser', image: '/images/treatments/cosmetic-acupuncture-laser-surat.jpeg', category: 'Aesthetic Care' }
    ],
    conditions: [
      { name: 'Lower Back Pain & Lumbar Strain', slug: 'back-pain' },
      { name: 'Sciatica & Disc Irritation', slug: 'sciatica' },
      { name: 'Athletic Knee & Ligament Injuries', slug: 'sports-injuries' },
      { name: 'Cervical Neck Stiffness', slug: 'neck-pain' },
      { name: 'Shoulder Impingement & Rotator Cuff', slug: 'frozen-shoulder' }
    ],
    doctorIds: ['dr-pranab-jha', 'hr-samta-salecha'],
    reviews: [
      {
        quote: 'Dr. Samta Salecha is very knowledgeable in acupuncture and pain management. Got tremendous relief from chronic spine and joint issues in just a few visits at the Surat centre.',
        author: 'Ketan Patel',
        location: 'Vesu, Surat',
        condition: 'Spine & Joint Rehabilitation',
        source: 'Verified Patient Feedback',
        verified: true
      }
    ],
    faqs: [
      {
        question: 'How do I locate the Surat clinic in Vesu?',
        answer: 'Our clinic is located in 301 Titanium Square on Vesu Main Road, readily accessible with dedicated elevators and reserved visitor parking.'
      },
      {
        question: 'Do I need a doctor referral to visit the Surat centre?',
        answer: 'No referral is mandatory. You can schedule a direct consultation for physical therapy assessment and acupuncture care.'
      },
      {
        question: 'What modes of therapy are provided at Surat?',
        answer: 'We provide orthopaedic physiotherapy, manual therapy, medical acupuncture, sports conditioning, electrotherapy, and individualized home exercise regimens.'
      }
    ],
    seo: {
      pageTitle: 'Best Physiotherapist in Surat | Dr. Jha Physiotherapy & Acupuncture Vesu',
      metaDescription: 'Consult the best physiotherapist in Surat at Dr. Jha Physiotherapy & Acupuncture, Vesu Main Road. Expert sports rehab, laser therapy, spine care & acupuncture.',
      keywords: 'best physiotherapist in surat, physiotherapist vesu surat, physiotherapy clinic surat, dr jha physiotherapy surat, medical acupuncture surat, sports injury physiotherapy vesu, laser therapy surat',
      geoRegion: 'IN-GJ',
      geoPlacename: 'Vesu, Surat, Gujarat',
      canonicalUrl: 'https://drjhaphysio.in/surat'
    }
  }
]

/**
 * Retrieve branch data by slug
 * @param {string} slug 
 * @returns {object|undefined}
 */
export const getBranchBySlug = (slug) => {
  if (!slug) return undefined
  return branches.find((b) => b.slug.toLowerCase() === slug.toLowerCase())
}
