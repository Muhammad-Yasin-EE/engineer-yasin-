export interface ScholarshipItem {
  id: string
  name: string
  country: string
  funding: string
  eligible: string
  openingDate: string
  closingDate: string
  fields: string
  applyUrl: string
  image: string
  notes?: string
  featured?: boolean
}

export interface GermanEposCourse {
  id: number
  university: string
  program: string
  field: string
  funding: string
  opening: string
  closing: string
  applyUrl: string
  image: string
}

export interface PakistaniUniversity {
  id: number
  name: string
  city: string
  meritAid: string
  needAid: string
  graduateAid: string
  fields: string
  opening: string
  closing: string
  applyUrl: string
  image: string
}

export interface MinorityAid {
  title: string
  target: string
  level: string
  funding: string
  eligibility: string
  fields: string
  opening: string
  closing: string
  applyUrl: string
  image: string
}

export const internationalScholarships: ScholarshipItem[] = [
  {
    id: 'chevening',
    name: 'Chevening Scholarship (UK Government)',
    country: 'United Kingdom 🇬🇧',
    funding: '✅ Fully Funded (Tuition + Monthly Stipend + Airfare)',
    eligible: '✅ Pakistan & Eligible Countries',
    openingDate: '2027–28 cycle',
    closingDate: 'Closed; next cycle not confirmed',
    fields: 'Almost all Master’s fields except Clinical Medicine. Public Policy, Education, Law, Development, Business, Climate, IT, Economics.',
    applyUrl: 'https://www.chevening.org/scholarship/Pakistan/',
    image: '/images/scholarship-chevening-uk.jpg',
    featured: true,
    notes: 'Requires 2 years (2,800 hours) work experience and leadership potential. Return to Pakistan for 2 years after study.'
  },
  {
    id: 'fulbright',
    name: 'Fulbright Foreign Student Program (USEFP)',
    country: 'United States 🇺🇸',
    funding: '✅ Fully Funded (Tuition + Stipend + Airfare + Health)',
    eligible: '✅ Pakistan & Eligible Countries',
    openingDate: '2027 cycle',
    closingDate: 'Closed; next cycle not confirmed',
    fields: 'All academic disciplines except Clinical Medicine. Engineering, Computer Science, AI, Education, Business, Economics, Public Admin.',
    applyUrl: 'https://applications.usefp.org/programs/fulbright/Reg/index.cfm',
    image: '/images/scholarship-fulbright-usa.jpg',
    featured: true,
    notes: 'GRE General Test required for most applicants. Administered in Pakistan directly by USEFP Islamabad.'
  },
  {
    id: 'erasmus',
    name: 'Erasmus Mundus Joint Masters (EMJM)',
    country: 'Europe (Multiple Countries) 🇪🇺',
    funding: '✅ Fully Funded (€1,400/mo Stipend + Full Tuition + Travel)',
    eligible: '✅ Open to Pakistanis (Category A)',
    openingDate: 'Check official call',
    closingDate: 'Current deadline not verified',
    fields: 'Engineering, Artificial Intelligence, Computer Science, Data Science, Renewable Energy, Public Policy, Education, Business.',
    applyUrl: 'https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en',
    image: '/images/scholarship-erasmus-europe.jpg',
    featured: true,
    notes: 'Study in at least 2 to 3 European countries during a single Master’s program. No GRE required.'
  },
  {
    id: 'daad-epos',
    name: 'DAAD EPOS (Development Postgraduate Courses)',
    country: 'Germany 🇩🇪',
    funding: '✅ Fully Funded (€934/mo Master’s + Tuition + Travel)',
    eligible: '✅ Pakistan & Developing Nations',
    openingDate: 'Check official call',
    closingDate: 'Current deadline not verified',
    fields: 'Economics, Public Policy, Development Studies, Engineering, Environmental Sciences, Public Health, Agriculture, Urban Planning.',
    applyUrl: 'https://www.daad.de/en/study-and-research-in-germany/scholarships/',
    image: '/images/scholarship-daad-germany.jpg',
    featured: true,
    notes: 'Required: Minimum 2 years of professional working experience after Bachelor’s degree.'
  },
  {
    id: 'stipendium-hungaricum',
    name: 'Stipendium Hungaricum (Hungarian Government)',
    country: 'Hungary 🇭🇺',
    funding: '✅ Fully Funded (Tuition + Stipend + Housing + Medical)',
    eligible: '✅ Pakistan (via HEC / Direct Portal)',
    openingDate: '2027–28 host call',
    closingDate: '15 Jan 2027, 2pm CET (host); confirm HEC separately',
    fields: 'Engineering, Computer Science, Medicine, Agriculture, Business, Economics, Natural Sciences, Arts, Social Sciences, Education, Law.',
    applyUrl: 'https://stipendiumhungaricum.hu/news/apply-for-the-2027-2028-stipendium-hungaricum-scholarship-programme/',
    image: '/images/scholarship-hungary-stipendium.jpg',
    featured: true,
    notes: 'HEC conducts HAT test in Pakistan for nominations (approx. 100 Master’s seats for Pakistan).'
  },
  {
    id: 'turkiye-burslari',
    name: 'Türkiye Burslari (Turkiye Scholarships)',
    country: 'Turkiye 🇹🇷',
    funding: '✅ Fully Funded (Tuition + Monthly Stipend + Housing + Airfare)',
    eligible: '✅ Pakistan & Global Applicants',
    openingDate: 'Usual annual window: 10 Jan',
    closingDate: 'Usual window: 20 Feb; 2027 call not confirmed',
    fields: 'Engineering, Health Sciences, Medicine, Islamic Studies, Social Sciences, International Relations, Business, Agriculture, Architecture.',
    applyUrl: 'https://www.turkiyeburslari.gov.tr/calendar',
    image: '/images/scholarship-turkiye-burslari.jpg',
    featured: true,
    notes: 'Includes a 1-year free Turkish Language course even if degree program is taught in English.'
  },
  {
    id: 'mext',
    name: 'MEXT Scholarship (Japanese Government)',
    country: 'Japan 🇯🇵',
    funding: '✅ Fully Funded (Tuition + ¥144,000/mo Stipend + Airfare)',
    eligible: '✅ Pakistani Citizens',
    openingDate: 'Check official call',
    closingDate: 'Current deadline not verified',
    fields: 'Engineering, Computer Science, Robotics, Artificial Intelligence, Natural Sciences, Agriculture, Economics, Business, Education.',
    applyUrl: 'https://www.pk.emb-japan.go.jp/itpr_en/culture_education.html',
    image: '/images/scholarship-mext-japan.jpg',
    notes: 'Two tracks: Embassy Track (recommended via Embassy test & interview in Pakistan) and University Recommendation Track.'
  },
  {
    id: 'gks',
    name: 'Global Korea Scholarship (GKS / KGSP)',
    country: 'South Korea 🇰🇷',
    funding: '✅ Fully Funded (Tuition + Monthly Allowance + Airfare)',
    eligible: '✅ Pakistani Citizens',
    openingDate: 'Check official call',
    closingDate: 'Current deadline not verified',
    fields: 'Engineering, ICT, Artificial Intelligence, Business, Economics, International Studies, Natural Sciences, Biotechnology, Education.',
    applyUrl: 'https://www.studyinkorea.go.kr',
    image: '/images/scholarship-gks-korea.jpg',
    notes: 'Requires 1 year Korean language preparatory course before commencing Master’s or PhD.'
  },
  {
    id: 'csc-china',
    name: 'Chinese Government Scholarship (CSC / HEC LOA)',
    country: 'China 🇨🇳',
    funding: '✅ Fully Funded (Tuition + 3,000 RMB/mo Stipend + Free Dorm)',
    eligible: '✅ Pakistani Students',
    openingDate: '2027–28 HEC Type-A call',
    closingDate: '5 Jan 2027, 4pm PKT (Type-A); Type-B varies',
    fields: 'Engineering, Information Technology, Artificial Intelligence, Medicine, Agriculture, Business, Economics, Natural Sciences.',
    applyUrl: 'https://www.hec.gov.pk/english/HECAnnouncements/Pages/CGS.aspx',
    image: '/images/scholarship-csc-china.jpg',
    notes: 'Apply via HEC Learning Opportunities Abroad (LOA) portal for bilateral seats or direct Type B university track.'
  },
  {
    id: 'swedish-institute',
    name: 'Swedish Institute Scholarship for Global Professionals',
    country: 'Sweden 🇸🇪',
    funding: '✅ Fully Funded (Tuition + SEK 12,000/mo Stipend + Travel Grant)',
    eligible: '✅ Pakistan & Selected Nations',
    openingDate: 'Check official call',
    closingDate: 'Current deadline not verified',
    fields: 'Sustainability, Environmental Sciences, Climate Change, Public Admin, Human Rights, Business, Innovation, Engineering, IT.',
    applyUrl: 'https://si.se/en/apply/scholarships/',
    image: '/images/scholarship-swedish-institute.jpg',
    notes: 'Requires demonstrated leadership experience and at least 3,000 hours of professional work experience.'
  },
  {
    id: 'australia-awards',
    name: 'Australia Awards Scholarships (DFAT)',
    country: 'Australia 🇦🇺',
    funding: '✅ Fully Funded (Tuition + Airfare + Living Allowance + Health)',
    eligible: '✅ Pakistani Citizens',
    openingDate: 'Check official call',
    closingDate: 'Current deadline not verified',
    fields: 'Education, Public Policy, Governance, Gender Studies, Agriculture, Climate Change, Environmental Management, Public Health.',
    applyUrl: 'https://www.australiaawards.gov.au',
    image: '/images/scholarship-australia-awards.jpg',
    notes: 'Direct application through DFAT Australia Awards portal. Requires returning to Pakistan for 2 years.'
  },
  {
    id: 'commonwealth',
    name: 'Commonwealth Master’s Scholarships (UK FCDO)',
    country: 'United Kingdom 🇬🇧',
    funding: '✅ Fully Funded (Tuition + Airfare + Stipend + Thesis Grant)',
    eligible: '✅ Pakistani Citizens & Commonwealth Nations',
    openingDate: 'Check official call',
    closingDate: 'Current deadline not verified',
    fields: 'Education, Public Health, Engineering, Environmental Sciences, Agriculture, Climate Change, Development Studies, Economics.',
    applyUrl: 'https://cscuk.fcdo.gov.uk/scholarships/commonwealth-masters-scholarships/',
    image: '/images/scholarship-commonwealth-uk.jpg',
    notes: 'In Pakistan, HEC conducts HAT testing for official Commonwealth PhD/Master’s nominations.'
  },
  {
    id: 'great-scholarships',
    name: 'GREAT Scholarships (British Council & FCDO)',
    country: 'United Kingdom 🇬🇧',
    funding: '🪙 Substantial Partial (£10,000+ per student towards Master’s tuition)',
    eligible: '✅ Pakistani Citizens',
    openingDate: 'Check official call',
    closingDate: 'Current deadline not verified',
    fields: 'Business & Management, Engineering, Computer Science, Artificial Intelligence, Law, Education, Public Health, Creative Arts.',
    applyUrl: 'https://www.britishcouncil.org/study-work-abroad/in-uk/great-scholarships',
    image: '/images/scholarship-great-uk.jpg',
    notes: 'Offered by participating universities in England, Scotland, Wales, and Northern Ireland.'
  },
  {
    id: 'russian-gov',
    name: 'Russian Government Scholarship (Open Doors Olympiad)',
    country: 'Russia 🇷🇺',
    funding: '✅ Full Tuition Waiver + Monthly Stipend + Placement',
    eligible: '✅ Pakistani Citizens',
    openingDate: 'Check official call',
    closingDate: 'Current deadline not verified',
    fields: 'Engineering, Medicine, Computer Science, Mathematics, Physics, Aerospace, Natural Sciences, Agriculture, Economics, Business.',
    applyUrl: 'https://od.globaluni.ru',
    image: '/images/scholarship-russian-gov.jpg',
    notes: 'Olympiad track allows direct full-tuition admission to top Russian institutions.'
  },
  {
    id: 'az-heydar',
    name: 'HEC Azerbaijan (Heydar Aliyev Scholarship)',
    country: 'Azerbaijan 🇦🇿',
    funding: '✅ Fully Funded (Tuition + Stipend + Visa + Airfare)',
    eligible: '✅ Pakistani Nominations via HEC',
    openingDate: 'Check official call',
    closingDate: 'Current deadline not verified',
    fields: 'Engineering, Energy Studies, Information Technology, Economics, Business Admin, International Relations, Agriculture, Medicine.',
    applyUrl: 'https://scholarships.hec.gov.pk',
    image: '/images/scholarship-azerbaijan-heydar.jpg',
    notes: 'Official nomination route through Higher Education Commission (HEC) Islamabad.'
  }
]

