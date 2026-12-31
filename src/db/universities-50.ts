import { IMAGES } from '../lib/constants.ts';

interface UniInput {
  slug: string;
  name: string;
  shortCode: string;
  city: string;
  state: string;
  type: 'Government' | 'Private' | 'Deemed';
  universityType: string;
  category: string;
  coursesSummary: string;
  imageUrl: string;
  isFeatured?: boolean;
}

const UNI_LIST: UniInput[] = [
  { slug: 'guru-kashi-university-bathinda', name: 'Guru Kashi University', shortCode: 'GKU', city: 'Bathinda', state: 'Punjab', type: 'Private', universityType: 'Private University', category: 'Engineering', coursesSummary: 'B.Tech, Agriculture, Management, Nursing, Pharmacy, Law', imageUrl: IMAGES.punjabGreen, isFeatured: true },
  { slug: 'ganpat-university-mehsana', name: 'Ganpat University', shortCode: 'GUNI', city: 'Mehsana', state: 'Gujarat', type: 'Private', universityType: 'Private University', category: 'Engineering', coursesSummary: 'B.Tech, Pharmacy, Management, Computer Applications, Science', imageUrl: IMAGES.gujaratModern, isFeatured: true },
  { slug: 'jagannath-university-jaipur', name: 'Jagannath University', shortCode: 'JNUJ', city: 'Jaipur', state: 'Rajasthan', type: 'Private', universityType: 'Private University', category: 'Management', coursesSummary: 'B.Tech, BBA, MBA, Law, Agriculture, Architecture', imageUrl: IMAGES.rajasthan },
  { slug: 'jaipur-national-university-jaipur', name: 'Jaipur National University', shortCode: 'JNU', city: 'Jaipur', state: 'Rajasthan', type: 'Private', universityType: 'Private University', category: 'Medical', coursesSummary: 'MBBS, B.Tech, Nursing, Pharmacy, Management, Law', imageUrl: IMAGES.rajasthan, isFeatured: true },
  { slug: 'jb-institute-of-technology-dehradun', name: 'JB Institute of Technology (JBIT)', shortCode: 'JBIT', city: 'Dehradun', state: 'Uttarakhand', type: 'Private', universityType: 'Autonomous Institute', category: 'Engineering', coursesSummary: 'B.Tech, M.Tech, Diploma, BBA, BCA, B.Sc Agriculture', imageUrl: IMAGES.himalayan },
  { slug: 'kashi-institute-of-technology-varanasi', name: 'Kashi Institute of Technology', shortCode: 'KIT', city: 'Varanasi', state: 'Uttar Pradesh', type: 'Private', universityType: 'Autonomous Institute', category: 'Engineering', coursesSummary: 'B.Tech, B.Pharm, D.Pharm, MBA, BBA, BCA', imageUrl: IMAGES.engineering },
  { slug: 'mangalayatan-university-aligarh', name: 'Mangalayatan University', shortCode: 'MU', city: 'Aligarh', state: 'Uttar Pradesh', type: 'Private', universityType: 'Private University', category: 'Management', coursesSummary: 'B.Tech, MBA, Law, Pharmacy, Nursing, Humanities', imageUrl: IMAGES.punjabGreen },
  { slug: 'mangalmay-group-of-institutions-greater-noida', name: 'Mangalmay Group of Institutions', shortCode: 'MGI', city: 'Greater Noida', state: 'Uttar Pradesh', type: 'Private', universityType: 'Autonomous Institute', category: 'Management', coursesSummary: 'MBA, PGDM, B.Tech, BBA, BCA, B.Ed', imageUrl: IMAGES.management },
  { slug: 'mats-university-raipur', name: 'MATS University', shortCode: 'MATS', city: 'Raipur', state: 'Chhattisgarh', type: 'Private', universityType: 'Private University', category: 'Law', coursesSummary: 'B.Tech, Law, Management, Fashion, Science, Humanities', imageUrl: IMAGES.heroCampus },
  { slug: 'mewar-university-chittorgarh', name: 'Mewar University', shortCode: 'MEW', city: 'Chittorgarh', state: 'Rajasthan', type: 'Private', universityType: 'Private University', category: 'Engineering', coursesSummary: 'B.Tech, Law, Pharmacy, Agriculture, Nursing, Management', imageUrl: IMAGES.rajasthan },
  { slug: 'mng-group-of-institutions-bengaluru', name: 'MNG Group of Institutions', shortCode: 'MNG', city: 'Bengaluru', state: 'Karnataka', type: 'Private', universityType: 'Autonomous Institute', category: 'Nursing', coursesSummary: 'Nursing, Pharmacy, Paramedical, Management (Confirm Courses)', imageUrl: IMAGES.medical },
  { slug: 'noida-international-university-greater-noida', name: 'Noida International University', shortCode: 'NIU', city: 'Greater Noida', state: 'Uttar Pradesh', type: 'Private', universityType: 'Private University', category: 'Medical', coursesSummary: 'MBBS, B.Tech, Nursing, Management, Law, Allied Health', imageUrl: IMAGES.gujaratModern, isFeatured: true },
  { slug: 'roorkee-institute-of-technology-roorkee', name: 'Roorkee Institute of Technology', shortCode: 'RIT', city: 'Roorkee', state: 'Uttarakhand', type: 'Private', universityType: 'Autonomous Institute', category: 'Engineering', coursesSummary: 'B.Tech, M.Tech, MCA, MBA, BBA, BCA, Agriculture', imageUrl: IMAGES.himalayan },
  { slug: 'sandip-university-nashik', name: 'Sandip University', shortCode: 'SU', city: 'Nashik', state: 'Maharashtra', type: 'Private', universityType: 'Private University', category: 'Engineering', coursesSummary: 'B.Tech, Computer Applications, Law, Pharmacy, Management', imageUrl: IMAGES.gujaratModern, isFeatured: true },
  { slug: 'shivalik-college-of-engineering-dehradun', name: 'Shivalik College of Engineering', shortCode: 'SCE', city: 'Dehradun', state: 'Uttarakhand', type: 'Private', universityType: 'Autonomous Institute', category: 'Engineering', coursesSummary: 'B.Tech, B.Pharm, D.Pharm, BBA, BCA, Agriculture', imageUrl: IMAGES.himalayan },
  { slug: 'shobhit-university-meerut', name: 'Shobhit University', shortCode: 'SHU', city: 'Meerut', state: 'Uttar Pradesh', type: 'Deemed', universityType: 'Deemed University', category: 'Engineering', coursesSummary: 'B.Tech, Law, Management, Pharmacy, Biomedical Sciences', imageUrl: IMAGES.punjabGreen },
  { slug: 'shri-ram-group-of-colleges-muzaffarnagar', name: 'Shri Ram Group of Colleges', shortCode: 'SRGC', city: 'Muzaffarnagar', state: 'Uttar Pradesh', type: 'Private', universityType: 'Autonomous Institute', category: 'Management', coursesSummary: 'B.Tech, BBA, BCA, MBA, Law, Pharmacy, Agriculture', imageUrl: IMAGES.engineering },
  { slug: 'silver-oak-university-ahmedabad', name: 'Silver Oak University', shortCode: 'SOU', city: 'Ahmedabad', state: 'Gujarat', type: 'Private', universityType: 'Private University', category: 'Computer Applications', coursesSummary: 'B.Tech, BCA, MCA, Management, Nursing, Pharmacy', imageUrl: IMAGES.gujaratModern },
  { slug: 'srm-university-delhi-ncr-sonipat', name: 'SRM University Delhi-NCR', shortCode: 'SRM', city: 'Sonipat', state: 'Haryana', type: 'Private', universityType: 'Private University', category: 'Engineering', coursesSummary: 'B.Tech, MBA, Law, Hotel Management, Sciences', imageUrl: IMAGES.punjabGreen, isFeatured: true },
  { slug: 'usha-martin-university-ranchi', name: 'Usha Martin University', shortCode: 'UMU', city: 'Ranchi', state: 'Jharkhand', type: 'Private', universityType: 'Private University', category: 'Engineering', coursesSummary: 'B.Tech, Agriculture, Pharmacy, Nursing, Management, Law', imageUrl: IMAGES.engineering },
  { slug: 'vivekananda-global-university-jaipur', name: 'Vivekananda Global University', shortCode: 'VGU', city: 'Jaipur', state: 'Rajasthan', type: 'Private', universityType: 'Private University', category: 'Engineering', coursesSummary: 'B.Tech, Architecture, Law, Management, Agriculture, Design', imageUrl: IMAGES.rajasthan, isFeatured: true },
  { slug: 'niot-group-of-institutions-greater-noida', name: 'NIOT Group of Institutions', shortCode: 'NIOT', city: 'Greater Noida', state: 'Uttar Pradesh', type: 'Private', universityType: 'Autonomous Institute', category: 'Engineering', coursesSummary: 'B.Tech, Polytechnic, Management, Pharmacy (Confirm Courses)', imageUrl: IMAGES.engineering },
  { slug: 'global-group-of-institutions-amritsar', name: 'Global Group of Institutions', shortCode: 'GGI', city: 'Amritsar', state: 'Punjab', type: 'Private', universityType: 'Autonomous Institute', category: 'Engineering', coursesSummary: 'B.Tech, B.Pharm, Hotel Management, MBA, BCA, BBA', imageUrl: IMAGES.punjabGreen },
  { slug: 'himalaya-college-of-professional-education-patna', name: 'Himalaya College of Professional Education', shortCode: 'HCPE', city: 'Patna', state: 'Bihar', type: 'Private', universityType: 'Autonomous Institute', category: 'Computer Applications', coursesSummary: 'BCA, BBA, Management, Nursing & Professional Programs (Confirm)', imageUrl: IMAGES.heritageBihar },
  { slug: 'gurdas-group-of-colleges-punjab', name: 'Gurdas Group of Colleges', shortCode: 'GGC', city: 'Punjab (Confirm City)', state: 'Punjab', type: 'Private', universityType: 'Autonomous Institute', category: 'Engineering', coursesSummary: 'Engineering, Management, Pharmacy, Nursing (Confirm Courses)', imageUrl: IMAGES.punjabGreen },
  { slug: 'sanskriti-university-mathura', name: 'Sanskriti University', shortCode: 'SKTU', city: 'Mathura', state: 'Uttar Pradesh', type: 'Private', universityType: 'Private University', category: 'Medical', coursesSummary: 'B.Tech, Ayurveda, Nursing, Pharmacy, Agriculture, MBA', imageUrl: IMAGES.heroCampus },
  { slug: 'nirwan-university-jaipur', name: 'Nirwan University', shortCode: 'NUJ', city: 'Jaipur', state: 'Rajasthan', type: 'Private', universityType: 'Private University', category: 'Paramedical', coursesSummary: 'Pharmacy, Paramedical, Nursing, Law, Engineering, Agriculture', imageUrl: IMAGES.rajasthan },
  { slug: 'asian-international-university-imphal', name: 'Asian International University', shortCode: 'AIU', city: 'Imphal', state: 'Manipur', type: 'Private', universityType: 'Private University', category: 'Management', coursesSummary: 'Management, Engineering, Law, Science, Humanities (Verify)', imageUrl: IMAGES.himalayan },
  { slug: 'matrix-skill-university-sikkim', name: 'Matrix Skill University', shortCode: 'MSU', city: 'Sikkim (Confirm City)', state: 'Sikkim', type: 'Private', universityType: 'Private University', category: 'Diploma & Polytechnic', coursesSummary: 'Skill-Based Diplomas, UG, PG & Vocational Programs (Verify)', imageUrl: IMAGES.himalayan },
  { slug: 'guru-nanak-university-hyderabad', name: 'Guru Nanak University', shortCode: 'GNU', city: 'Hyderabad', state: 'Telangana', type: 'Private', universityType: 'Private University', category: 'Engineering', coursesSummary: 'B.Tech, Pharmacy, Management, Law, Allied Health Sciences', imageUrl: IMAGES.gujaratModern },
  { slug: 'sikkim-skilltech-university-sikkim', name: 'Sikkim SkillTech University', shortCode: 'SSTU', city: 'Sikkim (Confirm City)', state: 'Sikkim', type: 'Private', universityType: 'Private University', category: 'Diploma & Polytechnic', coursesSummary: 'Vocational, Skill & Technical Degree Programs (Verify)', imageUrl: IMAGES.himalayan },
  { slug: 'mk-university-location-pending', name: 'M.K. University', shortCode: 'MKU', city: 'To be confirmed', state: 'Location Pending', type: 'Private', universityType: 'Private University', category: 'Management', coursesSummary: 'Course list & location awaiting official confirmation', imageUrl: IMAGES.heroCampus },
  { slug: 'sri-sri-university-cuttack', name: 'Sri Sri University', shortCode: 'SSU', city: 'Cuttack', state: 'Odisha', type: 'Private', universityType: 'Private University', category: 'Agriculture', coursesSummary: 'Management, Agriculture, Architecture, Science, Humanities', imageUrl: IMAGES.heroCampus },
  { slug: 'duke-international-university-south-sikkim', name: 'Duke International University', shortCode: 'DIU', city: 'South Sikkim', state: 'Sikkim', type: 'Private', universityType: 'Private University', category: 'Management', coursesSummary: 'UG, PG & Vocational Programs (Verify Official List)', imageUrl: IMAGES.himalayan },
  { slug: 'shri-rukmani-dwarkadhish-university-west-sikkim', name: 'Shri Rukmani Dwarkadhish University', shortCode: 'SRDU', city: 'West Sikkim', state: 'Sikkim', type: 'Private', universityType: 'Private University', category: 'Management', coursesSummary: 'UG & PG Programs (Verify Official List & Approvals)', imageUrl: IMAGES.himalayan },
  { slug: 'shri-khushal-das-university-hanumangarh', name: 'Shri Khushal Das University', shortCode: 'SKDU', city: 'Hanumangarh', state: 'Rajasthan', type: 'Private', universityType: 'Private University', category: 'Agriculture', coursesSummary: 'Agriculture, Engineering, Pharmacy, Law, Management', imageUrl: IMAGES.rajasthan },
  { slug: 'university-of-north-west-himalayas-dehradun', name: 'The University of North West Himalayas', shortCode: 'UNWH', city: 'Dehradun', state: 'Uttarakhand', type: 'Private', universityType: 'Private University', category: 'Engineering', coursesSummary: 'Engineering, Management, Science & Allied Tracks (Verify)', imageUrl: IMAGES.himalayan },
  { slug: 'marwadi-university-rajkot', name: 'Marwadi University', shortCode: 'MARU', city: 'Rajkot', state: 'Gujarat', type: 'Private', universityType: 'Private University', category: 'Engineering', coursesSummary: 'B.Tech, MBA, Law, Pharmacy, Computer Applications, Science', imageUrl: IMAGES.gujaratModern },
  { slug: 'sage-university-indore', name: 'SAGE University', shortCode: 'SAGE', city: 'Indore', state: 'Madhya Pradesh', type: 'Private', universityType: 'Private University', category: 'Engineering', coursesSummary: 'B.Tech, MBA, Law, Pharmacy, Design, Journalism', imageUrl: IMAGES.management },
  { slug: 'arka-jain-university-gamharia', name: 'ARKA JAIN University', shortCode: 'AJU', city: 'Gamharia', state: 'Jharkhand', type: 'Private', universityType: 'Private University', category: 'Management', coursesSummary: 'B.Tech, BBA, MBA, Pharmacy, Nursing, Law, BCA', imageUrl: IMAGES.management },
  { slug: 'sikkim-professional-university-gangtok', name: 'Sikkim Professional University', shortCode: 'SPU', city: 'Gangtok', state: 'Sikkim', type: 'Private', universityType: 'Private University', category: 'Pharmacy', coursesSummary: 'Pharmacy, Nursing, Paramedical, Management, Law, Science', imageUrl: IMAGES.himalayan },
  { slug: 'tulas-institute-dehradun', name: "Tula's Institute", shortCode: 'TULA', city: 'Dehradun', state: 'Uttarakhand', type: 'Private', universityType: 'Autonomous Institute', category: 'Engineering', coursesSummary: 'B.Tech, M.Tech, MBA, BBA, BCA, B.Sc Agriculture', imageUrl: IMAGES.himalayan },
  { slug: 'niet-greater-noida', name: 'NIET – Noida Institute of Engineering and Technology', shortCode: 'NIET', city: 'Greater Noida', state: 'Uttar Pradesh', type: 'Private', universityType: 'Autonomous Institute', category: 'Engineering', coursesSummary: 'B.Tech, M.Tech, MBA, MCA, B.Pharm, M.Pharm', imageUrl: IMAGES.engineering, isFeatured: true },
  { slug: 'amity-university-patna', name: 'Amity University Patna', shortCode: 'AUP', city: 'Patna', state: 'Bihar', type: 'Private', universityType: 'Private University', category: 'Management', coursesSummary: 'B.Tech, BBA, MBA, BCA, MCA, Law, Journalism', imageUrl: IMAGES.gujaratModern, isFeatured: true },
  { slug: 'aryabhatta-knowledge-university-patna', name: 'Aryabhatta Knowledge University', shortCode: 'AKU', city: 'Patna', state: 'Bihar', type: 'Government', universityType: 'State University', category: 'Engineering', coursesSummary: 'Engineering, Medical, Pharmacy, Nursing, Management, Education', imageUrl: IMAGES.heritageBihar, isFeatured: true },
  { slug: 'patna-university-patna', name: 'Patna University', shortCode: 'PU', city: 'Patna', state: 'Bihar', type: 'Government', universityType: 'State University', category: 'Computer Applications', coursesSummary: 'Arts, Science, Commerce, Law, Management, Education', imageUrl: IMAGES.heritageBihar, isFeatured: true },
  { slug: 'magadh-university-bodh-gaya', name: 'Magadh University', shortCode: 'MUBG', city: 'Bodh Gaya', state: 'Bihar', type: 'Government', universityType: 'State University', category: 'Management', coursesSummary: 'UG, PG, Vocational & Professional Programs', imageUrl: IMAGES.heritageBihar },
  { slug: 'lalit-narayan-mithila-university-darbhanga', name: 'Lalit Narayan Mithila University', shortCode: 'LNMU', city: 'Darbhanga', state: 'Bihar', type: 'Government', universityType: 'State University', category: 'Management', coursesSummary: 'Arts, Science, Commerce, Education, Law & Management', imageUrl: IMAGES.heritageBihar },
  { slug: 'chanakya-national-law-university-patna', name: 'Chanakya National Law University', shortCode: 'CNLU', city: 'Patna', state: 'Bihar', type: 'Government', universityType: 'State University', category: 'Law', coursesSummary: 'BA LLB (Hons), BBA LLB (Hons), LLM, Ph.D.', imageUrl: IMAGES.heritageBihar, isFeatured: true },
  { slug: 'mahatma-gandhi-central-university-motihari', name: 'Mahatma Gandhi Central University', shortCode: 'MGCU', city: 'Motihari', state: 'Bihar', type: 'Government', universityType: 'Central University', category: 'Computer Applications', coursesSummary: 'B.Tech, MBA, Sciences, Humanities, Social Sciences', imageUrl: IMAGES.heritageBihar, isFeatured: true },
];

