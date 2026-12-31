export const BRAND = {
  name: 'RUDRA CAMPUS',
  shortName: 'Rudra Campus',
  tagline: 'Your Future. Our Guidance. Your Success.',
  email: 'admissions@rudracampus.example',
  officeLocation: 'Patna · Delhi NCR · Pan-India Counselling Desk',
  helpline1: '9693902085',
  helpline1Display: '+91 96939 02085',
  helpline1Href: 'tel:+919693902085',
  helpline2: '8102989406',
  helpline2Display: '+91 81029 89406',
  helpline2Href: 'tel:+918102989406',
  whatsappHref:
    'https://wa.me/919693902085?text=Hello%20Rudra%20Campus%2C%20I%20would%20like%20admission%20guidance%20and%20course%20details.',
  counselHours: 'Mon – Sat · 9:30 AM – 7:00 PM IST',
} as const;

export const IMAGES = {
  heroCampus: '/images/hero_campus_1798695857057.jpg',
  engineering: '/images/campus_engineering_1798695857636.jpg',
  medical: '/images/campus_medical_1798695858120.jpg',
  management: '/images/campus_management_1798695858209.jpg',
  studyAbroad: '/images/study_abroad_1798695858290.jpg',
  counselling: '/images/counselling_session_1798695859742.jpg',
  himalayan: '/images/campus_himalayan_1798698632095.jpg',
  rajasthan: '/images/campus_rajasthan_1798698630912.jpg',
  heritageBihar: '/images/campus_heritage_bihar_1798698631668.jpg',
  gujaratModern: '/images/campus_gujarat_modern_1798698633695.jpg',
  punjabGreen: '/images/campus_punjab_green_1798698631184.jpg',
} as const;

export const COURSE_STREAMS = [
  { name: 'Engineering', slug: 'btech-engineering', countLabel: 'B.Tech · M.Tech · Diploma', description: 'Computer Science, Civil, Mechanical, Electrical, AI & Polytechnic pathways.' },
  { name: 'Medical', slug: 'mbbs-medical', countLabel: 'MBBS · BDS · BAMS · BHMS · BUMS', description: 'NEET-based undergraduate medical, dental, and AYUSH degree programs.' },
  { name: 'Nursing', slug: 'bsc-nursing', countLabel: 'ANM · GNM · B.Sc · M.Sc Nursing', description: 'Clinical nursing training and hospital-affiliated healthcare degrees.' },
  { name: 'Pharmacy', slug: 'bpharm-pharmacy', countLabel: 'D.Pharm · B.Pharm · M.Pharm', description: 'Pharmaceutical sciences, clinical research, and regulatory practice.' },
  { name: 'Paramedical', slug: 'bmlt-paramedical', countLabel: 'BMLT · DMLT · BPT · MPT', description: 'Diagnostic laboratory technology, physiotherapy, and allied health.' },
  { name: 'Management', slug: 'mba-management', countLabel: 'BBA · MBA · PGDM', description: 'Finance, marketing, HR, analytics, and operations leadership tracks.' },
  { name: 'Computer Applications', slug: 'bca-computer-applications', countLabel: 'BCA · MCA · B.Sc IT · M.Sc IT', description: 'Software engineering, cloud systems, databases, and applied computing.' },
  { name: 'Law', slug: 'ba-llb-law', countLabel: 'BA LLB · LLB · LLM', description: 'Integrated five-year and postgraduate legal studies with moot court training.' },
  { name: 'Agriculture', slug: 'bsc-agriculture', countLabel: 'B.Sc Agriculture · M.Sc Agri', description: 'Agronomy, horticulture, food technology, and agribusiness management.' },
  { name: 'Hotel Management', slug: 'bhm-hotel-management', countLabel: 'BHM · Diploma Hospitality', description: 'Hospitality operations, culinary arts, and tourism administration.' },
  { name: 'Diploma & Polytechnic', slug: 'diploma-polytechnic', countLabel: 'Polytechnic · ITI · Lateral Entry', description: 'Skill-first technical diplomas after Class 10th and Class 12th.' },
  { name: 'Study Abroad', slug: 'study-abroad-programs', countLabel: 'UK · Germany · Canada · MBBS Abroad', description: 'University shortlisting, SOP guidance, scholarships, and visa readiness.' },
] as const;

export const INDIAN_STATES = [
  'Bihar',
  'Uttar Pradesh',
  'Rajasthan',
  'Uttarakhand',
  'Punjab',
  'Gujarat',
  'Sikkim',
  'Jharkhand',
  'Haryana',
  'Delhi NCR',
  'Maharashtra',
  'Karnataka',
  'Madhya Pradesh',
  'Chhattisgarh',
  'Odisha',
  'Telangana',
  'Manipur',
  'West Bengal',
  'Tamil Nadu',
  'Kerala',
  'Location Pending',
] as const;

export const LEAD_STATUSES = [
  'New',
  'Contacted',
  'Interested',
  'Application Started',
  'Admission Applied',
  'Converted',
  'Not Interested',
] as const;

export const QUALIFICATIONS = [
  'Class 10th Appearing / Passed',
  'Class 12th Science (PCM)',
  'Class 12th Science (PCB)',
  'Class 12th Commerce',
  'Class 12th Arts / Humanities',
  'Diploma / Polytechnic',
  'Graduate (Pursuing / Completed)',
  'Postgraduate (Pursuing / Completed)',
] as const;

export const ADMISSION_SESSIONS = [
  '2026–27 Academic Session',
  '2027–28 Academic Session',
  'Spring / Next Intake (Abroad)',
] as const;

export const HOME_FAQS = [
  {
    q: 'How does Rudra Campus help students choose the right college?',
    a: 'Our counsellors first evaluate your Class 10th/12th/graduation stream, budget, preferred state, and career goals. We then share shortlisted institutions with clearly labelled approval, fee, and verification details so you can compare calmly before applying.',
  },
  {
    q: 'Are the annual fees and approvals shown on the portal verified?',
    a: 'Where sample or demo listings are shown on this portal, they are explicitly marked as Demo Data or Awaiting Official Verification. Before finalising any admission or paying fees, we always guide families to verify exact notices directly on the respective university or regulatory portal.',
  },
  {
    q: 'Can students after Class 10th or Diploma get guidance?',
    a: 'Yes. We advise Class 10th students on Polytechnic, Diploma, ITI, and intermediate stream selection, and help Diploma holders explore lateral-entry B.Tech pathways across Indian states.',
  },
  {
    q: 'Does Rudra Campus provide scholarship and documentation support?',
    a: 'Yes. Counsellors explain national and state-level scholarship eligibility, central counselling portals, document checklists, and application timelines so students do not miss official deadlines.',
  },
  {
    q: 'How can I speak directly to an admission counsellor?',
    a: 'You can call our official admission helplines directly at +91 96939 02085 or +91 81029 89406, message us on WhatsApp at 9693902085, or submit the online admission enquiry form to receive a tracked Lead ID.',
  },
] as const;
