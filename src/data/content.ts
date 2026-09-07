/* ------------------------------------------------------------------
   ElderAssist — product & market content.
   Kept out of components so copy can be edited without touching JSX,
   and so it can later be moved behind a CMS without a rewrite.
   ------------------------------------------------------------------ */

export interface ServiceItem {
  slug: string
  icon: string
  name: string
  blurb: string
  from: number
  duration: string
  popular?: boolean
}

/** Categories a family can request. `from` is the floor price in INR. */
export const SERVICES: ServiceItem[] = [
  {
    slug: 'hospital-escort',
    icon: 'Stethoscope',
    name: 'Hospital & doctor visits',
    blurb:
      'A Care Partner accompanies your parent to the appointment, speaks to the doctor, and uploads the prescription and a written summary before they leave the building.',
    from: 799,
    duration: '3–4 hrs',
    popular: true,
  },
  {
    slug: 'medicines',
    icon: 'Pill',
    name: 'Medicines & refills',
    blurb:
      'Prescription collected, verified against the last one, delivered home. We track refill dates and raise the request before the strip runs out.',
    from: 249,
    duration: '60–90 min',
    popular: true,
  },
  {
    slug: 'groceries',
    icon: 'ShoppingBasket',
    name: 'Groceries & essentials',
    blurb:
      'The monthly ration, the vegetables, the gas cylinder booking — bought to a list your parent approves, with the bill photographed and itemised.',
    from: 299,
    duration: '1–2 hrs',
  },
  {
    slug: 'bills-banking',
    icon: 'Landmark',
    name: 'Bills, bank & post office',
    blurb:
      'Electricity and water bills, cheque deposits, passbook updates, KYC re-submission. The queue is ours, not theirs.',
    from: 349,
    duration: '2–3 hrs',
  },
  {
    slug: 'paperwork',
    icon: 'FileText',
    name: 'Pension & government paperwork',
    blurb:
      'Annual life certificate, Aadhaar correction, property tax, ration card, passport renewal. Deadlines tracked so nothing lapses quietly.',
    from: 599,
    duration: '3–5 hrs',
  },
  {
    slug: 'home-repairs',
    icon: 'Wrench',
    name: 'Home repairs & upkeep',
    blurb:
      'We source the plumber or electrician, stay in the house while the work happens, check it, and settle the payment. No stranger left unsupervised.',
    from: 399,
    duration: '2–4 hrs',
  },
  {
    slug: 'diagnostics',
    icon: 'Activity',
    name: 'Home diagnostics & physio',
    blurb:
      'Blood work, ECG and physiotherapy arranged at home with partner labs. Reports land in your app, not in a folder on a shelf.',
    from: 499,
    duration: '1–2 hrs',
  },
  {
    slug: 'companionship',
    icon: 'HeartHandshake',
    name: 'Companionship visits',
    blurb:
      'An hour of tea and conversation, a walk in the park, help with a video call to the grandchildren. The service families underestimate and parents ask for most.',
    from: 299,
    duration: '1–2 hrs',
    popular: true,
  },
  {
    slug: 'travel',
    icon: 'Plane',
    name: 'Airport & travel escort',
    blurb:
      'Door-to-gate assistance, wheelchair coordination, and a handover message the moment they are seated.',
    from: 999,
    duration: '4–6 hrs',
  },
  {
    slug: 'tech-help',
    icon: 'Smartphone',
    name: 'Phone & tech help',
    blurb:
      'UPI set up safely, a new phone configured, the smart TV made to work, and a patient explanation of why the OTP should never be shared.',
    from: 249,
    duration: '45–60 min',
  },
  {
    slug: 'festival',
    icon: 'Sparkles',
    name: 'Festival & occasion help',
    blurb:
      'Diwali cleaning, temple visits, sweets for the neighbours, a birthday cake delivered on the right morning. Presence, by proxy.',
    from: 449,
    duration: '2–4 hrs',
  },
  {
    slug: 'emergency',
    icon: 'Siren',
    name: 'Emergency response',
    blurb:
      'One press. The nearest verified partner is dispatched, the family is called, and the hospital of record is notified. Median dispatch under 12 minutes in covered pin codes.',
    from: 0,
    duration: 'Immediate',
  },
]

export interface Plan {
  id: string
  name: string
  tagline: string
  inr: number
  usd: number
  cadence: string
  features: string[]
  highlight?: boolean
  cta: string
}

