/* ------------------------------------------------------------------
   ElderAssist — product & market content.

   The platform is a two-sided LOCAL TASK MARKETPLACE, not a managed
   care service. One side posts bounded, paid tasks for an elderly
   parent; the other side is local people who want flexible work —
   students, job-seekers and skilled tradespeople. Everything in this
   file should reflect that. Nothing here should imply employed
   caregivers, subscriptions, clinical care or insurance cover.
   ------------------------------------------------------------------ */

export interface TaskCategory {
  slug: string
  icon: string
  name: string
  group: 'repairs' | 'errands' | 'accompany' | 'urgent'
  blurb: string
  low: number
  high: number
  duration: string
  popular?: boolean
}

/** The task taxonomy, grouped by the three cases in the problem analysis. */
export const TASK_GROUPS = {
  repairs: {
    label: 'Repairs & maintenance',
    line: 'Something in the house has stopped working and nobody is there to deal with it.',
  },
  errands: {
    label: 'Pickups & errands',
    line: 'Something needs collecting, paying or dropping off, somewhere across town.',
  },
  accompany: {
    label: 'Going somewhere with them',
    line: 'A trip your parent should not make alone, and you cannot make with them.',
  },
  urgent: {
    label: 'Urgent help',
    line: 'Something has happened and somebody needs to be there now.',
  },
} as const

/** `low`–`high` is the budget range families typically post, in rupees.
    The family sets the amount; it is not a platform price list. */
export const TASKS: TaskCategory[] = [
  {
    slug: 'plumbing',
    icon: 'Droplets',
    name: 'Plumbing',
    group: 'repairs',
    blurb:
      'A leaking tap, a blocked drain, a motor that will not start, an overhead tank that needs cleaning. Posted with photos, picked up by a plumber who works in that area.',
    low: 300,
    high: 1500,
    duration: '1–3 hrs',
    popular: true,
  },
  {
    slug: 'electrical',
    icon: 'Zap',
    name: 'Electrical repairs',
    group: 'repairs',
    blurb:
      'Fan, switchboard, wiring, inverter, tube light, water heater. The jobs that are trivial when you are in the house and impossible when you are not.',
    low: 250,
    high: 2000,
    duration: '1–3 hrs',
    popular: true,
  },
  {
    slug: 'appliances',
    icon: 'Refrigerator',
    name: 'Home appliance repair',
    group: 'repairs',
    blurb:
      'Fridge, washing machine, mixer, geyser, air conditioner, television. Either a repair on the spot or a pickup to the service centre and back.',
    low: 400,
    high: 3000,
    duration: '2–4 hrs',
  },
  {
    slug: 'house-repairs',
    icon: 'Hammer',
    name: 'House repairs & carpentry',
    group: 'repairs',
    blurb:
      'Seepage on a wall, a door that will not shut, broken tiles, a shelf to be put up, a room to be painted. Masons, carpenters and painters who live nearby.',
    low: 500,
    high: 8000,
    duration: 'Half day+',
  },
  {
    slug: 'vehicle',
    icon: 'Bike',
    name: 'Vehicle service & repair',
    group: 'repairs',
    blurb:
      'The scooter that has not been serviced in a year, or the car that needs to go for its check-up. Collected, taken, returned, with the bill photographed.',
    low: 300,
    high: 1200,
    duration: '2–5 hrs',
  },
  {
    slug: 'medicines',
    icon: 'Pill',
    name: 'Medicine pickup',
    group: 'errands',
    blurb:
      'Collected from the pharmacy or hospital counter against a prescription photo, checked against the old strip, delivered to the door.',
    low: 150,
    high: 400,
    duration: '45–90 min',
    popular: true,
  },
  {
    slug: 'groceries',
    icon: 'ShoppingBasket',
    name: 'Groceries & provisions',
    group: 'errands',
    blurb:
      'The monthly ration, vegetables from the market, the specific brand from the specific shop that no delivery app carries.',
    low: 150,
    high: 500,
    duration: '1–2 hrs',
  },
  {
    slug: 'documents',
    icon: 'ScrollText',
    name: 'Documents & paperwork',
    group: 'errands',
    blurb:
      'Collecting or submitting papers at a bank, panchayat, tahsildar office, post office or court. Queueing, which is most of the work.',
    low: 300,
    high: 900,
    duration: '2–5 hrs',
  },
  {
    slug: 'bills',
    icon: 'Receipt',
    name: 'Bill payments & banking',
    group: 'errands',
    blurb:
      'Electricity, water, property tax, passbook update, a cheque to deposit. Paid in person where paying online is not an option.',
    low: 150,
    high: 500,
    duration: '1–3 hrs',
  },
  {
    slug: 'heavy',
    icon: 'Flame',
    name: 'Gas cylinder & heavy items',
    group: 'errands',
    blurb:
      'Booking and carrying the cylinder up two floors, a sack of rice, a mattress, anything a 74-year-old should not be lifting.',
    low: 150,
    high: 600,
    duration: '1–2 hrs',
  },
  {
    slug: 'hospital',
    icon: 'Stethoscope',
    name: 'Hospital companion',
    group: 'accompany',
    blurb:
      'Someone to go along for a check-up, a scan or a test: to handle the counter, the queue and the paperwork, and to write down what the doctor said.',
    low: 400,
    high: 1200,
    duration: '3–5 hrs',
    popular: true,
  },
  {
    slug: 'office',
    icon: 'Building2',
    name: 'Bank & office companion',
    group: 'accompany',
    blurb:
      'Going with them to the bank, the pension office, the registrar, the passport centre — anywhere a form has to be filled and a queue has to be stood in.',
    low: 300,
    high: 900,
    duration: '2–4 hrs',
  },
  {
    slug: 'travel',
    icon: 'TrainFront',
    name: 'Station & airport help',
    group: 'accompany',
    blurb:
      'A drop or a pickup, luggage carried, wheelchair arranged, and a message to you the moment they are seated or safely home.',
    low: 400,
    high: 1500,
    duration: '2–5 hrs',
  },
  {
    slug: 'tech',
    icon: 'Smartphone',
    name: 'Phone & device help',
    group: 'accompany',
    blurb:
      'A new phone set up, the TV made to work, a video call that keeps failing, and a patient explanation of why the OTP is never shared.',
    low: 150,
    high: 400,
    duration: '45–60 min',
  },
  {
    slug: 'emergency',
    icon: 'Siren',
    name: 'Emergency assistance',
    group: 'urgent',
    blurb:
      'An alert naming the elder, what has happened and where they are, broadcast to every available helper in the area at once instead of to one person at a time.',
    low: 0,
    high: 0,
    duration: 'Immediate',
  },
]