export const hecSpecialSchemes: ScholarshipItem[] = [
  {
    id: 'hec-commonwealth',
    name: 'HEC Commonwealth Master’s Scholarship',
    country: 'United Kingdom 🇬🇧',
    funding: '✅ Fully Funded (UK Government FCDO)',
    eligible: 'Minimum 16 years education, HAT Score >= 60, Pakistani/AJK Nationality',
    openingDate: '2027–28 call',
    closingDate: 'Confirm status and deadline with HEC',
    fields: 'Priority development fields: STEM, Public Health, Agriculture, Engineering, Public Policy.',
    applyUrl: 'https://www.hec.gov.pk/english/HECAnnouncements/Pages/CW-Scholarship.aspx',
    image: '/images/hec-commonwealth-scheme.jpg',
    notes: 'Step 1: Submit on HEC portal & take HAT test. Step 2: Apply on official CSC UK portal.'
  },
  {
    id: 'hec-hungary',
    name: 'HEC Stipendium Hungaricum',
    country: 'Hungary 🇭🇺',
    funding: '✅ Fully Funded (Hungarian Gov + HEC coordination)',
    eligible: 'Pakistani & AJK Nationals with 12/16 years education for Bachelor/Master',
    openingDate: '2027–28 host call',
    closingDate: 'HEC date not confirmed; host deadline 15 Jan 2027',
    fields: 'Engineering, Computer Science, Medicine, Agriculture, Natural Sciences, Economics.',
    applyUrl: 'https://www.hec.gov.pk/english/scholarshipsgrants/Pages/International-Scholarships.aspx',
    image: '/images/hec-hungary-scheme.jpg',
    notes: 'Must apply on BOTH HEC Pakistan online portal and Tempus Public Foundation (Hungary) portal.'
  },
  {
    id: 'hec-csc',
    name: 'HEC Chinese Government Scholarship (CSC / LOA)',
    country: 'China 🇨🇳',
    funding: '✅ Fully Funded (Tuition + Living Stipend)',
    eligible: 'Pakistani/AJK citizens with valid academic degrees & medical clearance',
    openingDate: '2027–28 HEC Type-A call',
    closingDate: '5 Jan 2027, 4pm PKT',
    fields: 'Artificial Intelligence, IT, Engineering, Medicine, Agriculture, Economics, Environmental Science.',
    applyUrl: 'https://www.hec.gov.pk/english/HECAnnouncements/Pages/CGS.aspx',
    image: '/images/hec-china-scheme.jpg',
    notes: 'HEC Learning Opportunities Abroad portal required along with campuschina.org application.'
  },
  {
    id: 'hec-azerbaijan',
    name: 'HEC Azerbaijan (Heydar Aliyev Scholarship)',
    country: 'Azerbaijan 🇦🇿',
    funding: '✅ Fully Funded (Diplomatic Nomination)',
    eligible: 'Top merit holders from Pakistan & AJK',
    openingDate: 'Check official call',
    closingDate: 'Current deadline not verified',
    fields: 'Energy Studies, Engineering, IT, Medicine, Public Administration, Economics.',
    applyUrl: 'https://scholarships.hec.gov.pk',
    image: '/images/hec-azerbaijan-scheme.jpg',
    notes: 'One official diplomatic Master’s / PhD nomination from Pakistan each year.'
  }
]