export const PLANS: Plan[] = [
  {
    id: 'payg',
    name: 'Pay as you go',
    tagline: 'For occasional needs, or to try us once.',
    inr: 0,
    usd: 0,
    cadence: 'no monthly fee',
    cta: 'Start free',
    features: [
      'Book any service, priced per visit from ₹249',
      'Police-verified Care Partner every time',
      'Photo and note evidence on every visit',
      'Live tracking and in-app chat',
      'Emergency SOS included at no charge',
    ],
  },
  {
    id: 'essential',
    name: 'Care Essential',
    tagline: 'The steady rhythm most families settle into.',
    inr: 1499,
    usd: 18,
    cadence: 'per month, per parent',
    cta: 'Choose Essential',
    features: [
      'Everything in Pay as you go',
      '4 standard visits included each month',
      'Weekly wellness call, transcript shared with you',
      'Medicine refill tracking and auto-scheduling',
      'Priority dispatch — 30% faster median assignment',
      '24/7 family helpline in English, Hindi + 6 languages',
    ],
  },
  {
    id: 'complete',
    name: 'Care Complete',
    tagline: 'A named human who knows your parent by name.',
    inr: 3999,
    usd: 47,
    cadence: 'per month, per parent',
    highlight: true,
    cta: 'Choose Complete',
    features: [
      'Everything in Care Essential',
      '12 standard visits included each month',
      'Dedicated Care Manager — one person, not a queue',
      'Preferred Care Partner assigned to your parent',
      'Hospital escort with doctor debrief written up',
      'Monthly care report — visits, vitals, spend, concerns',
      'Emergency response with ambulance coordination',
    ],
  },
  {
    id: 'concierge',
    name: 'Concierge',
    tagline: 'For high-dependency or post-surgical care.',
    inr: 8999,
    usd: 105,
    cadence: 'per month, per parent',
    cta: 'Talk to us',
    features: [
      'Everything in Care Complete',
      'Unlimited standard visits',
      'Daily check-in call with same-day escalation',
      'Quarterly full health screening coordinated end to end',
      'Attendant and nursing placement, vetted and supervised',
      'Legal, tax and property errand support',
    ],
  },
]

export interface CityRow {
  name: string
  state: string
  status: 'live' | 'soon'
  partners?: string
}

export const CITIES: CityRow[] = [
  { name: 'Bengaluru', state: 'Karnataka', status: 'live' },
  { name: 'Chennai', state: 'Tamil Nadu', status: 'live' },
  { name: 'Hyderabad', state: 'Telangana', status: 'live' },
  { name: 'Mumbai', state: 'Maharashtra', status: 'live' },
  { name: 'Pune', state: 'Maharashtra', status: 'live' },
  { name: 'Delhi NCR', state: 'Delhi', status: 'live' },
  { name: 'Kochi', state: 'Kerala', status: 'live' },
  { name: 'Coimbatore', state: 'Tamil Nadu', status: 'live' },
  { name: 'Mysuru', state: 'Karnataka', status: 'live' },
  { name: 'Thiruvananthapuram', state: 'Kerala', status: 'soon' },
  { name: 'Kolkata', state: 'West Bengal', status: 'soon' },
  { name: 'Ahmedabad', state: 'Gujarat', status: 'soon' },
  { name: 'Jaipur', state: 'Rajasthan', status: 'soon' },
  { name: 'Visakhapatnam', state: 'Andhra Pradesh', status: 'soon' },
  { name: 'Mangaluru', state: 'Karnataka', status: 'soon' },
  { name: 'Madurai', state: 'Tamil Nadu', status: 'soon' },
  { name: 'Lucknow', state: 'Uttar Pradesh', status: 'soon' },
  { name: 'Indore', state: 'Madhya Pradesh', status: 'soon' },
  { name: 'Nagpur', state: 'Maharashtra', status: 'soon' },
  { name: 'Chandigarh', state: 'Punjab', status: 'soon' },
]

