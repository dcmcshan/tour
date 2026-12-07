import { locations } from './locations.js';

// Location indexes match the projected map coordinates in locations.js.
const events = [
  [7, 'hoggetowne', 'Hoggetowne Medieval Faire', 'Gainesville, FL', 'Jan 16–17 & 22–24', 'https://www.hoggetownemedfaire.com/', 'The organizer confirms the Raceway venue. Spirits sampling and take-home sales are unverified.'],
  [12, 'two-rivers', 'Two Rivers Renaissance Faire', 'Yuma, AZ', 'Feb 5–7', 'https://www.tworiversfaire.com/', 'The faire advertises beer and wine. Its guest policy prohibits taking alcohol outside the grounds.', 'https://www.tworiversfaire.com/about'],
  [3, 'arizona', 'Arizona Renaissance Festival', 'Gold Canyon, AZ', 'Feb 6–Apr 4', 'https://arizona.renfestinfo.com/home/', 'Cocktail service is established. An absinthe tasting and bottle sales would each require an approved arrangement.', 'https://arizona-renfestinfo.squarespace.com/food-beverage', true],
  [15, 'sherwood', 'Sherwood Forest Faire', 'McDade, TX', 'Mar 6–Apr 25', 'https://www.sherwoodforestfaire.com/', 'The published menu lists beer, wine, mead, and cider. Distilled-spirit sampling and bottle sales are unverified.', 'https://www.sherwoodforestfaire.com/food-beverage'],
  [2, 'edgewood', 'New Mexico Renaissance & Celtic Festival', 'Edgewood, NM', 'Mar 27–28 & Apr 3–4', 'https://www.nmrenfest.net/', 'The vendor roster includes a distillery. Service and retail privileges for Colorado-made absinthe are unverified.', 'https://www.nmrenfest.net/merchants-clans'],
  [14, 'scarborough', 'Scarborough Renaissance Festival', 'Waxahachie, TX', 'Apr 10–May 31', 'https://www.srfestival.com/ticket-information/', 'The Rose & Crown Inn has a full-service bar. The faire prohibits guests from taking alcohol out.', 'https://www.srfestival.com/know-before-you-go/'],
  [10, 'irwindale', 'Original Renaissance Pleasure Faire', 'Irwindale, CA', 'Apr 10–May 23', 'https://renfair.com/socal/', 'The menu includes packaged cocktails. Absinthe tasting and take-home bottle sales are unverified.', 'https://renfair.com/socal/the-faire/food/', true],
  [1, 'larkspur', 'Colorado Renaissance Festival', 'Larkspur, CO', 'Jun 12–Aug 1 · tentative', 'https://coloradorenaissance.com/', 'The festival serves cocktails and prohibits outside alcohol. Both absinthe sampling and bottle sales require confirmation.', 'https://coloradorenaissance.com/information/'],
  [13, 'medieval-mayhem', 'Medieval Mayhem Renaissance Faire', 'Show Low, AZ', 'Jul 9–11', 'https://www.azmayhem.com/', 'The organizer lists drink vendors. Spirits service and take-home sales are unverified.'],
  [6, 'bristol', 'Bristol Renaissance Faire', 'Kenosha, WI', 'Jul 10–Sep 6', 'https://renfair.com/bristol/the-faire/food/', 'The faire operates a beverage program. Absinthe sampling and take-home sales are unverified.', 'https://renfair.com/bristol/theme-weekends/'],
  [8, 'comic-con', 'San Diego Comic-Con', 'San Diego, CA', 'Jul 22–25 · Preview Jul 21', 'https://www.comic-con.org/cc/plan-your-visit/', 'Convention Center Food & Beverage handles in-venue alcohol sampling. Take-home absinthe sales are unverified.', 'https://www.visitsandiego.com/exhibitors/regulations', true],
  [9, 'dragon-con', 'Dragon Con', 'Atlanta, GA', 'Sep 2–6', 'https://www.dragoncon.org/', 'Exhibit-hall sampling and bottle sales are unverified. A licensed host-hotel bar is a possible tasting venue.', 'https://www.dragoncon.org/participate/vendors/'],
  [16, 'ohio', 'Ohio Renaissance Festival', 'Waynesville, OH', 'Sep 4–Oct 31', 'https://renfestival.com/', 'The Tipsy Cauldron hosts a ticketed spirits tasting. Absinthe placement and take-home sales are unverified.', 'https://renfestival.com/the-event/special-events/'],
  [4, 'texas', 'Texas Renaissance Festival', 'Todd Mission, TX', 'Oct 9–Nov 28', 'https://www.texrenfest.com/', 'The faire has hosted a guided agave tasting. Its spirit-shop listings do not establish take-home bottle privileges.', 'https://www.texrenfest.com/p/things-to-do/for-lords--ladies-21', true],
  [0, 'southern-colorado', 'Southern Colorado Renaissance Faire', 'Florence, CO', 'Dates TBD', 'https://www.findglocal.com/US/Pueblo/500239449840569/Turco-Spirit-Events', 'The county previously approved a spirits-capable premises license at Pathfinder Park. Confirm the 2027 operator and event privileges.', 'https://fremontcountyco.gov/sites/default/files/6.1_1-14-25_BOCC_Final_Minutes__1_.pdf'],
  [5, 'santa-fe', 'Santa Fe Renaissance Faire', 'Santa Fe, NM', 'Dates TBD', 'https://golondrinas.org/annual-events/festivals/santa-fe-renaissance-faire/', 'Approved vendors serve alcohol. The published bottle policy covers wine. Absinthe sampling and retail are unverified.'],
  [11, 'northern-california', 'Northern California Renaissance Faire', 'Hollister, CA', 'Dates TBD', 'https://norcalrenfaire.com/', 'The beverage program lists mixed drinks. Absinthe sampling and bottle sales are unverified.', 'https://norcalrenfaire.com/marketplace/food-drinks/'],
];

const pins = document.querySelector('#pins');
const schedule = document.querySelector('#events');

function append(parent, tag, value, className) {
  const element = document.createElement(tag);
  if (value) element.textContent = value;
  if (className) element.className = className;
  parent.append(element);
  return element;
}

for (const [location, id, name, place, date, url, note, policy, anchor] of events) {
  const [x, y] = locations[location];
  const pin = append(pins, 'a', '', anchor ? 'pin anchor' : 'pin');
  pin.href = '#' + id;
  pin.style.left = x / 720 * 100 + '%';
  pin.style.top = y / 440 * 100 + '%';
  pin.setAttribute('aria-label', name + ', ' + place);
  pin.title = name;

  const row = append(schedule, 'li', '', 'event');
  row.id = id;
  const timing = append(row, 'div');
  append(timing, 'span', date, 'date');
  append(timing, 'span', place, 'place');
  const detail = append(row, 'div');
  append(append(detail, 'h3'), 'a', name).href = url;
  append(detail, 'p', note, 'note');
  if (policy) append(detail, 'a', 'Beverage policy or program', 'policy').href = policy;
}