export const germanEposCourses: GermanEposCourse[] = [
  { id: 1, university: 'University of Bonn', program: 'MSc Agricultural Sciences & Resource Management (ARTS)', field: 'Agriculture', funding: '✅ EPOS Fully Funded', opening: 'See program call', closing: 'Current date not verified', applyUrl: 'https://www.arts.uni-bonn.de', image: '/images/scholarship-daad-germany.jpg' },
  { id: 2, university: 'University of Bonn', program: 'MSc Global Health', field: 'Public Health', funding: '✅ EPOS Fully Funded', opening: 'See program call', closing: 'Current date not verified', applyUrl: 'https://www.uni-bonn.de/en/studies/degree-programs', image: '/images/scholarship-daad-germany.jpg' },
  { id: 3, university: 'University of Freiburg', program: 'MSc Environmental Governance (MEG)', field: 'Environment & Sustainability', funding: '✅ EPOS Fully Funded', opening: 'See program call', closing: 'Current date not verified', applyUrl: 'https://www.meg.uni-freiburg.de', image: '/images/scholarship-daad-germany.jpg' },
  { id: 4, university: 'University of Freiburg', program: 'MSc Global Urban Health', field: 'Public Health', funding: '✅ EPOS Fully Funded', opening: 'See program call', closing: 'Current date not verified', applyUrl: 'https://www.uni-freiburg.de', image: '/images/scholarship-daad-germany.jpg' },
  { id: 5, university: 'TH Köln', program: 'MSc Natural Resources Management and Development (NRM)', field: 'Sustainability', funding: '✅ EPOS Fully Funded', opening: 'See program call', closing: 'Current date not verified', applyUrl: 'https://www.th-koeln.de', image: '/images/scholarship-daad-germany.jpg' },
  { id: 6, university: 'TH Köln', program: 'MSc Integrated Water Resources Management (IWRM)', field: 'Water Resources', funding: '✅ EPOS Fully Funded', opening: 'See program call', closing: 'Current date not verified', applyUrl: 'https://www.th-koeln.de', image: '/images/scholarship-daad-germany.jpg' },
  { id: 7, university: 'TH Köln', program: 'MSc Renewable Energy Management (REM)', field: 'Renewable Energy', funding: '✅ EPOS Fully Funded', opening: 'See program call', closing: 'Current date not verified', applyUrl: 'https://www.th-koeln.de', image: '/images/scholarship-daad-germany.jpg' },
  { id: 8, university: 'TU Darmstadt', program: 'MSc Tropical Hydrogeology and Environmental Engineering', field: 'Environmental Engineering', funding: '✅ EPOS Fully Funded', opening: 'See program call', closing: 'Current date not verified', applyUrl: 'https://www.trophee.tu-darmstadt.de', image: '/images/scholarship-daad-germany.jpg' },
  { id: 9, university: 'University of Bremen', program: 'MSc International Studies in Aquatic Tropical Ecology', field: 'Marine Biology', funding: '✅ EPOS Fully Funded', opening: 'See program call', closing: 'Current date not verified', applyUrl: 'https://www.isatec.uni-bremen.de', image: '/images/scholarship-daad-germany.jpg' },
  { id: 10, university: 'Charité–Berlin / Freie Uni', program: 'MSc International Health', field: 'Public Health', funding: '✅ EPOS Fully Funded', opening: 'See program call', closing: 'Current date not verified', applyUrl: 'https://internationalhealth.charite.de', image: '/images/scholarship-daad-germany.jpg' },
  { id: 11, university: 'Heidelberg University', program: 'MSc International Health', field: 'Public Health', funding: '✅ EPOS Fully Funded', opening: 'See program call', closing: 'Current date not verified', applyUrl: 'https://www.klinikum.uni-heidelberg.de/international-health', image: '/images/scholarship-daad-germany.jpg' },
  { id: 12, university: 'Munich IP Law Center', program: 'LL.M. Intellectual Property & Competition Law', field: 'Law & IP', funding: '✅ EPOS Fully Funded', opening: 'See program call', closing: 'Current date not verified', applyUrl: 'https://www.miplc.de', image: '/images/scholarship-daad-germany.jpg' },
  { id: 13, university: 'University of Stuttgart', program: 'MSc Infrastructure Planning', field: 'Urban Planning', funding: '✅ EPOS Fully Funded', opening: 'See program call', closing: 'Current date not verified', applyUrl: 'https://www.uni-stuttgart.de', image: '/images/scholarship-daad-germany.jpg' },
  { id: 14, university: 'RPTU Kaiserslautern', program: 'MSc Regional Planning', field: 'Planning & Civil', funding: '✅ EPOS Fully Funded', opening: 'See program call', closing: 'Current date not verified', applyUrl: 'https://rptu.de/en', image: '/images/scholarship-daad-germany.jpg' },
  { id: 15, university: 'Ruhr University Bochum', program: 'MA Development Management', field: 'Development Studies', funding: '✅ EPOS Fully Funded', opening: 'See program call', closing: 'Current date not verified', applyUrl: 'https://www.development-research.org', image: '/images/scholarship-daad-germany.jpg' },
  { id: 16, university: 'University of Leipzig', program: 'MBA Small Enterprise Promotion & Training (SEPT)', field: 'Entrepreneurship', funding: '✅ EPOS Fully Funded', opening: 'See program call', closing: 'Current date not verified', applyUrl: 'https://www.sept.uni-leipzig.de', image: '/images/scholarship-daad-germany.jpg' },
  { id: 17, university: 'HTW Berlin', program: 'MBA Building Sustainability', field: 'Sustainable Construction', funding: '✅ EPOS Fully Funded', opening: 'See program call', closing: 'Current date not verified', applyUrl: 'https://www.htw-berlin.de', image: '/images/scholarship-daad-germany.jpg' },
  { id: 18, university: 'Hochschule Bonn-Rhein-Sieg', program: 'MBA CSR & NGO Management', field: 'NGO Management', funding: '✅ EPOS Fully Funded', opening: 'See program call', closing: 'Current date not verified', applyUrl: 'https://www.h-brs.de', image: '/images/scholarship-daad-germany.jpg' },
  { id: 19, university: 'University of Hohenheim', program: 'MSc Agricultural Economics', field: 'Economics & Agri', funding: '✅ DAAD Funded', opening: 'See program call', closing: 'Current date not verified', applyUrl: 'https://www.uni-hohenheim.de', image: '/images/scholarship-daad-germany.jpg' },
  { id: 20, university: 'University of Passau', program: 'MA Development Studies', field: 'International Dev', funding: '✅ DAAD Funded', opening: 'See program call', closing: 'Current date not verified', applyUrl: 'https://www.uni-passau.de/en', image: '/images/scholarship-daad-germany.jpg' }
]

