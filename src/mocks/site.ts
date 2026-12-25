// CONTENT: client-supplied copy (from the NDRS brief). Contact details come from src/lib/contact.ts.
import { CONTACT, ADDRESS_ONE_LINE, MAP_URL } from '@/lib/contact';
import { withBase } from '@/lib/base';

export const SITE = {
  name: 'Nnaya Divine Reach Services',
  shortName: 'NDRS',
  tagline: 'Supporting Growth, Inspiring Change',
  url: 'https://nnayadivinereachservices.com',
  serviceArea: 'Brampton, Ontario, and surrounding communities',
};

/* ---------- Navigation ---------- */
export const mainNav = [
  { label: 'About Us', href: '/about' },
  { label: 'Our Programs', href: '/programs' },
  { label: 'Igbo Roots', href: '/igbo-roots' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Get Support', href: '/get-support' },
  { label: 'Contact', href: '/contact' },
];

export const involvedNav = [
  { label: 'Volunteer', href: '/volunteer', text: 'Lend your time and talents to community programming.' },
  { label: 'Partner With Us', href: '/partner', text: 'Schools, businesses, funders and community groups.' },
  { label: 'Donate', href: '/donate', text: 'Food, funds and supplies for families in Brampton.' },
];

export const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Our Programs', href: '/programs' },
  { label: 'Igbo Roots & Generations', href: '/igbo-roots' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Get Support', href: '/get-support' },
  { label: 'Volunteer', href: '/volunteer' },
  { label: 'Partner With Us', href: '/partner' },
  { label: 'Donate', href: '/donate' },
  { label: 'Contact', href: '/contact' },
];

/* ---------- Contact block ---------- */
export const contactDetails: { icon: string; label: string; value: string; href?: string }[] = [
  { icon: 'ri-map-pin-line', label: 'Office', value: ADDRESS_ONE_LINE, href: MAP_URL },
  { icon: 'ri-phone-line', label: 'Telephone', value: CONTACT.phones[0].label, href: CONTACT.phones[0].href },
  { icon: 'ri-mail-line', label: 'Email', value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { icon: 'ri-community-line', label: 'Service area', value: 'Brampton, Ontario, and surrounding communities' },
];

/* ---------- Photos ----------
   NDRS's own photos (food drive Nov 2026, hamper packing Nov 2026, December 2026) blended with
   licence-free Pexels stock; stock is listed in PLACEHOLDERS.md only, never labelled on the page. */
export const PH = {
  film: { src: 'https://images.pexels.com/photos/6190863/pexels-photo-6190863.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1920&h=1080', alt: 'A family in African print clothing celebrating their heritage together at home' },
  generations: { src: 'https://images.pexels.com/photos/6190862/pexels-photo-6190862.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=2400&h=1350', alt: 'A father and daughter in African print clothing smiling together at home' },
  heritage: { src: 'https://images.pexels.com/photos/6190864/pexels-photo-6190864.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=2400&h=1350', alt: 'A father and daughter in African print clothing drumming together at home' },
  walking: { src: 'https://images.pexels.com/photos/8914051/pexels-photo-8914051.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=2400&h=1350', alt: 'A multigenerational family walking together down a sunlit road' },
  field: { src: 'https://images.pexels.com/photos/32224247/pexels-photo-32224247.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1600&h=1000', alt: 'A quiet golden field at sunset under a wide sky' },
  about: { src: 'https://images.pexels.com/photos/4262183/pexels-photo-4262183.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1600&h=1000', alt: 'A family sharing a joyful meal together around the table at home' },
  programs: { src: 'https://images.pexels.com/photos/27254257/pexels-photo-27254257.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1600&h=1000', alt: 'A father helps his son with schoolwork at the kitchen table' },
  igbo: { src: 'https://images.pexels.com/photos/6190865/pexels-photo-6190865.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1600&h=1000', alt: 'A family in vibrant traditional clothing dancing and playing drums at home' },
  igboA: { src: 'https://images.pexels.com/photos/6189934/pexels-photo-6189934.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=800', alt: 'A family in African print clothing sharing music at home' },
  igboB: { src: 'https://images.pexels.com/photos/6189928/pexels-photo-6189928.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=800&h=800', alt: 'Parents and children in traditional dress celebrating together' },
  igboC: { src: 'https://images.pexels.com/photos/6193567/pexels-photo-6193567.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=800&h=800', alt: 'A couple in traditional African attire smiling at home' },
  support: { src: 'https://images.pexels.com/photos/7579112/pexels-photo-7579112.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1600&h=1000', alt: 'A counsellor listening closely during a supportive conversation' },
  partner: { src: 'https://images.pexels.com/photos/7414271/pexels-photo-7414271.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1600&h=1000', alt: 'Two people shaking hands to begin a partnership' },
  foodDrive: { src: 'https://res.cloudinary.com/hxhakwbe/image/upload/f_auto,q_auto,c_fill,g_auto,w_2400,h_1350/v1794348731/WhatsApp_Image_2026-11-08_at_19.01.58_2_omap8j.jpg', alt: 'Crates of fresh produce collected for the NDRS food drive' },
  donate: { src: 'https://res.cloudinary.com/hxhakwbe/image/upload/f_auto,q_auto,c_fill,g_auto,w_1600,h_1000/v1794348730/WhatsApp_Image_2026-11-08_at_19.01.58_1_nagkc4.jpg', alt: 'Crates of fresh produce ready for the NDRS food drive' },
  volunteer: { src: 'https://res.cloudinary.com/jvzdt4ob/image/upload/f_auto,q_auto,c_fill,g_auto,w_1600,h_1000/v1795002676/WhatsApp_Image_2026-11-17_at_22.09.39.jpg', alt: 'NDRS volunteers filling hamper crates with juice, cereal and fresh produce' },
  office: { src: withBase('/media/ndrs/2026-12-office-01.webp'), alt: 'Three people smiling together at the NDRS office' },
  officeWide: { src: withBase('/media/ndrs/2026-12-office-03.webp'), alt: 'Sharing a laugh around the office table' },
  hamperLift: { src: withBase('/media/ndrs/2026-12-hampers-01.webp'), alt: 'A volunteer lifts a crate of frozen chicken for the food hampers' },
  hamperPack: { src: withBase('/media/ndrs/2026-12-hampers-02.webp'), alt: 'A volunteer packs boxes of food into hamper crates in the warehouse' },
  hamperCans: { src: withBase('/media/ndrs/2026-12-hampers-05.webp'), alt: 'Hamper crates filled with canned food, pasta and snacks' },
  officeTwo: { src: withBase('/media/ndrs/2026-12-office-02.webp'), alt: 'Two women and a man standing together by the office table' },
};

/** A mix of NDRS's own photos for the home page and About page. */
export const communityPhotos = [PH.hamperPack, PH.office, PH.hamperLift, PH.officeWide, PH.donate, PH.hamperCans, PH.officeTwo, PH.volunteer, PH.foodDrive];

/* ---------- Programs ---------- */
// CONTENT: titles are client-supplied. Full descriptions, eligibility, fees and schedules
// are still to be provided by the client — no details have been invented.
export const programs = [
  {
    slug: 'mental-health-family-wellness',
    title: 'Mental Health and Family Wellness',
    audiences: ['Youth', 'Families'],
    blurb: 'Community wellness programming for youth and families — supportive, non-clinical, and grounded in connection.',
    icon: 'ri-mental-health-line',
  },
  {
    slug: 'food-drive-hot-lunch',
    title: 'Food Drive and Hot Lunch',
    audiences: ['Families', 'Seniors'],
    blurb: 'Food assistance and hot lunch programming that relieves hardship and brings neighbours to the same table.',
    icon: 'ri-restaurant-2-line',
  },
  {
    slug: 'recreation-community-connection',
    title: 'Recreation and Community Connection',
    audiences: ['Youth', 'Seniors', 'Families'],
    blurb: 'Recreation and social connection that reduce isolation and build friendships across generations.',
    icon: 'ri-group-line',
  },
  {
    slug: 'youth-summer-camp',
    title: 'Youth Summer Camp',
    audiences: ['Youth'],
    blurb: 'Summer programming for children and youth, combining recreation, learning and cultural activities.',
    icon: 'ri-sun-line',
  },
  {
    slug: 'empowerment-leadership',
    title: 'Empowerment and Leadership Development',
    audiences: ['Youth', 'Families'],
    blurb: 'Leadership development that builds confidence, voice and community participation.',
    icon: 'ri-plant-line',
  },
  {
    slug: 'skills-training-digital-literacy',
    title: 'Skills Training and Digital Literacy',
    audiences: ['Job Seekers'],
    blurb: 'Practical skills training and digital literacy that support everyday confidence and employability.',
    icon: 'ri-computer-line',
  },
  {
    slug: 'job-search-employment',
    title: 'Job Search and Employment Connections',
    audiences: ['Job Seekers'],
    blurb: 'Job search support and employment connections, from applications and interviews to local opportunities.',
    icon: 'ri-briefcase-4-line',
  },
  {
    slug: 'first-aid-cpr',
    title: 'First Aid and CPR Training',
    audiences: ['Job Seekers', 'Youth'],
    blurb: 'First aid and CPR training for community members and volunteers.',
    icon: 'ri-heart-pulse-line',
  },
  {
    slug: 'senior-breeze',
    title: 'Senior Breeze: Active Aging and Belonging',
    audiences: ['Seniors'],
    blurb: 'Engagement for older adults built around belonging, activity and intergenerational relationships.',
    icon: 'ri-leaf-line',
  },
  {
    slug: 'transitional-support',
    title: 'Transitional Support and Life Navigation',
    audiences: ['Families', 'Newcomers'],
    blurb: 'Support for people navigating difficult transitions, with information, encouragement and referrals.',
    icon: 'ri-compass-3-line',
  },
  {
    slug: 'newcomer-settlement',
    title: 'Newcomer Settlement and Immigration Information',
    audiences: ['Newcomers'],
    blurb: 'General, referral-based settlement and immigration information. This is not legal advice.',
    icon: 'ri-earth-line',
  },
];

export const programFilters = ['All', 'Youth', 'Seniors', 'Families', 'Newcomers', 'Job Seekers'];

export const igboFeature = {
  slug: 'igbo-roots',
  title: 'Igbo Roots & Generations',
  audiences: ['Youth', 'Seniors', 'Families', 'Newcomers'],
  blurb: 'Our signature intergenerational cultural heritage initiative — proposed, and open to the wider community.',
  icon: 'ri-quill-pen-line',
};

/* ---------- About ---------- */
export const values = [
  { title: 'Dignity and Respect', text: 'Every person is met with respect for who they are and what they carry.' },
  { title: 'Compassion and Care', text: 'We respond to need with warmth, patience and practical help.' },
  { title: 'Inclusion and Accessibility', text: 'Programs are designed so people of every age and background can take part.' },
  { title: 'Empowerment and Opportunity', text: 'Support is paired with learning, skills and pathways toward independence.' },
  { title: 'Cultural Belonging', text: 'Heritage, language and identity are treated as strengths to celebrate.' },
  { title: 'Collaboration and Accountability', text: 'We work with partners and remain accountable to the community we serve.' },
  { title: 'Intergenerational Connection', text: 'Elders and young people learn from one another, by design.' },
];

export const whoWeServe = [
  'Children and youth',
  'Seniors and older adults',
  'Families and caregivers',
  'Newcomers and immigrants',
  'Job seekers',
  'Individuals experiencing food insecurity, social isolation, or life transitions',
  'Community members seeking learning, connection, and support',
];

/* ---------- Partnership ---------- */
export const partnershipOptions = [
  { icon: 'ri-hand-heart-line', title: 'Program sponsorship', text: 'Support a specific program area, from community meals to youth activities.' },
  { icon: 'ri-shopping-basket-line', title: 'Food and in-kind donations', text: 'Contribute food, supplies or services that directly support programming.' },
  { icon: 'ri-building-4-line', title: 'Employer engagement', text: 'Open doors to employment connections and workplace learning.' },
  { icon: 'ri-presentation-line', title: 'Training delivery', text: 'Share expertise through skills, digital literacy or first aid training.' },
  { icon: 'ri-calendar-event-line', title: 'Event collaboration', text: 'Co-host cultural, recreational or community celebrations.' },
  { icon: 'ri-links-line', title: 'Referrals', text: 'Connect the people you serve with programs that may help.' },
  { icon: 'ri-team-line', title: 'Volunteer teams', text: 'Bring a team to support food drives, events and outreach.' },
];

export const volunteerAreas = [
  'Food drives',
  'Hot lunches',
  'Recreation',
  'Summer activities',
  'Senior engagement',
  'Cultural events',
  'Mentoring',
  'Administration',
  'Outreach',
];

/* ---------- Impact ---------- */
export const impactMetrics = [
  'People served',
  'Meals distributed',
  'Youth engaged',
  'Seniors participating',
  'Training completions',
  'Employment referrals',
  'Volunteer hours',
  'Community partnerships',
];

/* ---------- FAQ ----------
   Answered only from facts NDRS already publishes. "Are programs free?" is left out until NDRS confirms (PLACEHOLDERS.md). */
export const faqs = [
  { q: 'Who can participate?', a: 'Children and youth, seniors, families and caregivers, newcomers, job seekers, and anyone experiencing food insecurity, isolation or a life transition. Program-specific eligibility and capacity may vary, so ask us about the program you are interested in.' },
  { q: 'How do I register or ask about a program?', a: 'Use the Get Support form, call (647) 657-8716 or email nnayadivinereachservices@gmail.com, and our team will explain current programs, availability and next steps.' },
  { q: 'Can I volunteer?', a: 'Yes. Volunteers support food drives, hot lunches, recreation, summer activities, senior engagement, cultural events, mentoring, administration and outreach. Apply through the Volunteer page.' },
  { q: 'Do you offer immigration legal advice?', a: 'No. Our newcomer support offers general, referral-based settlement and immigration information. It is not legal advice; we can help connect you with qualified services.' },
  { q: 'How can organizations partner with NDRS?', a: 'Schools, businesses, employers, faith groups, cultural associations and funders can sponsor programs, donate food or supplies, deliver training, co-host events or make referrals. Start on the Partner With Us page.' },
];

/* ---------- Igbo Roots & Generations ---------- */
export const igboComponents = [
  {
    n: '01',
    title: 'Akụkọ Ifo — Stories of Our Ancestors',
    text: 'Elders share folktales, proverbs, family histories, moral lessons, and community wisdom. Youth may document stories with informed consent.',
  },
  {
    n: '02',
    title: 'Asụsụ Igbo — Our Language, Our Identity',
    text: 'Beginner-friendly Igbo language sessions covering greetings, everyday expressions, songs, proverbs, and conversational practice.',
  },
  {
    n: '03',
    title: 'Egwu na Omenala — Music, Dance and Cultural Arts',
    text: 'Traditional dance, music, drumming, arts, crafts, and cultural attire activities that encourage creativity and cultural pride.',
  },
  {
    n: '04',
    title: 'Nri Igbo — Traditional Food and Culinary Heritage',
    text: 'Intergenerational cooking and food-history workshops that preserve family recipes and explore the cultural meaning of traditional dishes.',
  },
  {
    n: '05',
    title: 'Generational Mentorship and Leadership',
    text: 'Elders mentor youth in identity, responsibility, leadership, and community values; youth help older adults build digital confidence.',
  },
  {
    n: '06',
    title: 'Igbo Heritage and Generations Festival',
    text: 'A proposed annual celebration with cultural performances, storytelling, food exhibitions, youth showcases, and recognition of elders.',
  },
  {
    n: '07',
    title: 'Living Heritage Digital Archive',
    text: 'A consent-based collection of oral histories, proverbs, songs, and memories, with appropriate privacy and intellectual-property safeguards.',
  },
  {
    n: '08',
    title: 'Grandparents and Grandchildren Cultural Saturdays',
    text: 'Proposed monthly gatherings for shared games, language practice, storytelling, cooking, and relationship building.',
  },
  {
    n: '09',
    title: 'Igbo–Canadian Identity Dialogue',
    text: 'Guided conversations about belonging, cultural identity, and growing up within Canadian society.',
  },
];

export const igboSchedule = [
  'Weekly language and cultural classes',
  'Monthly storytelling and arts/food workshops',
  'Twice-monthly mentorship',
  'Summer cultural activities',
  'An annual heritage festival',
];

/* ---------- Forms ----------
   Every form is emailed to NDRS through Web3Forms (key in src/lib/contact.ts); the subject tells them which form it was. */
export const formEndpoints = {
  support: 'web3forms', volunteer: 'web3forms', partnership: 'web3forms', donation: 'web3forms', igbo: 'web3forms', contact: 'web3forms',
};
