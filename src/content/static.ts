// Content that rarely changes. It ships with the app; edit this file and publish an update
// to change it. (Once TYP connects the Webflow CMS, these can move to the Worker too.)

export const SITE = 'https://www.tucsonyoungprofessionals.com';

export const LINKS = {
  site: SITE,
  joinIt: 'https://app.joinit.com/o/typ/',
  joinItMembers: 'https://app.joinit.com/o/typ/members',
  becomeSponsor: `${SITE}/contact/become-a-sponsor`,
  committees: `${SITE}/committees`,
  mentorship: `${SITE}/lp/mentorship`,
  contact: `${SITE}/contact/contact-us`,
  newsletter: `${SITE}/contact/newsletter`,
  email: 'contactus@tucsonyoungprofessionals.com',
  instagram: 'https://www.instagram.com/tucsonyoungprofessionals/',
  facebook: 'https://www.facebook.com/TucsonYoungProfessionals/',
  linkedin: 'https://www.linkedin.com/company/tucson-young-professionals',
};

export const OFFICE_ADDRESS = '319 W. Simpson St. #112, Tucson, AZ 85701';

export const SIGNATURE_EVENTS = [
  { name: 'CEO Roundtable', text: 'Monthly. An intimate conversation with one local CEO.' },
  { name: 'TYP Connects', text: 'Monthly mixer to meet members and partners.' },
  { name: 'ENGAGE', text: 'Annual advocacy summit. Date announced on the Events list.' },
];

export const VALUES = ['Collaboration', 'Leadership', 'Inclusivity', 'Progress'];

export const STORY = [
  ['2007', 'Founded with help from the Southern Arizona Leadership Council'],
  ['2007–12', 'A social club for young professionals'],
  ['2013–15', 'Professional development and the CEO Roundtable'],
  ['2016–17', 'Membership model and mentorship launch'],
  ['2018–23', 'Corporate members, committees, a bigger Board; nearly 800 members'],
  ['2024–now', 'Nearly 400 members and a return to a board-led model'],
];

export const BOARD = [
  ['Jean Montano', 'President', 'Republic Services'],
  ['Moises Gomez', 'Vice President', 'MJ8 Partners / Sonoran Eco Solutions / Local First Arizona'],
  ['Caroline Lewis', 'Secretary', 'Pima County Health Department'],
  ['Christopher Pings, CGFM, CTP', 'Treasurer', 'The University of Arizona'],
  ['Jake Blumenthal', 'Member at Large', 'Trivera Wealth Management'],
  ['Andy Torres', 'Board Member', 'US Air Force'],
  ['Brandi Szymanski', 'Board Member', 'Community Investment Corporation'],
  ['Chrissi Engstrom', 'Board Member', 'Sacred Moments Doula'],
  ['Devin Johnson', 'Board Member', 'Tucson JCC'],
  ['Emily Bressler', 'Board Member', 'Hearing First'],
  ['Janet Flores', 'Board Member', 'Briar & Main Travel Boutique'],
  ['Matt Saenz', 'Board Member', 'CareSource'],
  ['Sarah Fries', 'Board Member', 'Southwest Gas'],
  ['Veronica Atondo', 'Board Member', 'Eller College of Management, University of Arizona'],
] as const;

export const COMMITTEES = [
  ['Advocacy', 'Civic education, the annual Advocacy Survey, policy statements and ENGAGE.'],
  ['Ambassadors & Member Experience', 'Make every event and new member feel welcome.'],
  ['TYParents', 'Family-friendly meetups, resources and advocacy for parent members. Launching in 2026.'],
  ['TYP Connects', ''],
  ['Marketing', ''],
  ['Data', ''],
  ['Finance', ''],
] as const;

export const MENTORSHIP = {
  // Applications open on this date (Arizona time). Used for "Remind me when it opens".
  opensOn: '2027-01-11',
  programs: [
    {
      pill: 'Applications open Jan 11, 2027',
      name: 'TYP Mentorship Program',
      text: 'With the Southern Arizona Leadership Council since 2015. Members are matched with local CEOs and leaders.',
      facts: [['When', 'Feb–Apr 2027, 12 weeks'], ['Apply', 'Jan 11–22, 2027'], ['Format', 'Weekly 1:1 check-ins + 2 cohort mixers']],
      remind: true,
    },
    {
      pill: 'In progress · ends Dec 12',
      name: 'Thriving Futures (TYP + C2C)',
      text: 'TYP members mentor young people ages 16–24, with the Cradle to Career Partnership and United Way.',
      facts: [['When', 'Sep 26–Dec 12, 2026'], ['Format', '4 Saturday sessions + 4 one-on-ones']],
      remind: false,
    },
  ],
};

export const SPONSOR_TIERS = [
  ['Corporate Group Member', 'from $550', 'Discounted group memberships for your employees.'],
  ['Sponsor', 'from $1,000', 'Sponsor programs and events. Tiers at $1k, $2.5k, $5k and $10k+.'],
  ["Investor's Circle", 'from $15,000', 'Free memberships for all employees and an advisory board seat.'],
] as const;

// All 18 sponsor logos from the TYP sponsors page (Dec 2026), shown in the Home strip.
export const SPONSORS: { name: string; ratio: number; logo: number }[] = [
  { name: 'Bourn Companies', ratio: 4.0, logo: require('../../assets/sponsors/01-bourn-companies.png') },
  { name: 'CIC', ratio: 2.45, logo: require('../../assets/sponsors/02-cic.png') },
  { name: 'Ellison-Mills Contracting', ratio: 4.478, logo: require('../../assets/sponsors/03-ellison-mills-contracting.png') },
  { name: 'Fox Tucson Theatre', ratio: 1.15, logo: require('../../assets/sponsors/04-fox-tucson-theatre.png') },
  { name: 'Hughes Federal Credit Union', ratio: 1.2, logo: require('../../assets/sponsors/05-hughes-federal-credit-union.png') },
  { name: 'Ideatek', ratio: 3.226, logo: require('../../assets/sponsors/06-ideatek.png') },
  { name: 'The J Tucson', ratio: 0.81, logo: require('../../assets/sponsors/07-the-j-tucson.png') },
  { name: 'Roche', ratio: 1.9, logo: require('../../assets/sponsors/08-roche.png') },
  { name: 'Sonoran Eco Solutions', ratio: 2.49, logo: require('../../assets/sponsors/09-sonoran-eco-solutions.png') },
  { name: 'Southwest Gas', ratio: 1.85, logo: require('../../assets/sponsors/10-southwest-gas.png') },
  { name: 'TEP', ratio: 1.98, logo: require('../../assets/sponsors/11-tep.png') },
  { name: 'UA CALES', ratio: 4.0, logo: require('../../assets/sponsors/12-ua-cales.png') },
  { name: 'Arizona Sands Club', ratio: 1.38, logo: require('../../assets/sponsors/13-arizona-sands-club.png') },
  { name: 'Creatography', ratio: 2.95, logo: require('../../assets/sponsors/14-creatography.png') },
  { name: 'La Suprema Works and Events', ratio: 3.158, logo: require('../../assets/sponsors/15-la-suprema-works-and-events.png') },
  { name: 'Local First Arizona', ratio: 3.797, logo: require('../../assets/sponsors/16-local-first-arizona.png') },
  { name: 'Team Wright Taxes', ratio: 1.0, logo: require('../../assets/sponsors/17-team-wright-taxes.png') },
  { name: 'Tucson Business Networking', ratio: 1.99, logo: require('../../assets/sponsors/18-tucson-business-networking.png') },
];