// Provider links and published dates checked 22 December 2026.
export const pakistaniUniversities: PakistaniUniversity[] = [
  { id: 1001, name: 'Sukkur IBA University — OGDCL National Talent Hunt Program', city: 'Sukkur, Sindh', meritAid: 'Competitive selection and foundation performance', needAid: 'Funded opportunity for qualifying students from eligible districts', graduateAid: 'Check university financial aid office', fields: 'Undergraduate pathways listed in NTHP announcement', opening: '2027 intake', closing: '20 Dec 2026 (closed); next intake not confirmed', applyUrl: 'https://nthp.iba-suk.edu.pk/Admission/DatesDeadlines', image: '/images/scholarship-portal-national.jpg' },
  { id: 1002, name: 'LUMS National Outreach Programme (NOP)', city: 'Lahore, Punjab', meritAid: 'Academic eligibility and competitive admission', needAid: 'Financial assistance for selected admitted students', graduateAid: 'Separate graduate aid policies', fields: 'Undergraduate; first-year intermediate applicants for NOP summer coaching', opening: '2027 NOP cycle', closing: '23 Feb 2027 (NOP application)', applyUrl: 'https://nop.lums.edu.pk/', image: '/images/uni-lums-lahore.jpg' },
  { id: 1003, name: 'NUST Need-Based Financial Aid', city: 'Islamabad', meritAid: 'Admission on merit is required', needAid: 'Partial or full support assessed individually', graduateAid: 'Refer to NUST program-specific support', fields: 'Eligible undergraduate degree programs', opening: 'Alongside admission application', closing: 'Check current NUST admission schedule', applyUrl: 'https://nust.edu.pk/admissions/scholarships/need-based-financial-aid/', image: '/images/uni-nust-islamabad.jpg' },
  { id: 1004, name: 'IBA Karachi Financial Assistance', city: 'Karachi, Sindh', meritAid: 'Admission and academic requirements apply', needAid: 'Need-based financial assistance assessed by IBA', graduateAid: 'Check program eligibility', fields: 'Eligible IBA degree programs', opening: 'Check IBA financial assistance notices', closing: 'Current date not confirmed', applyUrl: 'https://iba.edu.pk/financialassistance/index.php', image: '/images/uni-iba-karachi.jpg' },
  { id: 1005, name: 'HEC Need-Based Scholarship', city: 'Participating universities nationwide', meritAid: 'Admission at a participating institution', needAid: 'Award depends on assessed financial need and available places', graduateAid: 'Check participating institution', fields: 'Eligible undergraduate programs at participating institutions', opening: 'Through university financial aid office', closing: 'Institution-specific; check your university', applyUrl: 'https://www.hec.gov.pk/english/scholarshipsgrants/Pages/National%20Scholarships/HEC%20Need%20Based%20Scholarships/HowToApply.aspx', image: '/images/scholarship-portal-national.jpg' },
  { id: 1006, name: 'Sindh Educational Endowment Fund (SEEF)', city: 'Sindh', meritAid: 'Academic and institutional eligibility requirements', needAid: 'Financial assistance subject to scheme rules', graduateAid: 'See official eligible programs', fields: 'Higher education at eligible institutions', opening: '2026 call', closing: '31 Aug 2026 (closed); next call not confirmed', applyUrl: 'https://seef.sindh.gov.pk/news/apply-online-seef-scholarship-program-2026', image: '/images/scholarship-portal-national.jpg' },
]