/** Who registers on the supply side, and why. Straight from the
    problem analysis: this is the labour half of the same local economy. */
export const HELPER_TYPES = [
  {
    icon: 'GraduationCap',
    title: 'Students',
    body:
      'A few hours between classes, near home, that pay. Short-duration work is close to absent in the Indian labour market — this is a task list, not a job you have to commit to.',
  },
  {
    icon: 'HardHat',
    title: 'Skilled tradespeople',
    body:
      'Plumbers, electricians, mechanics, carpenters, masons. You already do this work; here you list your skills and get local jobs without paying a middleman for the lead.',
  },
  {
    icon: 'Briefcase',
    title: 'People looking for work',
    body:
      'Youth unemployment is 9.9% nationally and 13.6% among urban youth. A completed-task record on ElderAssist is a work history you can show, which most informal work never gives you.',
  },
]

/** Set against a fixed price list on purpose: the family names a
    budget, and for skilled work the amount is agreed between the two
    people. See PRICING_NOTES. */
export const PRICING_NOTES = [
  {
    title: 'You set the amount',
    body:
      'When you post a task you say what you are willing to pay for it. There is no fixed rate card, because a leaking tap in Coimbatore and a leaking tap in Gurugram are not the same job.',
  },
  {
    title: 'Skilled work is agreed, not quoted',
    body:
      'For a repair where the cost depends on what is actually wrong, the helper inspects, tells you what it will take, and you agree the amount before the work starts.',
  },
  {
    title: 'No subscription, no joining fee',
    body:
      'Both sides register free. You pay when a task is done, and only for that task. Nothing is charged for having an account, an elder profile, or an unanswered request.',
  },
  {
    title: 'Materials are separate and receipted',
    body:
      'The medicines, the tap washer, the cylinder — those are the actual cost, shown on a photographed bill. The task amount is for the person’s time and skill.',
  },
]

/* Helper verification, stated at the level the platform actually
   performs it. No claims of police checks, training or insurance. */
export const VERIFICATION_STEPS = [
  {
    step: '01',
    title: 'Government ID, checked',
    body:
      'Every helper registers with Aadhaar or another government photo ID and a working phone number. The name on the account is the name on the ID; unverified accounts cannot accept a task.',
  },
  {
    step: '02',
    title: 'A profile you can read before you agree',
    body:
      'Skills, trade, area they work in, languages, how many tasks they have completed and what other families said. You see all of it before a helper is confirmed on your task.',
  },
  {
    step: '03',
    title: 'One helper, on the record',
    body:
      'A task is assigned to exactly one person, with their identity and the time recorded on it. There is no anonymous pool and no reassignment you are not told about.',
  },
  {
    step: '04',
    title: 'Rated after every task',
    body:
      'The family rates the helper when the task closes. Ratings are visible on the profile, and a helper who keeps failing them stops receiving work.',
  },
  {
    step: '05',
    title: 'What we do not claim',
    body:
      'We are not a police-verification service, we do not employ helpers, and we do not carry insurance on their behalf. Third-party background checks are the next thing we are building; until they exist we would rather say so than imply otherwise.',
  },
]