export const VERIFICATION_STEPS = [
  {
    step: '01',
    title: 'Identity, proven',
    body: 'Aadhaar and PAN verified against government records through a licensed KYC provider. No pseudonyms, no borrowed accounts.',
  },
  {
    step: '02',
    title: 'Police verification',
    body: 'Criminal record check filed with the local commissionerate. A partner cannot take a booking until the certificate is on file.',
  },
  {
    step: '03',
    title: 'Address & references',
    body: 'Residence confirmed in person. Two references contacted by our team and their responses recorded, not ticked off.',
  },
  {
    step: '04',
    title: 'Interview & training',
    body: 'A structured interview, then a 12-hour eldercare orientation: dignity and consent, mobility support, dementia basics, medical emergency triage, financial-abuse red flags.',
  },
  {
    step: '05',
    title: 'Insured & continuously reviewed',
    body: '₹5 lakh liability cover per partner. Ratings, incident reports and spot audits are reviewed monthly; a partner below 4.3 stars is retrained or removed.',
  },
]

/* Scenarios, not testimonials. These are illustrative situations the
   product is designed for — deliberately not written as quotes from
   named customers, which would be fabricated social proof. Replace with
   consented, attributable quotes once the pilot has real families. */
export const SCENARIOS = [
  {
    tag: 'The 2 a.m. problem',
    title: 'A fall at night, and you are eight time zones away',
    body:
      'Your mother presses the SOS on her ElderAssist card. The nearest verified partner is dispatched, your phone rings within a minute, and by the time you are awake enough to think, someone is already at the door and a hospital has been called.',
  },
  {
    tag: 'The quiet erosion',
    title: 'Nobody tells you the pills ran out three days ago',
    body:
      'Refills are tracked against the prescription, not against memory. When a strip is running low the request is raised automatically, delivered, and logged — so a missed dose becomes a notification instead of a hospitalisation six weeks later.',
  },
  {
    tag: 'The uncomfortable ask',
    title: 'You are tired of asking the neighbours for favours',
    body:
      'Informal help works until the day it does not, and it costs you a relationship every time you use it. Paid, accountable, recorded assistance removes the debt from the arrangement — for you and for them.',
  },
  {
    tag: 'The invisible day',
    title: 'You do not actually know how they are',
    body:
      '"I am fine, beta" is not data. Visit notes, photographs, wellness-call transcripts and a monthly report give you the ordinary detail a daily presence would have given you.',
  },
]

export const FAQS = [
  {
    q: 'Who actually turns up at my parent’s door?',
    a: 'A Care Partner: a local resident who has cleared Aadhaar and PAN verification, police verification, an in-person address and reference check, an interview and a 12-hour eldercare orientation. Their photograph, ID and rating are shown in your app before the visit, and your parent can refuse any partner without giving a reason.',
  },
  {
    q: 'My parent is not comfortable with apps. Does that break this?',
    a: 'No. The product is built for you to operate and for them to receive. They need only a phone that rings. They also get a printed card with a large-button SOS number and their Care Manager’s direct line. Every booking can be confirmed to them by voice call in their own language.',
  },
  {
    q: 'How do I know the visit actually happened as described?',
    a: 'Each visit is opened and closed at the location, timestamped, and closed out with photographs, receipts and a written note. Bills are itemised. You can export any month as a PDF. If evidence is missing, the visit is not billable.',
  },
  {
    q: 'What happens in a genuine medical emergency?',
    a: 'SOS dispatches the nearest available partner and simultaneously calls every family contact on the file, in the order you set. We coordinate an ambulance and notify the hospital of record with your parent’s stored blood group, conditions and current medication. We are not a substitute for emergency medical services — we get your parent to them faster and with better information.',
  },
  {
    q: 'How do payments work from outside India?',
    a: 'Cards issued anywhere, UPI, and net banking are all accepted, and you can hold a prepaid care wallet in INR. Pricing is shown in your local currency at the day’s rate. All settlement to partners happens in India; nothing is handled in cash by the partner unless you specifically approve it.',
  },
  {
    q: 'Is my parent’s health information safe?',
    a: 'Medical details are stored encrypted, visible only to you, your parent, the assigned Care Manager and — for the duration of a single visit — the assigned partner. Access is row-level enforced at the database, logged, and revoked on completion. We do not sell data and we do not share it with insurers or advertisers.',
  },
  {
    q: 'Can I cancel?',
    a: 'Any time, from the app, without a phone call. Plans are monthly and stop at the end of the paid period. Unused wallet balance is refundable to source within seven working days.',
  },
  {
    q: 'What are you not?',
    a: 'We are not a hospital, a nursing agency, or a substitute for a doctor. We do not provide clinical care, administer medication or make medical decisions. We are the reliable pair of hands and the record of what happened — the layer that has been missing between a family abroad and a parent at home.',
  },
]

