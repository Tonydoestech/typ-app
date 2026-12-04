// Starter content, copied by hand from the public website on 2026-12-04.
// It is only shown on the very first launch with no internet. Every other time the app shows
// the last content it downloaded, then refreshes from the website in the background.
import type { Content } from './types';

export const SEED: Content = {
  fetchedAt: 0,
  events: [
    { slug: 'typ-connects-holiday-happy-hour-at-unicorn-zebra', title: 'TYP Connects | Holiday Happy Hour at Unicorn Zebra', date: '2026-12-09', time: '17:30', endTime: '19:30', type: 'In Person', venue: 'Unicorn Zebra', address: '82 South Stone Avenue, Tucson, AZ 85701' },
    { slug: 'december-whats-next-typ-virtual-membership-info-session', title: "December What's Next? | TYP Virtual Membership Info Session", date: '2026-12-17', time: '12:00', type: 'Webinar', venue: 'Microsoft Teams' },
    { slug: 'ceo-roundtable-curt-stinson---engle-volkers-tucson', title: 'CEO Roundtable | Curt Stinson, Engel & Völkers Tucson', date: '2027-01-12', time: '17:30', type: 'In Person', venue: 'Nook (Downtown)' },
    { slug: 'ceo-roundtable-natalie-fernandez---ceo-of-trivera-wealth-management', title: 'CEO Roundtable | Natalie Fernandez, CEO of Trivera Wealth Management', date: '2027-02-09', time: '17:30', type: 'In Person', venue: 'Nook (Downtown)' },
    { slug: 'november-whats-next-typ-virtual-membership-info-session', title: "November What's Next? | TYP Virtual Membership Info Session", date: '2026-11-19', time: '12:00', type: 'Webinar', venue: 'Microsoft Teams' },
    { slug: 'typ-connects-the-power-of-tradition-building-culture-connection-and-community', title: 'TYP Connects | The Power of Tradition: Building Culture, Connection, and Community', date: '2026-11-16', time: '17:00', type: 'In Person', venue: 'MotoSonora Brewing Co.', address: '1015 South Park Avenue, Tucson, AZ 85719' },
    { slug: 'ceo-roundtable-alison-flynn-gaffney-ceo-of-banner---university-medicine-tucson', title: 'CEO Roundtable | Alison Flynn Gaffney, CEO of Banner - University Medicine Tucson', date: '2026-11-10', time: '17:30', type: 'In Person', venue: 'Nook (Downtown)' },
    { slug: 'typ-connects-rooted-in-local-connect-grow-thrive', title: 'TYP Connects | Rooted in Local: Connect. Grow. Thrive.', date: '2026-10-28', time: '17:00', type: 'In Person', venue: 'MSA Annex', address: '267 South Avenida del Convento, Tucson, AZ 85701' },
  ],
  news: [
    { slug: 'tucson-young-professionals-returns-to-board-led-model-to-advance-mission-and-future-impact', title: 'Tucson Young Professionals Returns to Board-Led Model to Advance Mission and Future Impact', date: '2026-03-25', category: 'Press Release', excerpt: 'TYP is transitioning to a working Board model to strengthen long-term sustainability.', image: require('../../assets/news/tucson-young-professionals-returns-to-board-led-model-to-adv.jpg') },
    { slug: 'for-immediate-release-fy26-board-leadership-announcement', title: 'FY26 Board Leadership Announcement', date: '2025-08-04', category: 'Press Release', excerpt: 'TYP welcomes six new Board Members and its 2025-2026 Executive Committee.', image: require('../../assets/news/for-immediate-release-fy26-board-leadership-announcement.jpg') },
    { slug: 'tucson-young-professionals-partnership-oneaz-credit-union', title: 'TYP Announces Partnership with OneAZ Credit Union', date: '2025-02-06', category: 'Press Release', excerpt: 'OneAZ Credit Union joins TYP as an Investor-level sponsor.', image: require('../../assets/news/tucson-young-professionals-partnership-oneaz-credit-union.jpg') },
    { slug: 'typ-advocacy-committee-2024-general-election-position-statement', title: 'TYP Advocacy Committee | 2024 General Election Position Statement', date: '2024-10-22', category: 'Advocacy', excerpt: 'The Advocacy Committee urges members to vote on state and local issues.' },
    { slug: 'typ-advocacy-committee-vote-yes-on-prop-138', title: 'TYP Advocacy Committee | Vote YES on Prop 138', date: '2024-10-22', category: 'Advocacy', excerpt: 'The Advocacy Committee endorses Prop 138.' },
    { slug: 'for-immediate-release-typ-announces-leadership-and-organizational-changes-for-fy25', title: 'TYP Announces Leadership and Organizational Changes for FY25', date: '2024-07-05', category: 'Press Release', excerpt: 'Leadership and organizational updates for fiscal year 2025.' },
  ],
};