/* Illustrative situations, deliberately not written as quotes from
   named customers, which would be fabricated social proof. */
export const SCENARIOS = [
  {
    tag: 'The favour you have run out of',
    title: 'You have asked the neighbour three times this month',
    body:
      'Informal help works until it does not, and every use costs you something you cannot repay. A paid task asks nothing of a relationship — and it can be asked at 11 p.m. on a Tuesday.',
  },
  {
    tag: 'The job no app does',
    title: 'No delivery app collects a document from a tahsildar office',
    body:
      'Swiggy brings food, Urban Company sends a cleaner. Nobody picks up a paper from a government counter, waits with your father at a scan, or takes the scooter for service. Those are the tasks this is built for.',
  },
  {
    tag: 'The 2 a.m. problem',
    title: 'Something happens and you are eight time zones away',
    body:
      'One alert names your parent, what has happened and where they are, and reaches every available helper in that area at once — rather than you phoning relatives one at a time from another country.',
  },
  {
    tag: 'The other side of it',
    title: 'A student two streets away wants exactly this work',
    body:
      'Short, local, flexible, paid. The demand and the labour are already in the same locality; what has been missing is anything that puts them in touch.',
  },
]

export const FAQS = [
  {
    q: 'Who actually turns up at my parent’s door?',
    a: 'A local person who has registered on ElderAssist and chosen to accept your task — commonly a student, someone looking for flexible work, or a tradesperson if the job needs a skill. You see their profile, ID verification status, completed-task count and rating before they are confirmed, and either you or your parent can decline anyone without giving a reason.',
  },
  {
    q: 'Are helpers your employees?',
    a: 'No, and that is the point. Employing a salaried workforce to cover errands that arise a few times a month across hundreds of towns would be so expensive that the service could not exist. ElderAssist is the marketplace that connects a family with local people who are already nearby and want the work.',
  },
  {
    q: 'How is the price decided?',
    a: 'You decide it. When you post a task you name the amount you are willing to pay, and a helper who is happy with it accepts. For repairs where the cost depends on what is actually wrong, the helper inspects first and the amount is agreed between you before any work starts.',
  },
  {
    q: 'What can I not ask for?',
    a: 'Anything clinical. Helpers do not give injections, dress wounds, administer medication or offer medical opinions. They collect medicines, they accompany your parent to the hospital and write down what the doctor said — they are not nurses and we do not present them as such.',
  },
  {
    q: 'My parent is not comfortable with apps. Does that break this?',
    a: 'No. You operate the account; they only have to open the door. Every task can be confirmed to them by phone, and the elder profile you create carries their address, blood group, conditions and emergency contact so a helper arrives already knowing what matters.',
  },
  {
    q: 'How do I know the task actually happened?',
    a: 'Each task moves through open, accepted and completed, with the helper’s identity and a timestamp recorded at each step, and you are notified at every change without refreshing the page. Photographs and bills are attached to the task, so the record is not a matter of anyone’s word.',
  },
  {
    q: 'How does the money reach the helper?',
    a: 'The agreed amount is settled directly with the helper today, and the task carries the figure so both sides and you have the same record of it. Holding the amount on the platform until a task closes is the next thing on the roadmap, not something we claim already works.',
  },
  {
    q: 'What happens in a real emergency?',
    a: 'Raise an alert and it goes to every available helper in the area at once, carrying the elder’s name, the type of emergency and the location. It is a way to get a person there quickly and to stop you phoning around from abroad. It is not an ambulance service — for a medical emergency, call 112 first.',
  },
]

/* Market figures used on the investor page. Every number is sourced.
   Nothing here is invented. */
export const MARKET = [
  {
    stat: '35.4M',
    label: 'Indians living outside India',
    detail:
      '19.57 million of them permanently settled abroad. On top of that, more than a third of India’s population has migrated to metropolitan cities. Both groups have parents somewhere else.',
    source: 'Ministry of External Affairs, Government of India, 2024',
  },
  {
    stat: '9.9% / 13.6%',
    label: 'Youth unemployment, national and urban',
    detail:
      'Ages 15–29. Short-duration and flexible employment remain significantly underdeveloped in the Indian labour market — the supply side of this marketplace is people who currently have no way to sell a spare afternoon.',
    source: 'Periodic Labour Force Survey 2025, Ministry of Statistics and Programme Implementation',
  },
  {
    stat: '60+',
    label: 'The age of most parents left behind',
    detail:
      'Dependent on others for household work, appliance repair, medical trips and buying from local stores — the exact tasks no existing platform covers end to end.',
    source: 'Problem analysis, ElderAssist Phase 3 report',
  },
  {
    stat: 'Two-sided',
    label: 'The gap is symmetrical',
    detail:
      'Verified local demand for elder assistance does not meet available local labour, because no platform mediates between them. Both sides of this market already exist and are already in the same locality.',
    source: 'ElderAssist requirements analysis',
  },
]

