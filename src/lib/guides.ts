// Guide index — shared by the homepage, the guides listing and the footer.
// Photos: Unsplash (free licence), a matching three-part series by one photographer.

export type GuideChip = "sun" | "sky" | "coral";

export type GuideMeta = {
  href: string;
  title: string;
  blurb: string;
  chip: string;
  chipColor: GuideChip;
  img: string;
  // "contain" for images with text baked into the graphic (e.g. an infographic)
  // that must never be cropped by the usual 16:7 / 4:3 object-cover crop.
  // Defaults to "cover" when omitted.
  imgFit?: "cover" | "contain";
  updated: string;
  // A single-paragraph direct answer (~110-160 chars), meant to be read on its
  // own -- shown as a callout right under the H1 on the guide page, and reused
  // as the page's meta description. Matches the "answer first" pattern from
  // the Sept 2026 AI-search strategy note (see project doc, round 18).
  quickAnswer: string;
};

export const GUIDES: GuideMeta[] = [
  {
    href: "/guides/ekster-travelpack-vacuum-kit-pro-review",
    title: "Ekster TravelPack Vacuum Kit Pro review",
    blurb: "A Red Dot Award-winning compression kit — what its 70%-more-space claim actually means for a carry-on.",
    chip: "Gear review",
    chipColor: "coral",
    img: "/images/guides/ekster-travelpack-vacuum-kit-pro-hero.jpg",
    updated: "September 2026",
    quickAnswer:
      "The Ekster TravelPack Vacuum Kit Pro is a USB-C-pump compression system that claims up to 70% more packing space — a Red Dot and iF Design Award winner. Here is what that claim actually means in practice.",
  },
  {
    href: "/guides/best-carry-on-luggage",
    title: "Best carry-on luggage",
    blurb: "Size, weight, shell, wheels — the four decisions that matter, in order.",
    chip: "Carry-on",
    chipColor: "sun",
    img: "/images/guides/best-carry-on-luggage.jpg",
    updated: "September 2026",
    quickAnswer:
      "A criteria-based guide to picking carry-on luggage — size, weight, material, and wheels — plus a free tool to check your bag against airline limits.",
  },
  {
    href: "/guides/best-checked-luggage",
    title: "Best checked luggage",
    blurb: "Durability, expansion and how airline weight limits really work.",
    chip: "Checked",
    chipColor: "sky",
    img: "/images/guides/best-checked-luggage.jpg",
    updated: "September 2026",
    quickAnswer:
      "A practical guide to choosing checked luggage — weight limits, durability, expandability, and how to avoid overweight-bag fees.",
  },
  {
    href: "/guides/samsonite-vs-delsey",
    title: "Samsonite vs Delsey",
    blurb: "Two giants compared on materials, warranty and real-world wear.",
    chip: "Brand duel",
    chipColor: "coral",
    img: "/images/guides/samsonite-vs-delsey.jpg",
    updated: "September 2026",
    quickAnswer:
      "A sourced comparison of Samsonite and Delsey on materials, warranty terms, and which specific lines to consider.",
  },
  {
    href: "/guides/ryanair-baggage-rules",
    title: "Ryanair baggage rules, explained",
    blurb: "Free personal item, paid Priority bag, and where the 10 kg limit gets enforced.",
    chip: "Airline guide",
    chipColor: "sky",
    img: "/images/guides/ryanair-baggage-rules.jpg",
    updated: "September 2026",
    quickAnswer:
      "What's actually free on Ryanair, what the paid Priority cabin bag gets you, and where the 10 kg weight limit gets enforced.",
  },
  {
    href: "/guides/southwest-baggage-policy",
    title: "Southwest's baggage policy has changed",
    blurb: "The two-free-bags era is over for most flyers — here's who still gets them free.",
    chip: "Airline guide",
    chipColor: "coral",
    img: "/images/guides/southwest-baggage-policy.jpg",
    updated: "September 2026",
    quickAnswer:
      "Southwest ended free checked bags for most passengers. Here's exactly who still gets them free, and what carry-on and checked limits actually are.",
  },
  {
    href: "/guides/best-lightweight-carry-on-luggage",
    title: "Best lightweight carry-on luggage",
    blurb: "The lightest bags we could verify, ranked by actual empty weight — not marketing copy.",
    chip: "Buying guide",
    chipColor: "sun",
    img: "/images/guides/best-lightweight-carry-on-luggage.jpg",
    updated: "September 2026",
    quickAnswer:
      "Lightweight carry-on suitcases ranked by verified empty weight, not marketing copy — and why it matters on weight-limited airlines.",
  },
  {
    href: "/guides/avoid-checked-baggage-fees",
    title: "How to avoid checked baggage fees",
    blurb: "Credit cards, elite status and packing choices, ranked by how much they actually save.",
    chip: "Money-saving",
    chipColor: "sky",
    img: "/images/guides/avoid-checked-baggage-fees.jpg",
    updated: "September 2026",
    quickAnswer:
      "Credit cards, elite status, fare class, and packing choices that actually avoid checked baggage fees — ranked by how much they save.",
  },
  {
    href: "/guides/lufthansa-baggage-rules",
    title: "Lufthansa baggage rules, by fare class",
    blurb: "The cabin bag is fixed at 8 kg — the checked bag depends entirely on your fare.",
    chip: "Airline guide",
    chipColor: "coral",
    img: "/images/guides/lufthansa-baggage-rules.jpg",
    updated: "September 2026",
    quickAnswer:
      "Lufthansa's cabin bag limit is fixed, but the checked bag depends entirely on your fare class — here's what each one actually includes.",
  },
  {
    href: "/guides/emirates-baggage-rules",
    title: "Emirates baggage rules, explained",
    blurb: "Piece-based or weight-based checked baggage — it depends entirely on your route.",
    chip: "Airline guide",
    chipColor: "sky",
    img: "/images/guides/emirates-baggage-rules.jpg",
    updated: "September 2026",
    quickAnswer:
      "Emirates Economy allows one 7 kg cabin bag (55 x 38 x 22 cm). Checked baggage is 20-35 kg depending on fare on most routes, or one or two 23 kg bags on flights to the Americas and from Africa.",
  },
  {
    href: "/guides/carry-on-vs-personal-item",
    title: "Carry-on vs personal item, what's the difference",
    blurb: "The free personal-item size is not standard — the largest holds about 80% more than the smallest.",
    chip: "Explainer",
    chipColor: "sun",
    img: "/images/guides/carry-on-vs-personal-item.jpg",
    updated: "September 2026",
    quickAnswer:
      "A personal item is not one standard size. Checked on the airlines' own sites, the free under-seat bag ranges from 40 x 30 x 15 cm to 45 x 36 x 20 cm — about 80% more volume.",
  },
  {
    href: "/guides/eu-cabin-bag-rules-2027",
    title: "EU cabin bag rules from 2027",
    blurb: "What Regulation (EU) 2026/2202 actually makes free from 23 October 2027, and what stays up to the airlines.",
    chip: "Explainer",
    chipColor: "sky",
    img: "/images/guides/eu-cabin-bag-rules-2027.svg",
    updated: "December 2026",
    quickAnswer:
      "From 23 October 2027 a 40 x 30 x 15 cm personal item is free on flights from the EU, and fares must show a cabin bag by default. Airlines still set the cabin-bag size.",
  },
  {
    href: "/guides/personal-item-size-by-airline",
    title: "Personal item size by airline",
    blurb: "Free under-seat bag limits for 17 European airlines, from 40 x 30 x 15 cm to easyJet's 45 x 36 x 20 cm.",
    chip: "Explainer",
    chipColor: "sun",
    img: "/images/guides/personal-item-size-by-airline.jpg",
    updated: "September 2026",
    quickAnswer:
      "There is no standard personal item size. The free under-seat bag ranges from 40 x 30 x 15 cm (Lufthansa, SAS, KLM, Air France) to 45 x 36 x 20 cm on easyJet. A 40 x 30 x 15 cm bag fits all 17 airlines we checked.",
  },
  {
    href: "/guides/best-luggage-for-business-travel",
    title: "Best luggage for business travel",
    blurb: "Laptop access, garment protection and a weight budget that survives Lufthansa or Emirates.",
    chip: "Buying guide",
    chipColor: "coral",
    img: "/images/guides/best-luggage-for-business-travel.jpg",
    updated: "September 2026",
    quickAnswer:
      "Business-trip luggage has different priorities than a normal carry-on — laptop access, garment protection, and weight budget on strict international carriers.",
  },
  {
    href: "/guides/british-airways-baggage-allowance",
    title: "British Airways baggage allowance, by fare",
    blurb: "Checked bags scale from zero to three depending on cabin and fare — here's the full breakdown.",
    chip: "Airline guide",
    chipColor: "sky",
    img: "/images/guides/british-airways-baggage-allowance.jpg",
    updated: "September 2026",
    quickAnswer:
      "British Airways' checked allowance scales from 1 to 3 bags depending on cabin and fare — here's exactly what each one includes.",
  },
  {
    href: "/guides/what-not-to-pack-in-carry-on",
    title: "What not to pack in your carry-on",
    blurb: "Liquids, sharp objects, sporting goods, and the one item that must go in the cabin, not checked.",
    chip: "Explainer",
    chipColor: "coral",
    img: "/images/guides/what-not-to-pack-in-carry-on.jpg",
    updated: "September 2026",
    quickAnswer:
      "The TSA and airport-security rules that actually get bags pulled aside -- liquids, sharp objects, batteries, and surprising everyday items that get confiscated.",
  },
  {
    href: "/guides/best-luggage-for-family-travel",
    title: "Best luggage for family travel",
    blurb: "Hard-shell durability, wheel quality, and why a 3-piece set beats one bag per traveler.",
    chip: "Buying guide",
    chipColor: "sun",
    img: "/images/guides/best-luggage-for-family-travel.jpg",
    updated: "September 2026",
    quickAnswer:
      "What to look for in luggage for family trips — durability, wheels, weight, and how many bags to actually bring — based on what holds up on real family travel.",
  },
  {
    href: "/guides/wizz-air-baggage-rules",
    title: "Wizz Air baggage rules, explained",
    blurb: "One free personal item, a paid Priority cabin bag, and four checked-bag weight tiers.",
    chip: "Airline guide",
    chipColor: "sky",
    img: "/images/guides/wizz-air-baggage-rules.jpg",
    updated: "September 2026",
    quickAnswer:
      "Wizz Air's free personal item, the paid Priority cabin bag, and checked bag tiers and prices -- plus how the WIZZ Go and WIZZ Plus bundles change things.",
  },
  {
    href: "/guides/qantas-baggage-allowance",
    title: "Qantas baggage allowance, explained",
    blurb: "Weight-based on some routes, piece-based on others -- here's which applies to you.",
    chip: "Airline guide",
    chipColor: "coral",
    img: "/images/guides/qantas-baggage-allowance.jpg",
    updated: "September 2026",
    quickAnswer:
      "Qantas switches between a weight-based and a piece-based checked baggage system depending on your route -- which one applies, and what it means for you.",
  },
  {
    href: "/guides/turkish-airlines-baggage-allowance",
    title: "Turkish Airlines baggage allowance",
    blurb: "Your checked allowance depends on the KG or PC concept -- and it's printed on your ticket.",
    chip: "Airline guide",
    chipColor: "sun",
    img: "/images/guides/turkish-airlines-baggage-allowance.jpg",
    updated: "September 2026",
    quickAnswer:
      "Turkish Airlines' checked baggage runs on either a weight or a piece system depending on your route -- how to find out which applies, plus cabin limits.",
  },
  {
    href: "/guides/icelandair-baggage-allowance",
    title: "Icelandair baggage allowance",
    blurb: "The cheapest fare includes zero checked bags -- and stopover fees apply per leg, not per trip.",
    chip: "Airline guide",
    chipColor: "sky",
    img: "/images/guides/icelandair-baggage-allowance.jpg",
    updated: "September 2026",
    quickAnswer:
      "Icelandair's cheapest fare includes no checked bag, and stopover itineraries get charged extra fees per leg, not per journey -- what each fare includes.",
  },
  {
    href: "/guides/delta-baggage-allowance",
    title: "Delta baggage allowance and fees",
    blurb: "No cabin-bag weight limit, but checked fees swing hard between Basic Economy and Main Cabin.",
    chip: "Airline guide",
    chipColor: "coral",
    img: "/images/guides/delta-baggage-allowance.jpg",
    updated: "September 2026",
    quickAnswer:
      "Delta doesn't weigh cabin bags, but checked-bag fees depend heavily on fare class and route -- here's what Basic Economy actually costs versus standard fares.",
  },
  {
    href: "/guides/united-airlines-baggage-allowance",
    title: "United Airlines baggage allowance",
    blurb: "Fare class sets the checked-bag fee -- but elite status and some credit cards can waive it.",
    chip: "Airline guide",
    chipColor: "sun",
    img: "/images/guides/united-airlines-baggage-allowance.jpg",
    updated: "September 2026",
    quickAnswer:
      "United's checked bag fee depends on fare class first, but MileagePlus elite status and some credit cards can waive it entirely -- how it all fits together.",
  },
  {
    href: "/guides/air-canada-baggage-allowance",
    title: "Air Canada baggage allowance",
    blurb: "The cheapest fare shrinks your carry-on too, not just checked bags, on Canada-U.S. routes.",
    chip: "Airline guide",
    chipColor: "sky",
    img: "/images/guides/air-canada-baggage-allowance.jpg",
    updated: "September 2026",
    quickAnswer:
      "Air Canada's carry-on shrinks to a personal item only on its cheapest fare, and checked bag fees change again in April 2026 -- here's the breakdown.",
  },
  {
    href: "/guides/singapore-airlines-baggage-allowance",
    title: "Singapore Airlines baggage allowance",
    blurb: "Even the cheapest fare includes a checked bag -- rare among full-service carriers today.",
    chip: "Airline guide",
    chipColor: "coral",
    img: "/images/guides/singapore-airlines-baggage-allowance.jpg",
    updated: "September 2026",
    quickAnswer:
      "Singapore Airlines runs a weight-concept system on most routes and a piece-concept to the US and Canada -- and KrisFlyer status stacks extra on either.",
  },
  {
    href: "/guides/easyjet-baggage-allowance",
    title: "easyJet baggage allowance",
    blurb: "The free bag is smaller than you think, and a gate mistake costs a flat GBP 50.",
    chip: "Airline guide",
    chipColor: "sun",
    img: "/images/guides/easyjet-baggage-allowance.jpg",
    updated: "September 2026",
    quickAnswer:
      "easyJet's free bag is smaller than it looks, and one that doesn't fit at the gate costs a flat GBP 50 -- the difference between the free and paid tiers.",
  },
  {
    href: "/guides/american-airlines-baggage-allowance",
    title: "American Airlines baggage allowance",
    blurb: "Basic Economy still includes a full carry-on -- the one thing several rivals don't offer.",
    chip: "Airline guide",
    chipColor: "sky",
    img: "/images/guides/american-airlines-baggage-allowance.jpg",
    updated: "September 2026",
    quickAnswer:
      "American includes a full carry-on on every fare, including Basic Economy -- unlike several US rivals. Here's the checked bag fees and how status changes them.",
  },
  {
    href: "/guides/jetblue-baggage-allowance",
    title: "JetBlue baggage allowance",
    blurb: "The same Blue Basic fare charges for a first bag at home and gives one away free to Europe.",
    chip: "Airline guide",
    chipColor: "coral",
    img: "/images/guides/jetblue-baggage-allowance.jpg",
    updated: "September 2026",
    quickAnswer:
      "JetBlue's cheapest fare charges for a first checked bag domestically -- but the same fare gets one free on transatlantic routes. The full breakdown.",
  },
  {
    href: "/guides/alaska-airlines-baggage-allowance",
    title: "Alaska Airlines baggage allowance",
    blurb: "Same price online or at the airport, plus a 20-minute bag guarantee most US carriers don't match.",
    chip: "Airline guide",
    chipColor: "sun",
    img: "/images/guides/alaska-airlines-baggage-allowance.jpg",
    updated: "September 2026",
    quickAnswer:
      "Alaska charges the same checked bag fee online or at the airport since April 2026, and backs baggage delivery with a 20-minute guarantee.",
  },
  {
    href: "/guides/air-france-baggage-allowance",
    title: "Air France baggage allowance",
    blurb: "Economy Light means zero checked bags -- but status bonuses carry over from sister airline KLM.",
    chip: "Airline guide",
    chipColor: "sky",
    img: "/images/guides/air-france-baggage-allowance.jpg",
    updated: "September 2026",
    quickAnswer:
      "Air France's Economy Light includes cabin baggage on long-haul routes but zero checked bags at any price on the cheapest fare -- the full breakdown.",
  },
  {
    href: "/guides/sas-baggage-allowance",
    title: "SAS baggage allowance",
    blurb: "Economy Light means something different depending on where you're flying -- and a 2026 update now gives Silver members a free bag.",
    chip: "Airline guide",
    chipColor: "coral",
    img: "/images/guides/sas-baggage-allowance.jpg",
    updated: "September 2026",
    quickAnswer:
      "SAS's cheapest fare gets you a full carry-on to the US or Asia, but only a personal item within Europe -- the same fare name means different things by region.",
  },
  {
    href: "/guides/swiss-baggage-allowance",
    title: "Swiss baggage allowance",
    blurb: "Light means hand-luggage-only everywhere Swiss flies, and the 32kg weight cap has no pay-your-way-out option.",
    chip: "Airline guide",
    chipColor: "sun",
    img: "/images/guides/swiss-baggage-allowance.jpg",
    updated: "September 2026",
    quickAnswer:
      "Unlike some competitors, Swiss International Air Lines' Economy Light excludes checked baggage on every route, no regional exceptions. The full breakdown.",
  },
  {
    href: "/guides/finnair-baggage-allowance",
    title: "Finnair baggage allowance",
    blurb: "How many bags you get depends more on the route than the fare -- Asia flights can beat Europe by two full bags.",
    chip: "Airline guide",
    chipColor: "sky",
    img: "/images/guides/finnair-baggage-allowance.jpg",
    updated: "September 2026",
    quickAnswer:
      "Finnair's checked baggage allowance swings dramatically by region -- Asia routes can include far more free bags than flights within Europe on a comparable fare.",
  },
  {
    href: "/guides/klm-baggage-allowance",
    title: "KLM baggage allowance",
    blurb: "Despite the name, Economy Basic doesn't even include a full-size carry-on -- just an under-seat bag.",
    chip: "Airline guide",
    chipColor: "coral",
    img: "/images/guides/klm-baggage-allowance.jpg",
    updated: "September 2026",
    quickAnswer:
      "KLM's Economy Basic sounds like a standard fare but includes only an under-seat bag -- no cabin bag, no checked bag. The naming trap and full breakdown.",
  },
  {
    href: "/guides/qatar-airways-baggage-allowance",
    title: "Qatar Airways baggage allowance",
    blurb: "The one airline in our checker that a standard 55x35x20 carry-on doesn't clear.",
    chip: "Airline guide",
    chipColor: "sun",
    img: "/images/guides/qatar-airways-baggage-allowance.jpg",
    updated: "September 2026",
    quickAnswer:
      "Qatar Airways allows one 7 kg cabin bag up to 50 x 37 x 25 cm in Economy -- shorter than most airlines. Checked baggage is 20-35 kg in Economy depending on fare, or one or two 23 kg bags on flights to Africa and the Americas.",
  },
  {
    href: "/guides/etihad-airways-baggage-allowance",
    title: "Etihad Airways baggage allowance",
    blurb: "Basic Economy includes zero checked bags -- and even elite status doesn't rescue it.",
    chip: "Airline guide",
    chipColor: "sky",
    img: "/images/guides/etihad-airways-baggage-allowance.jpg",
    updated: "September 2026",
    quickAnswer:
      "Etihad's Basic Economy fare includes zero checked bags -- and Etihad Guest status, which rescues other fares, explicitly doesn't apply to it.",
  },
  {
    href: "/guides/cathay-pacific-baggage-allowance",
    title: "Cathay Pacific baggage allowance",
    blurb: "One of the few airlines where your cabin bag's weight limit rises with your cabin class.",
    chip: "Airline guide",
    chipColor: "coral",
    img: "/images/guides/cathay-pacific-baggage-allowance.jpg",
    updated: "September 2026",
    quickAnswer:
      "Cathay Pacific is one of the few airlines where cabin bag weight rises with cabin class -- 7kg Economy, 10kg Business, 15kg First -- plus a personal item.",
  },
  {
    href: "/guides/norwegian-baggage-allowance",
    title: "Norwegian baggage allowance",
    blurb: "The cheapest fare is personal-item-only -- even on Norwegian's longer routes.",
    chip: "Airline guide",
    chipColor: "sun",
    img: "/images/guides/norwegian-baggage-allowance.jpg",
    updated: "September 2026",
    quickAnswer:
      "Norwegian's cheapest LowFare ticket includes only a small personal item -- no overhead cabin bag -- a budget restriction that also applies on longer routes.",
  },
  {
    href: "/guides/aer-lingus-baggage-allowance",
    title: "Aer Lingus baggage allowance",
    blurb: "The personal item is always free -- the 10kg cabin bag depends entirely on your fare.",
    chip: "Airline guide",
    chipColor: "sky",
    img: "/images/guides/aer-lingus-baggage-allowance.jpg",
    updated: "September 2026",
    quickAnswer:
      "Aer Lingus's personal item is always free, but the 10kg cabin bag only comes included on some fares -- on transatlantic Saver tickets, it's a paid add-on.",
  },
  {
    href: "/guides/japan-airlines-baggage-allowance",
    title: "Japan Airlines baggage allowance",
    blurb: "A generous international allowance that resets to a smaller one on a connecting domestic leg.",
    chip: "Airline guide",
    chipColor: "coral",
    img: "/images/guides/japan-airlines-baggage-allowance.jpg",
    updated: "September 2026",
    quickAnswer:
      "JAL gives international Economy passengers two free 23kg bags -- one of the more generous allowances anywhere -- but a connecting domestic leg resets to less.",
  },
  {
    href: "/guides/ana-baggage-allowance",
    title: "ANA baggage allowance",
    blurb: "10 kg of cabin baggage in total, and up to two 23 kg checked bags, now on domestic Japan flights too.",
    chip: "Airline guide",
    chipColor: "sun",
    img: "/images/guides/ana-baggage-allowance.jpg",
    updated: "December 2026",
    quickAnswer:
      "ANA allows 10 kg of cabin baggage in total (55 x 40 x 25 cm). Economy includes up to 2 checked bags of 23 kg, now on domestic Japan flights too, depending on fare.",
  },
  {
    href: "/guides/jet2-baggage-allowance",
    title: "Jet2 baggage allowance",
    blurb: "No personal-item-only fare like Ryanair or easyJet -- every ticket includes a 10kg cabin bag.",
    chip: "Airline guide",
    chipColor: "sky",
    img: "/images/guides/jet2-baggage-allowance.jpg",
    updated: "September 2026",
    quickAnswer:
      "Jet2, the UK package-holiday carrier, doesn't sell a personal-item-only fare -- every ticket includes a 10kg cabin bag, and unbooked hold bags cost more.",
  },
  {
    href: "/guides/westjet-baggage-allowance",
    title: "WestJet baggage allowance",
    blurb: "UltraBasic strips out the full carry-on itself, not just the checked bag, on North American routes.",
    chip: "Airline guide",
    chipColor: "coral",
    img: "/images/guides/westjet-baggage-allowance.jpg",
    updated: "September 2026",
    quickAnswer:
      "WestJet's UltraBasic fare strips the carry-on bag on North American routes, not just checked baggage -- its credit card waives the first bag for up to 8 guests.",
  },
  {
    href: "/guides/tap-air-portugal-baggage-allowance",
    title: "TAP Air Portugal baggage allowance",
    blurb: "Even basic Star Alliance Gold status rescues the otherwise bagless Discount fare.",
    chip: "Airline guide",
    chipColor: "sun",
    img: "/images/guides/tap-air-portugal-baggage-allowance.jpg",
    updated: "September 2026",
    quickAnswer:
      "TAP's cheapest Discount fare includes zero checked bags -- but Star Alliance Gold, Miles&Go Gold, Navigator status, or the TAP Platinum Visa add one back.",
  },
  {
    href: "/guides/iberia-baggage-allowance",
    title: "Iberia baggage allowance",
    blurb: "Economy Basic is the one fare tier that skips a complimentary checked bag entirely.",
    chip: "Airline guide",
    chipColor: "sky",
    img: "/images/guides/iberia-baggage-allowance.jpg",
    updated: "September 2026",
    quickAnswer:
      "Iberia's Economy Basic fare includes no checked bag -- add one from around EUR 13 online -- while cabin bag weight scales from 10kg to 14kg in Business.",
  },
  {
    href: "/guides/korean-air-baggage-allowance",
    title: "Korean Air baggage allowance",
    blurb: "A 2025 policy change quietly cut Economy Saver's free bag count to the US from two down to one.",
    chip: "Airline guide",
    chipColor: "coral",
    img: "/images/guides/korean-air-baggage-allowance.jpg",
    updated: "September 2026",
    quickAnswer:
      "Tickets issued after June 2025 get only one free checked bag on Korean Air's Economy Saver fare, even to the US -- down from two -- gates weigh bags strictly.",
  },
  {
    href: "/guides/thai-airways-baggage-allowance",
    title: "Thai Airways baggage allowance",
    blurb: "A March 2026 switch to a piece-based system means bag count now matters more than total weight.",
    chip: "Airline guide",
    chipColor: "sun",
    img: "/images/guides/thai-airways-baggage-allowance.jpg",
    updated: "September 2026",
    quickAnswer:
      "Thai Airways moved from a weight-based to a piece-based checked baggage system in March 2026 -- the number of bags now matters, not just the total weight.",
  },
  {
    href: "/guides/air-india-baggage-allowance",
    title: "Air India baggage allowance",
    blurb: "A 7 kg Economy cabin bag limit -- tighter than most -- and two totally different systems by route.",
    chip: "Airline guide",
    chipColor: "sky",
    img: "/images/guides/air-india-baggage-allowance.jpg",
    updated: "September 2026",
    quickAnswer:
      "Air India allows one 7 kg cabin bag (55 x 40 x 20 cm) in Economy and Premium Economy, 10 kg in Business and First. Checked bags are weight-based in India (15-40 kg by fare) and piece-based to Europe and North America.",
  },
  {
    href: "/guides/air-new-zealand-baggage-allowance",
    title: "Air New Zealand baggage allowance",
    blurb: "The domestic Seat fare is carry-on only -- a trap after a long-haul flight that included checked bags.",
    chip: "Airline guide",
    chipColor: "coral",
    img: "/images/guides/air-new-zealand-baggage-allowance.jpg",
    updated: "September 2026",
    quickAnswer:
      "Air New Zealand's domestic Seat fare is carry-on only, with zero checked baggage -- a trap for travelers connecting off a long-haul flight that included one.",
  },
  {
    href: "/guides/virgin-australia-baggage-allowance",
    title: "Virgin Australia baggage allowance",
    blurb: "Since February 2026, Economy X gets the same two-bag cabin allowance as Business class.",
    chip: "Airline guide",
    chipColor: "sun",
    img: "/images/guides/virgin-australia-baggage-allowance.jpg",
    updated: "September 2026",
    quickAnswer:
      "Since February 2026, Virgin Australia's Economy carry-on rose from 7kg to 8kg, and Economy X now gets two cabin bags at 14kg -- the same as Business, for less.",
  },
  {
    href: "/guides/austrian-airlines-baggage-allowance",
    title: "Austrian Airlines baggage allowance",
    blurb: "On short and medium-haul routes, Economy Basic skips the cabin bag entirely.",
    chip: "Airline guide",
    chipColor: "sky",
    img: "/images/guides/austrian-airlines-baggage-allowance.jpg",
    updated: "September 2026",
    quickAnswer:
      "On short and medium-haul routes, Austrian Airlines' cheapest Basic fare includes no cabin bag at all -- just a personal item -- with a carry-on costing extra.",
  },
  {
    href: "/guides/brussels-airlines-baggage-allowance",
    title: "Brussels Airlines baggage allowance",
    blurb: "Economy Basic and Light include zero checked bags -- Comfort steps up to one at 23kg.",
    chip: "Airline guide",
    chipColor: "coral",
    img: "/images/guides/brussels-airlines-baggage-allowance.jpg",
    updated: "September 2026",
    quickAnswer:
      "Brussels Airlines' Economy Basic and Light fares carry no checked baggage -- Comfort steps up to one 23kg bag, Business includes two bags at 32kg each.",
  },
  {
    href: "/guides/ita-airways-baggage-allowance",
    title: "ITA Airways baggage allowance",
    blurb: "Cabin bags stay capped at 8kg in every class, even Business.",
    chip: "Airline guide",
    chipColor: "sun",
    img: "/images/guides/ita-airways-baggage-allowance.jpg",
    updated: "September 2026",
    quickAnswer:
      "ITA Airways doesn't scale cabin bag weight by cabin class -- every hand luggage piece is capped at 8kg, even in Business. What changes is piece count.",
  },
  {
    href: "/guides/lot-polish-airlines-baggage-allowance",
    title: "LOT Polish Airlines baggage allowance",
    blurb: "The same fare can include one bag or two, depending entirely on the route.",
    chip: "Airline guide",
    chipColor: "sky",
    img: "/images/guides/lot-polish-airlines-baggage-allowance.jpg",
    updated: "September 2026",
    quickAnswer:
      "LOT's free baggage allowance depends on the specific route, not just the fare -- the same Economy Standard ticket can mean one bag or two, by origin.",
  },
  {
    href: "/guides/aegean-airlines-baggage-allowance",
    title: "Aegean Airlines baggage allowance",
    blurb: "Cabin bag size depends on the aircraft type flying your route, not your fare.",
    chip: "Airline guide",
    chipColor: "coral",
    img: "/images/guides/aegean-airlines-baggage-allowance.jpg",
    updated: "September 2026",
    quickAnswer:
      "Aegean Airlines sets cabin bag dimensions by aircraft type, not fare class -- Airbus jets allow a larger bag than the turboprops on regional routes.",
  },
  {
    href: "/guides/vueling-baggage-allowance",
    title: "Vueling baggage allowance",
    blurb: "Even the cheapest fare includes a free underseat bag -- the overhead bag is the paid part.",
    chip: "Airline guide",
    chipColor: "sun",
    img: "/images/guides/vueling-baggage-allowance.jpg",
    updated: "September 2026",
    quickAnswer:
      "Vueling's cheapest Fly Light fare still includes a free underseat bag -- but the standard overhead roller bag is paid, and gate sizers enforce it strictly.",
  },
  {
    href: "/guides/eurowings-baggage-allowance",
    title: "Eurowings baggage allowance",
    blurb: "BASIC charges extra for a full-size cabin bag that SMART and BIZclass include for free.",
    chip: "Airline guide",
    chipColor: "sky",
    img: "/images/guides/eurowings-baggage-allowance.jpg",
    updated: "September 2026",
    quickAnswer:
      "Eurowings' cabin bag limit is 55 x 40 x 23 cm and 8 kg, plus a free 40 x 30 x 25 cm small bag on every fare. BASIC charges extra for the larger bag; SMART includes one plus a 23 kg checked bag; BIZclass includes two.",
  },
  {
    href: "/guides/eva-air-baggage-allowance",
    title: "EVA Air baggage allowance",
    blurb: "Checked baggage switches from one weight-based bag to two pieces on the US-Taiwan route.",
    chip: "Airline guide",
    chipColor: "coral",
    img: "/images/guides/eva-air-baggage-allowance.jpg",
    updated: "September 2026",
    quickAnswer:
      "EVA Air's checked baggage switches from weight-based to two-piece on US-Taiwan routes specifically, while the 7kg cabin bag limit applies everywhere.",
  },
  {
    href: "/guides/transavia-baggage-allowance",
    title: "Transavia baggage allowance",
    blurb: "Smart adds a cabin bag but no checked baggage -- Plus does the opposite.",
    chip: "Airline guide",
    chipColor: "sun",
    img: "/images/guides/transavia-baggage-allowance.jpg",
    updated: "September 2026",
    quickAnswer:
      "Transavia's two middle fares split in opposite directions: Smart adds a full cabin bag but no checked baggage, Plus adds checked baggage but no upgraded bag.",
  },
  {
    href: "/guides/airbaltic-baggage-allowance",
    title: "airBaltic baggage allowance",
    blurb: "Economy MINI includes a personal item only -- no cabin bag at all.",
    chip: "Airline guide",
    chipColor: "sky",
    img: "/images/guides/airbaltic-baggage-allowance.jpg",
    updated: "September 2026",
    quickAnswer:
      "airBaltic's cheapest Economy MINI fare includes only a personal item, no cabin bag -- but the airline separately guarantees $1000 for a delayed bag.",
  },
  {
    href: "/guides/pegasus-airlines-baggage-allowance",
    title: "Pegasus Airlines baggage allowance",
    blurb: "Light Package means a single 3kg underseat bag -- nothing more.",
    chip: "Airline guide",
    chipColor: "coral",
    img: "/images/guides/pegasus-airlines-baggage-allowance.jpg",
    updated: "September 2026",
    quickAnswer:
      "Pegasus Airlines' Light Package on international flights includes no cabin bag and no checked bag -- just a single underseat item capped at 3kg.",
  },
  {
    href: "/guides/wideroe-baggage-allowance",
    title: "Wideroe baggage allowance",
    blurb: "Bags over 23kg fly standby on Wideroe's smaller regional aircraft, not guaranteed.",
    chip: "Airline guide",
    chipColor: "sun",
    img: "/images/guides/wideroe-baggage-allowance.jpg",
    updated: "September 2026",
    quickAnswer:
      "Wideroe's small regional aircraft have limited cargo capacity -- checked baggage over 23kg is only accepted on a standby basis and can end up on a later flight.",
  },
  {
    href: "/guides/norse-atlantic-airways-baggage-allowance",
    title: "Norse Atlantic Airways baggage allowance",
    blurb: "The personal item has officially no weight limit at all -- unusual for a long-haul carrier.",
    chip: "Airline guide",
    chipColor: "sky",
    img: "/images/guides/norse-atlantic-airways-baggage-allowance.jpg",
    updated: "September 2026",
    quickAnswer:
      "Norse Atlantic Airways doesn't cap the weight of its personal item at all, since it's designed for under-seat placement -- unusual among long-haul carriers.",
  },
  {
    href: "/guides/china-airlines-baggage-allowance",
    title: "China Airlines baggage allowance",
    blurb: "Economy checked baggage swings from zero to two bags depending on the route.",
    chip: "Airline guide",
    chipColor: "coral",
    img: "/images/guides/china-airlines-baggage-allowance.jpg",
    updated: "September 2026",
    quickAnswer:
      "China Airlines' Economy checked baggage ranges from zero to two pieces depending on route and booking class, while Premium Economy and Business stay flat.",
  },
  {
    href: "/guides/jetstar-baggage-allowance",
    title: "Jetstar baggage allowance",
    blurb: "From February 2, 2027, Jetstar Airways' cheapest fares include only a 40 x 30 x 20 cm underseat bag.",
    chip: "Airline guide",
    chipColor: "sun",
    img: "/images/guides/jetstar-baggage-allowance.jpg",
    updated: "December 2026",
    quickAnswer:
      "From February 2, 2027, Jetstar Airways fares include one 40 x 30 x 20 cm underseat bag. An overhead bag (56 x 36 x 23 cm) is a paid upgrade, and the 7 kg limit becomes 10 kg per item.",
  },
];

export const CHIP_BG: Record<GuideChip, string> = {
  sun: "bg-sun text-ink",
  sky: "bg-sky text-cream",
  coral: "bg-coral text-ink",
};