export const UNIVERSITIES_50 = UNI_LIST.map((u) => ({
  slug: u.slug,
  name: u.name,
  shortCode: u.shortCode,
  type: u.type,
  universityType: u.universityType,
  state: u.state,
  city: u.city,
  country: 'India',
  isStudyAbroad: false,
  address:
    u.city === 'To be confirmed'
      ? 'Location to be confirmed'
      : `${u.city}, ${u.state}, India`,
  category: u.category,
  coursesSummary: u.coursesSummary,
  annualFeeDisplay: 'Confirm via Official Prospectus',
  annualFeeNumeric: 0,
  accreditation: 'Awaiting Official Verification',
  approval: 'Verify on Official Portal (UGC / AICTE / State)',
  admissionStatus: 'Enquiry Open',
  verificationStatus: 'Awaiting Official Verification',
  imageUrl: u.imageUrl,
  about: `${u.name} located in ${
    u.city === 'To be confirmed' ? 'location to be confirmed' : `${u.city}, ${u.state}`
  }. Contact Rudra Campus admission helplines (+91 96939 02085 / +91 81029 89406) for course guidance, updated fee schedules, eligibility norms, and official portal verification steps before applying. Note: The photo displayed is a representative regional campus image; admins may upload the official institution photo anytime.`,
  eligibility:
    'Course-specific eligibility (Class 10th / 12th / Diploma / Graduation / entrance exams) should be confirmed against the latest official admission brochure.',
  admissionProcess:
    'Check official university/counselling portal timelines, submit required academic marksheets, and verify seat allotment before fee payment.',
  infrastructure:
    'Academic infrastructure details awaiting official prospectus verification.',
  facilities:
    'Confirm library, lab, transport, and medical facilities directly with the admissions office.',
  hostelInfo:
    'Hostel availability and annual mess charges vary by campus; confirm directly on enquiry.',
  officialWebsite: '',
  contactEmail: 'admissions@rudracampus.example',
  contactPhone: '9693902085',
  isFeatured: Boolean(u.isFeatured),
}));
