type Dict = { [lang: string]: string };

export const translations: Record<string, Dict> = {
  // Navigation
  'nav.home': { en: 'Home', nupe: 'Yeza' },
  'nav.about': { en: 'About', nupe: 'Eyi ba' },
  'nav.news': { en: 'News', nupe: 'Etun' },
  'nav.sectors': { en: 'Sectors', nupe: 'Etso zhun' },
  'nav.directory': { en: 'Directory', nupe: 'Tswawun zhi' },
  'nav.projects': { en: 'Projects', nupe: 'Eyigba zhi' },
  'nav.opportunities': { en: 'Opportunities', nupe: 'Emi faba zhi' },
  'nav.register': { en: 'Register', nupe: 'Dun gbeyin' },
  'nav.admin': { en: 'Admin Dashboard', nupe: 'Ye na ewo zhi' },

  // Home
  'home.hero.title': { en: 'Connecting the People of Agaie. Building Our Future Together.', nupe: 'Dun ye na ebzalaga Agaie — eye nyi, dan gafa nyi.' },
  'home.hero.subtitle': {
    en: 'Connecting the indigenes of Agaie LGA — building skills, sharing opportunities, and growing together.',
    nupe: 'Dun ye na ebzalaga Agaie — eye nyi, emi faba, dan gafa nyi.',
  },
  'home.cta.register': { en: 'Register as Indigene', nupe: 'Dun gbeyin' },
  'home.cta.directory': { en: 'Browse Directory', nupe: 'Ka tswawun zhi' },
  'home.metricIndigenes': { en: 'Registered Indigenes', nupe: 'Ye na dun gbeyin' },
  'home.metricProfessionals': { en: 'Skilled Professionals', nupe: 'Tswawun na nyi eye' },
  'home.metricWards': { en: 'Active Wards', nupe: 'Ward zhi' },
  'home.metricProjects': { en: 'Development Projects', nupe: 'Eyigba zhi' },
  'home.explore': { en: 'Explore Pillar', nupe: 'Ka ye na' },
  'home.stayInformed': { en: 'Stay Informed', nupe: 'Nyin etun' },
  'home.trackProgress': { en: 'Track Progress', nupe: 'Ka edeko' },
  'home.projectTracker': { en: 'Project Tracker', nupe: 'Ka eyigba zhi' },
  'home.joinTitle': { en: 'Join the ALGC Forum Today', nupe: 'Dun be ebzalaga ALGC nya' },
  'home.joinBody': {
    en: 'Register as an indigene and become part of a growing community working together to build a brighter future for Agaie LGA.',
    nupe: 'Dun gbeyin, be ye na dan gafa nya na Agaie.',
  },
  'home.latestNews': { en: 'Latest News', nupe: 'Etun nye' },
  'home.featuredProjects': { en: 'Featured Projects', nupe: 'Eyigba zhi na gan' },
  'home.viewAll': { en: 'View All', nupe: 'Ka nyi guba' },
  'home.sectorsTitle': { en: 'Our Development Pillars', nupe: 'Emi eyigba zhi' },
  'home.sectorsSub': {
    en: 'Focused effort across key areas that matter most to our communities.',
    nupe: 'Etso na yi ye na wun na, na eba ye na zhi.',
  },

  // News
  'news.title': { en: 'News & Updates', nupe: 'Etun dan Eyigba' },
  'news.subtitle': {
    en: 'Stay informed with announcements, events, and stories from across Agaie LGA.',
    nupe: 'Nyin etun na lo eyi na be Agaie.',
  },
  'news.readMore': { en: 'Read More', nupe: 'Ka ci' },
  'news.back': { en: 'Back to News', nupe: 'Lo ye etun' },
  'news.notFound': { en: 'Article not found', nupe: 'Etun ma nyi' },
  'news.notPublished': {
    en: 'This article may have been removed or is not yet published.',
    nupe: 'Etun wu yi ya, ba na pu nya.',
  },
  'news.error': { en: 'Something went wrong', nupe: 'Ye na da ba nyi' },
  'news.tryLater': { en: 'We could not load this article. Please try again later.', nupe: 'A ma nyi etun wu. Tunga nyi.' },

  // Directory
  'dir.title': { en: 'Professional Directory', nupe: 'Tswawun zhi na wo eyi' },
  'dir.subtitle': {
    en: 'Connect with skilled indigenes of Agaie LGA. Search by name, ward, industry, or skill to find the right professional.',
    nupe: 'Ba wo na tswawun zhi na nyi eyi. Ka na ebo, ward, emi, ko eye nyi.',
  },
  'dir.search': { en: 'Search by name or profession...', nupe: 'Ka na ebo ko emi...' },
  'dir.allWards': { en: 'All Wards', nupe: 'Ward zhi guba' },
  'dir.allIndustries': { en: 'All Industries', nupe: 'Emi zhi guba' },
  'dir.allSkills': { en: 'All Skills', nupe: 'Eye nyi zhi guba' },
  'dir.found': { en: 'professionals found', nupe: 'tswawun zhi nyi' },
  'dir.none': { en: 'No professionals found matching your filters.', nupe: 'Tswawun ma nyi na wo.' },
  'dir.profile': { en: 'Public Profile', nupe: 'Eyi ba na pu' },
  'dir.ward': { en: 'Ward of Origin', nupe: 'Ward na bo' },
  'dir.industry': { en: 'Industry', nupe: 'Emi' },
  'dir.skills': { en: 'Skills', nupe: 'Eye nyi' },
  'dir.privacyNote': {
    en: 'Contact details are protected. Phone numbers and emails are only shared with explicit consent from the indigene.',
    nupe: 'Ebo na yi na zhi. Ba pu ye na ka ba wo tswawun.',
  },

  'news.search': { en: 'Search news...', nupe: 'Ka etun...' },
  'news.allCategories': { en: 'All Categories', nupe: 'Ye zhi guba' },
  'news.none': { en: 'No news articles found.', nupe: 'Etun ma nyi.' },

  // Projects
  'proj.title': { en: 'Development Projects', nupe: 'Eyigba zhi na wo ye' },
  'proj.subtitle': {
    en: 'Track the progress of community projects across all wards of Agaie LGA.',
    nupe: 'Ka edeko eyigba zhi na be Agaie.',
  },
  'proj.progress': { en: 'Progress', nupe: 'Edeko' },
  'proj.updates': { en: 'Updates', nupe: 'Etun nye' },
  'proj.status': { en: 'Status', nupe: 'Deko' },
  'proj.location': { en: 'Location', nupe: 'Eba' },
  'proj.proposed': { en: 'Proposed', nupe: 'Ye pu na' },
  'proj.planning': { en: 'Planning', nupe: 'Ye kpe be' },
  'proj.ongoing': { en: 'Ongoing', nupe: 'Ye lo' },
  'proj.completed': { en: 'Completed', nupe: 'Ye gan' },

  'proj.allStatuses': { en: 'All Statuses', nupe: 'Deko guba' },
  'proj.allSectors': { en: 'All Sectors', nupe: 'Etso zhi guba' },
  'proj.none': { en: 'No projects found.', nupe: 'Eyigba ma nyi.' },
  'proj.detail.location': { en: 'Location', nupe: 'Eba' },
  'proj.detail.sector': { en: 'Sector', nupe: 'Etso' },
  'proj.detail.startDate': { en: 'Start Date', nupe: 'Eko lo' },
  'proj.detail.target': { en: 'Target Completion', nupe: 'Eko gan' },
  'proj.detail.updates': { en: 'Project Updates', nupe: 'Etun nye' },
  'proj.detail.noUpdates': { en: 'No updates posted yet.', nupe: 'Etun ma pu.' },
  'proj.detail.notFound': { en: 'Project not found', nupe: 'Eyigba ma nyi' },
  'proj.detail.back': { en: 'Back to Projects', nupe: 'Lo ye eyigba' },

  // Sectors
  'sec.title': { en: 'Development Sectors', nupe: 'Emi eyigba zhi' },
  'sec.subtitle': {
    en: 'Explore our focus areas — agriculture, health, education, and more.',
    nupe: 'Ka emi na dun kpe be — katakpo, edu, katun, dan gafa.',
  },

  // Register
  'reg.title': { en: 'Register as an Indigene', nupe: 'Dun gbeyin na Agaie' },
  'reg.volunteer': { en: 'Voluntary Contributions', nupe: 'Eya zhi na faba' },
  'reg.subtitle': { en: 'Join the ALGC Forum community. It takes less than 5 minutes.', nupe: 'Dun be ebzalaga ALGC. Edoko tsu ya.' },
  'reg.next': { en: 'Continue', nupe: 'Lo gbeyin' },
  'reg.back': { en: 'Back', nupe: 'Lo ye' },
  'reg.submit': { en: 'Submit Registration', nupe: 'Pu ye na dun' },
  'reg.step.identity': { en: 'Identity', nupe: 'Ebo' },
  'reg.step.education': { en: 'Education', nupe: 'Katun' },
  'reg.step.occupation': { en: 'Occupation', nupe: 'Emi wo' },
  'reg.step.skills': { en: 'Skills', nupe: 'Eye nyi' },
  'reg.step.privacy': { en: 'Privacy', nupe: 'Eyizhi' },
  'reg.success.title': { en: 'Registration Successful!', nupe: 'Dun gan!' },
  'reg.success.body': {
    en: 'Welcome to the ALGC Forum! Your registration has been received. Our team will verify your details and you will appear in the directory soon.',
    nupe: 'Alo be ebzalaga ALGC! Dun na pu yi. A nyi ka eye na, dan wo tswawun zhi.',
  },
  'reg.fullName': { en: 'Full Name', nupe: 'Ebo na' },
  'reg.phone': { en: 'Phone Number', nupe: 'Ebo ye' },
  'reg.email': { en: 'Email (optional)', nupe: 'Ye tsu (bo)' },
  'reg.ward': { en: 'Ward of Origin in Agaie LGA', nupe: 'Ward na bo Agaie' },
  'reg.selectWard': { en: 'Select your ward', nupe: 'Ka na ward na' },
  'reg.qualification': { en: 'Highest Qualification', nupe: 'Katun na gan' },
  'reg.fieldOfStudy': { en: 'Broad Field of Study', nupe: 'Emi katun' },
  'reg.discipline': { en: 'Specific Discipline', nupe: 'Katun na' },
  'reg.employment': { en: 'Employment Status', nupe: 'Emi wo deko' },
  'reg.company': { en: 'Company / Institution', nupe: 'Emi na lo' },
  'reg.profTitle': { en: 'Professional Title', nupe: 'Ebo emi' },

  'sec.notFound': { en: 'Sector not found', nupe: 'Etso ma nyi' },
  'sec.all': { en: 'All Sectors', nupe: 'Etso zhi guba' },
  'sec.projectsIn': { en: 'Projects in this Sector', nupe: 'Eyigba na be na' },
  'sec.none': { en: 'No projects in this sector yet.', nupe: 'Eyigba ma nyi na.' },

  // Opportunities
  'opp.title': { en: 'Opportunities', nupe: 'Emi faba zhi' },
  'opp.subtitle': {
    en: 'Scholarships, jobs, training, and grants for indigenes of Agaie LGA.',
    nupe: 'Katun, lo, emi, dan gafa na tswawun Agaie.',
  },

  'opp.dontMiss': { en: "Don't Miss Out", nupe: 'Dun yi nya nya' },
  'opp.registerNote': {
    en: 'Register as an indigene to get notified about new opportunities and programs tailored to your skills and interests.',
    nupe: 'Dun gbeyin, nyin emi faba na lo.',
  },

  // About
  'about.hero': { en: 'Building a stronger Agaie through unity and collective action', nupe: 'Dun nyi Agaie na yi, dan gafa nya.' },
  'about.body': {
    en: 'The Agaie Local Government Consultative Forum is a community-driven platform that connects indigenes, maps local talent, and drives sustainable development across all 11 wards of Agaie LGA.',
    nupe: 'Ebzalaga ALGC ga ye na na nyi tswawun, dan wo eye zhi, dan gafa nya na ward zhi guba (11) na be Agaie.',
  },
  'about.mission': { en: 'Our Mission', nupe: 'Emi na' },
  'about.vision': { en: 'Our Vision', nupe: 'Gbuko na' },
  'about.values': { en: 'Our Core Values', nupe: 'Eye zhi na gan' },
  'about.statWards': { en: 'Wards Covered', nupe: 'Ward zhi' },
  'about.ctaTitle': { en: 'Ready to Make a Difference?', nupe: 'Dun faba nya?' },
  'about.ctaBody': {
    en: 'Join the ALGC Forum today and help us build a stronger, more connected Agaie.',
    nupe: 'Dun be ALGC nya, dan gafa nya na Agaie.',
  },
  'about.title': { en: 'About the Forum', nupe: 'Eyi ba ebzalaga' },
  'about.subtitle': {
    en: 'Learn about our mission, vision, and the people behind the ALGC Forum.',
    nupe: 'Ka eyi na, gbu na, dan tswawun na be ALGC.',
  },

  // Map
  'map.tagline': { en: 'Where We Are', nupe: 'Eba na yi' },
  'map.title': { en: 'The 11 Wards of Agaie LGA', nupe: 'Ward zhi guba (11) na Agaie' },
  'map.subtitle': {
    en: 'Explore the wards of Agaie on an interactive map. Click a pin to see the ward name.',
    nupe: 'Ka ward zhi Agaie. Tswa pin na ka ebo na.',
  },
  'map.approxNote': {
    en: 'Ward positions are approximate; boundaries shown are indicative only.',
    nupe: 'Eba zhi na pu ya ba; dan na pu nya.',
  },

  // Footer
  'footer.tagline': {
    en: 'Empowering the indigenes of Agaie LGA through connection, opportunity, and development.',
    nupe: 'Eyi tswawun Agaie, dan dan na yi.',
  },
  'footer.quickLinks': { en: 'Quick Links', nupe: 'Ye na yi nya' },
  'footer.contact': { en: 'Contact', nupe: 'Ba wo mi' },
  'footer.rights': { en: 'All rights reserved.', nupe: 'Ye guba yi na zhi.' },

  // Common
  'common.loading': { en: 'Loading...', nupe: 'A yi nya...' },
  'common.language': { en: 'Language', nupe: 'Eka' },
  'common.english': { en: 'English', nupe: 'English' },
  'common.nupe': { en: 'Nupe', nupe: 'Nupe' },
};
