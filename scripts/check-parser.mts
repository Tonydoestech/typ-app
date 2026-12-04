// Quick self-check for the website parser: `npm run test:parser`
// Uses small HTML samples shaped like the TYP Webflow pages. If the real site changes and the app
// stops picking up events, save the live page HTML and add it here to see what breaks.
import assert from 'node:assert/strict';
import { parseArticlePage, parseEventPage, parseEventsPage, parseNewsPage, splitVenue, to24h } from '../src/content/parse.ts';

const BASE = 'https://www.tucsonyoungprofessionals.com';
const now = new Date(Date.UTC(2026, 11, 4, 12));

const eventsHtml = `
<html><body><h1>Events</h1>
<div class="w-dyn-list"><div role="list" class="w-dyn-items">
 <div role="listitem" class="event-item w-dyn-item">
  <div class="date-box"><div class="dow">Wed</div><div class="day">09</div><div class="mon">Dec</div></div>
  <div class="ev-content"><h3>TYP Connects | Holiday Happy Hour at Unicorn Zebra</h3>
   <div class="tag">In Person</div>
   <div class="loc">Unicorn Zebra 82 South Stone Avenue, Tucson, AZ 85701</div>
   <div class="time">5:30 pm</div>
   <a href="/event/typ-connects-holiday-happy-hour-at-unicorn-zebra" class="btn">View details</a></div>
 </div>
 <div role="listitem" class="event-item w-dyn-item">
  <div class="date-box"><div>Tue</div><div>12</div><div>Jan</div></div>
  <div><h3>CEO Roundtable | Curt Stinson - Engle &amp; Volkers Tucson</h3><div>In Person</div>
   <div>Nook (Downtown)</div><div>5:30 pm</div>
   <a href="/event/ceo-roundtable-curt-stinson---engle-volkers-tucson">View details</a></div>
 </div>
 <div role="listitem" class="w-dyn-item">
  <div><div>Thu</div><div>17</div><div>Dec</div></div>
  <div><h3>December What&#39;s Next? | TYP Virtual Membership Info Session</h3><div>Webinar</div>
   <div>Microsoft Teams</div><div>12:00 pm</div>
   <a href="/event/december-whats-next-typ-virtual-membership-info-session">View details</a></div>
 </div>
</div></div>
<h2>Past Events</h2>
<div class="w-dyn-list"><div class="w-dyn-items">
 <div class="w-dyn-item"><a href="/event/typ-connects-rooted-in-local-connect-grow-thrive" class="card-link">
  <div>Wed</div><div>28</div><div>Oct</div>
  <h3>TYP Connects | Rooted in Local: Connect. Grow. Thrive.</h3><div>In Person</div>
  <div>MSA Annex • 267 South Avenida del Convento, Tucson, AZ 85701</div><div>5:00 pm</div></a>
 </div>
</div></div>
</body></html>`;

const events = parseEventsPage(eventsHtml, now);
assert.equal(events.length, 4, 'four events');
assert.deepEqual(events[0], {
  slug: 'typ-connects-holiday-happy-hour-at-unicorn-zebra',
  title: 'TYP Connects | Holiday Happy Hour at Unicorn Zebra',
  date: '2026-12-09', time: '17:30', endTime: undefined, type: 'In Person',
  venue: 'Unicorn Zebra', address: '82 South Stone Avenue, Tucson, AZ 85701',
});
assert.equal(events[1].date, '2027-01-12', 'January event rolls into next year');
assert.equal(events[1].title, 'CEO Roundtable | Curt Stinson - Engle & Volkers Tucson');
assert.equal(events[2].type, 'Webinar');
assert.equal(events[2].title, "December What's Next? | TYP Virtual Membership Info Session");
assert.equal(events[3].date, '2026-10-28', 'past event stays in the past');
assert.equal(events[3].venue, 'MSA Annex');

const newsHtml = `
<div class="w-dyn-items">
 <div class="w-dyn-item"><a href="/article/tucson-young-professionals-returns-to-board-led-model-to-advance-mission-and-future-impact" class="news-card">
  <img src="https://cdn.prod.website-files.com/x/66df_placeholder-image.svg" alt="">
  <img src="https://cdn.prod.website-files.com/66d95757d2c50fbcf26e89e9/69c4_photo.avif" alt="">
  <div class="cat">Press Release</div><div class="date">Mar 25, 2026</div>
  <h3>Tucson Young Professionals Returns to Board-Led Model to Advance Mission and Future Impact</h3>
  <p>TYP is transitioning to a working Board model to strengthen long-term sustainability… Read more</p></a></div>
 <div class="w-dyn-item"><a href="/article/typ-advocacy-committee-vote-yes-on-prop-138" class="news-card">
  <div>Advocacy</div><div>Oct 22, 2024</div><h3>TYP Advocacy Committee | Vote YES on Prop 138</h3>
  <p>The Advocacy Committee endorses Prop 138 for the November ballot.</p><div>Read more</div></a></div>
</div>`;
const news = parseNewsPage(newsHtml, BASE);
assert.equal(news.length, 2);
assert.equal(news[0].category, 'Press Release');
assert.equal(news[0].date, '2026-03-25');
assert.equal(news[0].image, 'https://cdn.prod.website-files.com/66d95757d2c50fbcf26e89e9/69c4_photo.avif');
assert.equal(news[0].excerpt, 'TYP is transitioning to a working Board model to strengthen long-term sustainability');
assert.equal(news[1].category, 'Advocacy');

const eventPage = `<html><head><meta property="og:image" content="https://cdn.prod.website-files.com/66d9/abc_Unicorn%20Zebra.png"></head>
<body><h1>TYP Connects | Holiday Happy Hour at Unicorn Zebra</h1>
<div class="w-richtext"><p>Join us for our holiday happy hour!</p><ul><li>Wednesday, December 9, 2026</li><li>5:30 PM – 7:30 PM</li></ul></div>
<a href="https://typconnectsdec26.eventbrite.com" class="button">Save my spot</a>
<h2>See more events</h2><p>Dec 17, 2026</p></body></html>`;
const ed = parseEventPage(eventPage, BASE);
assert.equal(ed.registerUrl, 'https://typconnectsdec26.eventbrite.com');
assert.equal(ed.image, 'https://cdn.prod.website-files.com/66d9/abc_Unicorn%20Zebra.png');
assert.deepEqual(ed.paragraphs, ['Join us for our holiday happy hour!', '• Wednesday, December 9, 2026', '• 5:30 PM – 7:30 PM']);

const article = parseArticlePage(`<h1>Title</h1><p>March 25, 2026</p><div class="w-richtext"><p>FOR IMMEDIATE RELEASE</p><p>Body &amp; more.</p></div><h3>More from the newsroom</h3><p>x</p>`, BASE);
assert.deepEqual(article.paragraphs, ['March 25, 2026', 'FOR IMMEDIATE RELEASE', 'Body & more.']);

assert.equal(to24h('12:00 pm'), '12:00');
assert.equal(to24h('12:15 am'), '00:15');
assert.deepEqual(splitVenue('Microsoft Teams'), { venue: 'Microsoft Teams' });

console.log('Parser checks passed:', events.length, 'events,', news.length, 'news items.');