export const COMPETITORS = [
  {
    name: 'Urban Company, TaskRabbit',
    does: 'Home services from a managed pro network',
    gap: 'Standardised jobs in large cities only. No elder context, no one to accompany a parent anywhere, no visibility for a family member who is not in the house.',
  },
  {
    name: 'Swiggy, Zomato, Blinkit',
    does: 'Food and instant grocery delivery',
    gap: 'Delivery from partner stores. Nobody will collect a document from a government office or a specific item from the shop your mother has used for thirty years.',
  },
  {
    name: 'Pharmeasy, MedBuddy',
    does: 'Medicine delivery and home health check-ups',
    gap: 'One category, transaction by transaction. No companion for the hospital visit itself, and nothing that covers the other nine things that went wrong this month.',
  },
  {
    name: 'Rapido, Uber, Ola',
    does: 'Transport and local parcel movement',
    gap: 'Moves a person or a packet from A to B. Does not wait, does not queue, does not stay in the house while the electrician works.',
  },
]

export const ROADMAP = [
  {
    phase: 'Now',
    title: 'Working two-sided prototype',
    points: [
      'Family and helper roles with separate dashboards and role-scoped access',
      'Full task lifecycle: post, browse, filter, accept, complete — one helper per task',
      'Elder profiles, emergency alerts, in-app notifications',
      'Task state changes reaching connected clients in realtime, no refresh',
    ],
  },
  {
    phase: 'Next 2 quarters',
    title: 'Make it safe enough to scale',
    points: [
      'Third-party background verification integrated, not just ID capture',
      'Payments held on the platform until a task is marked complete',
      'Ratings and dispute handling, with an administrative role — none exists today',
      'Real users from both sides in one town before opening a second',
    ],
  },
  {
    phase: '12–18 months',
    title: 'Density, then depth',
    points: [
      'Tier-2 and tier-3 towns first — that is where the parents are, and where no competitor operates',
      'Skilled-trade listings so tradespeople win repeat local work through the platform',
      'Vernacular interface and voice confirmation for the elder, not only the child',
      'Diaspora payment rails so a task can be funded from the country the child lives in',
    ],
  },
]

export const BUSINESS_MODEL = [
  {
    label: 'Commission on completed tasks',
    value: '10–15%',
    note: 'Charged only when a task closes. The model being tested, not an audited figure.',
  },
  {
    label: 'Average task value',
    value: '₹300–₹800',
    note: 'Errands at the low end, skilled repairs materially higher.',
  },
  {
    label: 'Tasks per active family, per month',
    value: '2–4',
    note: 'Frequency, not size, is what makes this a business.',
  },
  {
    label: 'Cost to serve a task',
    value: 'Near zero',
    note: 'No employed workforce, no fleet, no inventory. This is what makes sporadic demand viable.',
  },
]

export interface CityRow {
  name: string
  state: string
  status: 'live' | 'soon'
}

export const CITIES: CityRow[] = [
  { name: 'Bengaluru', state: 'Karnataka', status: 'live' },
  { name: 'Chennai', state: 'Tamil Nadu', status: 'live' },
  { name: 'Hyderabad', state: 'Telangana', status: 'live' },
  { name: 'Visakhapatnam', state: 'Andhra Pradesh', status: 'live' },
  { name: 'Coimbatore', state: 'Tamil Nadu', status: 'live' },
  { name: 'Mysuru', state: 'Karnataka', status: 'live' },
  { name: 'Vijayawada', state: 'Andhra Pradesh', status: 'live' },
  { name: 'Madurai', state: 'Tamil Nadu', status: 'soon' },
  { name: 'Mangaluru', state: 'Karnataka', status: 'soon' },
  { name: 'Warangal', state: 'Telangana', status: 'soon' },
  { name: 'Kochi', state: 'Kerala', status: 'soon' },
  { name: 'Thiruvananthapuram', state: 'Kerala', status: 'soon' },
  { name: 'Pune', state: 'Maharashtra', status: 'soon' },
  { name: 'Nagpur', state: 'Maharashtra', status: 'soon' },
  { name: 'Indore', state: 'Madhya Pradesh', status: 'soon' },
  { name: 'Lucknow', state: 'Uttar Pradesh', status: 'soon' },
  { name: 'Bhubaneswar', state: 'Odisha', status: 'soon' },
  { name: 'Guwahati', state: 'Assam', status: 'soon' },
]