export const pakistaniMinorityScholarships: MinorityAid[] = [
  { title: 'Federal Ministry of Religious Affairs — Minority Scholarship', target: 'Eligible students from religious minority communities in Pakistan', level: 'Education levels specified in the official call', funding: 'Financial assistance under the published scheme', eligibility: 'Check the latest official eligibility, income and enrollment requirements', fields: 'Eligible recognized education programs', opening: 'Check ministry notices', closing: 'Current date not confirmed', applyUrl: 'https://mora.gov.pk/Detail/OThlMWZhYTctZjdhNi00YTJiLWEwZWQtZTNjM2I2OWM5NTc1', image: '/images/minority-mora-welfare.jpg' },
]

export const internationalWomenScholarships: ScholarshipItem[] = [
  {
    id: 'aauw',
    name: 'AAUW International Fellowship for Women',
    country: 'United States 🇺🇸',
    funding: '✅ Up to $20,000–$50,000 Fellowship Grant',
    eligible: '✅ Women (Non-U.S. Citizens)',
    openingDate: 'Check official call',
    closingDate: 'Current deadline not verified',
    fields: 'STEM Master’s & PhD, Education, Business, Law, Public Policy, Social Sciences, Engineering, Computer Science.',
    applyUrl: 'https://www.aauw.org',
    image: '/images/women-aauw-fellowship.jpg',
    notes: 'Empowering women since 1881. Highly focused on STEM and community leadership.'
  },
  {
    id: 'bc-women-stem',
    name: 'British Council Women in STEM Scholarship',
    country: 'United Kingdom 🇬🇧',
    funding: '✅ Fully Funded (Tuition + Monthly Stipend + Airfare + Visa & Childcare Support)',
    eligible: '✅ Pakistani Women with STEM background',
    openingDate: 'Check official call',
    closingDate: 'Current deadline not verified',
    fields: 'Computer Science, Artificial Intelligence, Data Science, Renewable Energy, Engineering, Mathematics, Physics.',
    applyUrl: 'https://www.britishcouncil.org/study-work-abroad/in-uk/scholarship-women-stem',
    image: '/images/women-stem-uk.jpg',
    notes: 'Specially designed for South Asian women pursuing Master’s in scientific and technical disciplines in the UK.'
  },
  {
    id: 'owsd',
    name: 'OWSD Fellowships (Women in Science for Developing World)',
    country: 'Multiple International Hubs 🌐',
    funding: '✅ Fully Funded Research & Postgraduate Grant',
    eligible: '✅ Women from Pakistan & Developing Nations',
    openingDate: 'Check official call',
    closingDate: 'Current deadline not verified',
    fields: 'Biology, Chemistry, Physics, Mathematics, Computer Science, AI, Environmental Sciences, Agriculture, Biotech.',
    applyUrl: 'https://owsd.net/fellowships',
    image: '/images/women-owsd-fellowship.jpg',
    notes: 'Administered in coordination with UNESCO and TWAS for scientific advancement of developing world women.'
  },
  {
    id: 'amelia-earhart',
    name: 'Amelia Earhart Fellowship (Zonta International)',
    country: 'Worldwide ✈️',
    funding: '✅ $10,000 Fellowship Cash Grant',
    eligible: '✅ Women in Aerospace / Aeronautical Engineering',
    openingDate: 'Check official call',
    closingDate: 'Current deadline not verified',
    fields: 'Aerospace Engineering, Aeronautical Engineering, Space Sciences, Astronomy, Astrophysics, Aviation, Planetary Science.',
    applyUrl: 'https://www.zonta.org/ameliaearhartfellowship',
    image: '/images/women-amelia-earhart.jpg',
    notes: 'Dedicated exclusively to women conducting doctoral or postgraduate aerospace-related research.'
  },
  {
    id: 'peo-peace',
    name: 'PEO International Peace Scholarship',
    country: 'USA & Canada 🇺🇸 🇨🇦',
    funding: '🪙 Substantial Graduate Study Funding (up to $12,500/year)',
    eligible: '✅ International Women pursuing Master’s & PhD',
    openingDate: 'Check official call',
    closingDate: 'Current deadline not verified',
    fields: 'All disciplines: Business, Education, Engineering, Computer Science, Health Sciences, Social Sciences, Humanities.',
    applyUrl: 'https://www.peointernational.org/ips',
    image: '/images/women-peo-peace.jpg',
    notes: 'Requires confirmed admission to an accredited North American university graduate school.'
  }
]