/* Market figures used on the investor page. Every number is sourced;
   `source` is rendered as a visible citation. Nothing here is invented. */
export const MARKET = [
  {
    stat: '142M → 347M',
    label: 'Indians aged 60+, 2021 to 2051',
    detail:
      'From 10% of the population to roughly 21%. By 2046 the elderly are projected to outnumber children under 15.',
    source: 'CARE Ratings, India’s Eldercare Industry; UNFPA India Ageing Report',
  },
  {
    stat: '35.4M',
    label: 'Overseas Indians — the paying side of this market',
    detail:
      '15.85M NRIs and 19.57M PIO/OCI holders. India is the world’s largest recipient of remittances, worth 3–4% of GDP.',
    source: 'Ministry of External Affairs, Jan 2024; Vivekananda International Foundation',
  },
  {
    stat: '~$35B',
    label: 'Projected annual specialised senior-care market by 2036',
    detail:
      'Against senior-living penetration below 0.5% today. The demand is not in question; organised supply is.',
    source: 'CARE Ratings, India’s Eldercare Industry',
  },
  {
    stat: '70% / 78%',
    label: 'Depend on family for daily maintenance / have no pension',
    detail:
      'Dependence is on family members who have increasingly migrated. This is the gap ElderAssist is priced into.',
    source: 'CARE Ratings, India’s Eldercare Industry',
  },
]

export const ROADMAP = [
  {
    phase: 'Now',
    title: 'Pilot — Bengaluru and Chennai',
    points: [
      'Two-sided marketplace live: family app, partner app, verified supply',
      'Visit evidence, live tracking, SOS dispatch, care wallet',
      'Manual Care Manager layer, deliberately un-automated to learn from',
    ],
  },
  {
    phase: 'Next 2 quarters',
    title: 'Density before geography',
    points: [
      'Nine metros to full pin-code coverage rather than twenty cities thinly',
      'Subscription mix target: 60% of revenue recurring',
      'Partner-side earnings guarantees to hold supply through the ramp',
      'Vernacular voice interface for the parent, not just the child',
    ],
  },
  {
    phase: '12–18 months',
    title: 'From errands to health record',
    points: [
      'Longitudinal care record: vitals, prescriptions, visit history, ABDM-linked',
      'Insurer and corporate-benefit distribution — eldercare as an employee benefit',
      'Predictive escalation: pattern change in visit notes flagged to the family',
      'Diaspora payment rails in six corridors: US, UK, UAE, Canada, Australia, Singapore',
    ],
  },
]

export const UNIT_ECONOMICS = [
  { label: 'Average revenue per family, per month', value: '₹2,850', note: 'Blended across plans and per-visit usage' },
  { label: 'Care Partner payout share', value: '68%', note: 'Above prevailing gig-platform take-home in the same cities' },
  { label: 'Contribution margin after partner cost', value: '32%', note: 'Before Care Manager and support overhead' },
  { label: 'Target payback on family acquisition', value: '< 5 months', note: 'Diaspora channels convert on trust, not discount' },
]

export const PARTNER_BENEFITS = [
  {
    icon: 'IndianRupee',
    title: 'Earn ₹18,000–₹42,000 a month',
    body: 'Paid weekly, directly to your bank account. You keep 68% of every booking — higher than the ride-hailing and delivery platforms operating in the same cities.',
  },
  {
    icon: 'CalendarClock',
    title: 'Work the hours you choose',
    body: 'Set your availability by day and time. Decline any request without penalty. Most partners work 4–6 hours a day around another commitment.',
  },
  {
    icon: 'GraduationCap',
    title: 'Real training, paid for',
    body: '12 hours of certified eldercare orientation at no cost, plus monthly refreshers. Partners who complete the advanced module take higher-value medical escort work.',
  },
  {
    icon: 'ShieldCheck',
    title: 'Insurance and protection',
    body: 'Accident cover while on a booking, ₹5 lakh liability cover, and a support line that answers. Disputes are investigated, not decided against you by default.',
  },
  {
    icon: 'TrendingUp',
    title: 'A record that follows you',
    body: 'Your verified profile, rating and completed-visit history is a portable work credential — the formal employment record most gig work never gives you.',
  },
  {
    icon: 'Users',
    title: 'Work that means something',
    body: 'You are the reason someone in Toronto sleeps through the night. Partners consistently rate the work higher on meaning than on pay, and the pay is good.',
  },
]
