import {
  boolean,
  integer,
  pgTable,
  serial,
  text,
  timestamp,
  uniqueIndex,
} from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(),
  email: text('email').notNull(),
  name: text('name').notNull().default(''),
  phone: text('phone').notNull().default(''),
  state: text('state').notNull().default(''),
  city: text('city').notNull().default(''),
  qualification: text('qualification').notNull().default(''),
  role: text('role').notNull().default('student'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const colleges = pgTable('colleges', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  name: text('name').notNull(),
  shortCode: text('short_code').notNull().default('RC'),
  type: text('type').notNull(), // Government | Private | Deemed
  universityType: text('university_type').notNull(),
  state: text('state').notNull(),
  city: text('city').notNull(),
  country: text('country').notNull().default('India'),
  isStudyAbroad: boolean('is_study_abroad').notNull().default(false),
  address: text('address').notNull().default(''),
  category: text('category').notNull(), // Engineering | Medical | Management | etc.
  coursesSummary: text('courses_summary').notNull(),
  annualFeeDisplay: text('annual_fee_display').notNull(),
  annualFeeNumeric: integer('annual_fee_numeric').notNull().default(0),
  accreditation: text('accreditation').notNull().default('Pending Verification'),
  approval: text('approval').notNull().default('Pending Verification'),
  admissionStatus: text('admission_status').notNull().default('Enquiry Open'),
  verificationStatus: text('verification_status')
    .notNull()
    .default('Demo Data — Verify Official Notice'),
  imageUrl: text('image_url').notNull().default(''),
  about: text('about').notNull(),
  eligibility: text('eligibility').notNull().default(''),
  admissionProcess: text('admission_process').notNull().default(''),
  infrastructure: text('infrastructure').notNull().default(''),
  facilities: text('facilities').notNull().default(''),
  hostelInfo: text('hostel_info').notNull().default(''),
  officialWebsite: text('official_website').notNull().default(''),
  contactEmail: text('contact_email').notNull().default(''),
  contactPhone: text('contact_phone').notNull().default(''),
  isFeatured: boolean('is_featured').notNull().default(false),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const courses = pgTable('courses', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  stream: text('stream').notNull(),
  title: text('title').notNull(),
  shortName: text('short_name').notNull(),
  level: text('level').notNull(), // Diploma | UG | PG | Certificate | Abroad
  duration: text('duration').notNull(),
  overview: text('overview').notNull(),
  eligibility: text('eligibility').notNull(),
  admissionProcess: text('admission_process').notNull(),
  entranceExams: text('entrance_exams').notNull(),
  careerOpportunities: text('career_opportunities').notNull(),
  faqsJson: text('faqs_json').notNull().default('[]'),
  isPopular: boolean('is_popular').notNull().default(false),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const scholarships = pgTable('scholarships', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  title: text('title').notNull(),
  provider: text('provider').notNull(),
  category: text('category').notNull(),
  eligibility: text('eligibility').notNull(),
  amountInfo: text('amount_info').notNull(),
  deadlineInfo: text('deadline_info').notNull(),
  applicationGuidance: text('application_guidance').notNull(),
  officialPortal: text('official_portal').notNull().default(''),
  verificationStatus: text('verification_status')
    .notNull()
    .default('Reference Guide — Confirm on Official Portal'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const articles = pgTable('articles', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  title: text('title').notNull(),
  category: text('category').notNull(),
  summary: text('summary').notNull(),
  content: text('content').notNull(),
  author: text('author').notNull().default('Rudra Campus Editorial Desk'),
  publishedDate: text('published_date').notNull(),
  readTime: text('read_time').notNull().default('4 min read'),
  imageUrl: text('image_url').notNull().default(''),
  isPublished: boolean('is_published').notNull().default(true),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const enquiries = pgTable('enquiries', {
  id: serial('id').primaryKey(),
  leadId: text('lead_id').notNull().unique(),
  userId: integer('user_id').references(() => users.id, { onDelete: 'set null' }),
  studentName: text('student_name').notNull(),
  mobile: text('mobile').notNull(),
  email: text('email').notNull(),
  state: text('state').notNull(),
  city: text('city').notNull(),
  qualification: text('qualification').notNull(),
  interestedCourse: text('interested_course').notNull(),
  preferredCollege: text('preferred_college').notNull().default(''),
  admissionSession: text('admission_session').notNull(),
  message: text('message').notNull().default(''),
  status: text('status').notNull().default('New'),
  duplicateFlag: boolean('duplicate_flag').notNull().default(false),
  consentGiven: boolean('consent_given').notNull().default(true),
  notes: text('notes').notNull().default(''),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const savedColleges = pgTable(
  'saved_colleges',
  {
    id: serial('id').primaryKey(),
    userId: integer('user_id')
      .references(() => users.id, { onDelete: 'cascade' })
      .notNull(),
    collegeId: integer('college_id')
      .references(() => colleges.id, { onDelete: 'cascade' })
      .notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
  },
  (table) => [uniqueIndex('saved_colleges_user_college_idx').on(table.userId, table.collegeId)],
);

export const testimonials = pgTable('testimonials', {
  id: serial('id').primaryKey(),
  studentName: text('student_name').notNull(),
  program: text('program').notNull(),
  institution: text('institution').notNull(),
  quote: text('quote').notNull(),
  verifiedPermission: boolean('verified_permission').notNull().default(false),
  isPublished: boolean('is_published').notNull().default(false),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const seoPages = pgTable('seo_pages', {
  id: serial('id').primaryKey(),
  pagePath: text('page_path').notNull().unique(),
  title: text('title').notNull(),
  metaDescription: text('meta_description').notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export type UserRow = typeof users.$inferSelect;
export type CollegeRow = typeof colleges.$inferSelect;
export type CourseRow = typeof courses.$inferSelect;
export type ScholarshipRow = typeof scholarships.$inferSelect;
export type ArticleRow = typeof articles.$inferSelect;
export type EnquiryRow = typeof enquiries.$inferSelect;
export type TestimonialRow = typeof testimonials.$inferSelect;
export type SeoPageRow = typeof seoPages.$inferSelect;
