/* Fixture data for the standalone demo build only. Never imported by the
   real application — see vite.demo.config.ts, which aliases the Supabase
   client to a mock backed by this file. */

export const FAMILY_ID = '11111111-1111-1111-1111-111111111111'
export const HELPER_ID = '22222222-2222-2222-2222-222222222222'

const ago = (days: number) =>
  new Date(Date.now() - days * 864e5).toISOString()

export const PROFILES: Record<string, Record<string, unknown>> = {
  [FAMILY_ID]: {
    id: FAMILY_ID,
    full_name: 'Priya Raghavan',
    phone: '+1 415 555 0134',
    city: 'Bengaluru',
    role: 'family_member',
    bio: 'Building access is via the side gate. Appa is usually awake by 6 a.m.',
    languages: 'English, Tamil',
    verification_status: 'verified',
    rating: null,
    completed_count: 0,
  },
  [HELPER_ID]: {
    id: HELPER_ID,
    full_name: 'Manjunath Kumar',
    phone: '+91 98450 11223',
    city: 'Bengaluru',
    role: 'helper',
    bio: 'Plumber and general repairs, working in Jayanagar and JP Nagar. Also take errands and hospital trips when I am free.',
    languages: 'Kannada, English, Hindi',
    verification_status: 'verified',
    rating: 4.8,
    completed_count: 63,
  },
}

const TITLES: Array<[string, string, number, string]> = [
  ['Kitchen tap leaking since Sunday', 'Plumbing', 600, 'Amma cannot turn it off fully and it is running all night. Please look at the bathroom flush too while you are there. Budget is for your time — parts on the bill.'],
  ['Collect BP medicines from Apollo Pharmacy', 'Medicine pickup', 200, 'Telmisartan 40mg and the calcium tablets. The old strip is on the kitchen shelf — please check the dose against it before buying, and photograph the bill.'],
  ['Ceiling fan in the bedroom has stopped', 'Electrical repairs', 450, 'It was making a noise for a week and then stopped. Appa should not be climbing anything — please bring a ladder.'],
  ['Go with Appa to his eye check-up', 'Hospital companion', 700, 'Appointment at 11:00 at Sankara Eye Hospital. He uses a walking stick and will need help at the entrance steps. Please write down what the doctor says.'],
  ['Pay the electricity bill and update passbook', 'Bill payments & banking', 300, 'Bill is due on the 12th. Passbook is in the second drawer — Canara Bank, 4th Block branch. Amma cannot stand in a queue that long.'],
  ['Book a gas cylinder and carry it up', 'Gas cylinder & heavy items', 250, 'Second floor, no lift. Booking number is on the fridge. Please do not let Amma try to carry it herself.'],
]

export const TASKS = Array.from({ length: 15 }).map((_, i) => {
  const [title, category, budget, description] = TITLES[i % 6]
  const status = (['completed', 'completed', 'completed', 'open', 'accepted', 'in-progress'] as const)[i % 6]
  return {
    id: i + 1,
    title,
    category,
    description,
    location: '12, 4th Block, Jayanagar, Bengaluru 560011',
    budget: String(budget),
    status,
    user_id: FAMILY_ID,
    image_url: null,
    created_at: ago(i * 7 + 1),
    accepted_at: status === 'open' ? null : ago(i * 7),
    accepted_by: status === 'open' ? null : HELPER_ID,
    completed_at: status === 'completed' ? ago(i * 7 - 0.4) : null,
    scheduled_for: status === 'open' ? ago(-2) : null,
    priority: i === 4 ? 'urgent' : 'standard',
    elder_id: i % 3 === 0 ? 2 : 1,
    cancelled_at: null,
    completion_note:
      status === 'completed'
        ? 'Reached at 10:05. Replaced the washer and the spindle; the flush needed a new float valve as well. Parts came to ₹140 — bill photographed and attached. Checked both taps before leaving and showed Amma how to shut the mains if it happens again.'
        : null,
    completion_photo_url: null,
    final_amount: status === 'completed' ? budget : null,
    rating: status === 'completed' ? (i % 7 === 0 ? 4 : 5) : null,
    review:
      status === 'completed'
        ? 'On time, and she wrote down exactly what the doctor said. That is the part I could never get on a phone call.'
        : null,
    recurrence: i % 4 === 0 ? 'monthly' : 'none',
  }
})

export const ELDERS = [
  {
    id: 1,
    user_id: FAMILY_ID,
    full_name: 'Ramesh Iyer',
    age: '74',
    blood_group: 'B+',
    medical_conditions: 'Hypertension. Mild osteoarthritis in both knees. Cataract operated, right eye, 2023.',
    medications: 'Telmisartan 40mg — morning, before food. Calcium + D3 — after lunch.',
    emergency_contact: '+91 98860 44221 — Mrs. Shanthi, ground floor neighbour',
    address: '12, 4th Block, Jayanagar, Bengaluru 560011',
    preferred_hospital: 'Manipal Hospital, Old Airport Road',
    mobility: 'Walking stick',
    languages: 'Tamil, English',
    created_at: ago(240),
  },
  {
    id: 2,
    user_id: FAMILY_ID,
    full_name: 'Lakshmi Iyer',
    age: '69',
    blood_group: 'O+',
    medical_conditions: 'Type 2 diabetes, managed with diet and medication.',
    medications: 'Metformin 500mg — twice daily, with food.',
    emergency_contact: '+91 98860 44221 — Mrs. Shanthi, ground floor neighbour',
    address: '12, 4th Block, Jayanagar, Bengaluru 560011',
    preferred_hospital: 'Manipal Hospital, Old Airport Road',
    mobility: 'Fully mobile',
    languages: 'Tamil, Kannada',
    created_at: ago(240),
  },
]

export const NOTIFICATIONS = [
  { id: 1, user_id: FAMILY_ID, message: 'Sunitha Kamath accepted your request "Electricity bill and passbook update".', created_at: ago(0.02), read: false, task_id: 5 },
  { id: 2, user_id: FAMILY_ID, message: 'Your Care Partner is on the way for "Kitchen tap leaking — needs a plumber".', created_at: ago(0.2), read: false, task_id: 6 },
  { id: 3, user_id: FAMILY_ID, message: 'Your request "Cardiology follow-up at Manipal, Old Airport Road" has been completed. Evidence and a written note are attached.', created_at: ago(1.4), read: true, task_id: 1 },
  { id: 4, user_id: FAMILY_ID, message: 'Refill due in 4 days: Telmisartan 40mg for Ramesh Iyer. We have raised the request automatically.', created_at: ago(3), read: true, task_id: 2 },
  { id: 5, user_id: HELPER_ID, message: 'You received a 5-star rating for "Cardiology follow-up at Manipal, Old Airport Road".', created_at: ago(1.2), read: false, task_id: 1 },
  { id: 6, user_id: HELPER_ID, message: 'Weekly payout of ₹4,318 was sent to your registered account.', created_at: ago(2), read: true, task_id: null },
]

export const WALLET = [
  { id: 1, user_id: FAMILY_ID, amount: 5000, kind: 'topup',  description: 'Wallet top-up · ₹5,000', task_id: null, created_at: ago(34) },
  { id: 2, user_id: FAMILY_ID, amount: 799,  kind: 'charge', description: 'Plumbing · kitchen tap and bathroom flush', task_id: 1, created_at: ago(29) },
  { id: 3, user_id: FAMILY_ID, amount: 249,  kind: 'charge', description: 'Medicine pickup · Telmisartan 40mg', task_id: 2, created_at: ago(22) },
  { id: 4, user_id: FAMILY_ID, amount: 299,  kind: 'charge', description: 'Electrical repairs · bedroom ceiling fan', task_id: 3, created_at: ago(15) },
  { id: 5, user_id: FAMILY_ID, amount: 2500, kind: 'topup',  description: 'Wallet top-up · ₹2,500', task_id: null, created_at: ago(9) },
  { id: 6, user_id: FAMILY_ID, amount: 349,  kind: 'charge', description: 'Bill payments · BESCOM and passbook', task_id: 5, created_at: ago(3) },
]

export const ALERTS = [
  { id: 1, user_id: FAMILY_ID, elder_name: 'Ramesh Iyer', emergency_type: 'Fall or injury', location: '12, 4th Block, Jayanagar, Bengaluru 560011', status: 'active', created_at: ago(0.006), resolved_at: null, resolved_by: null, notes: 'He is conscious but cannot stand on his own. The spare key is with Mrs. Shanthi on the ground floor.' },
  { id: 2, user_id: FAMILY_ID, elder_name: 'Lakshmi Iyer', emergency_type: 'Fever or sudden illness', location: '12, 4th Block, Jayanagar, Bengaluru 560011', status: 'resolved', created_at: ago(52), resolved_at: ago(51.9), resolved_by: HELPER_ID, notes: null },
]
