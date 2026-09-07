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
    full_name: 'Sunitha Kamath',
    phone: '+91 98450 11223',
    city: 'Bengaluru',
    role: 'helper',
    bio: 'Three years supporting elderly residents in Jayanagar. Comfortable with hospital visits and wheelchair assistance.',
    languages: 'Kannada, English, Hindi',
    verification_status: 'verified',
    rating: 4.9,
    completed_count: 412,
  },
}

const TITLES: Array<[string, string, number, string]> = [
  ['Cardiology follow-up at Manipal, Old Airport Road', 'Hospital & doctor visits', 799, 'Appointment is at 11:00 with Dr. Nair. Appa uses a walking stick and will need help with the stairs at the entrance. Please photograph the prescription and the next appointment slip before leaving.'],
  ['Monthly blood-pressure medicines refill', 'Medicines & refills', 249, 'Telmisartan 40mg and the calcium tablets. The old strip is on the kitchen shelf — please check the dose against it before buying.'],
  ['Monthly ration and vegetables', 'Groceries & essentials', 299, 'Amma will give you the list. Please book the gas cylinder at the same time and photograph the bill.'],
  ['Tea and a walk in Lalbagh', 'Companionship visits', 299, 'No errand — Appa has not been out of the house in nine days. An hour is plenty. He likes the west gate entrance.'],
  ['Electricity bill and passbook update', 'Bills, bank & post office', 349, 'BESCOM bill is due on the 12th. Passbook is in the second drawer; Canara Bank, 4th Block branch.'],
  ['Kitchen tap leaking — needs a plumber', 'Home repairs & upkeep', 399, 'Please stay in the house while the work is done and settle the payment from the care wallet. Do not leave them alone in the flat.'],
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
        ? 'Reached at 10:05, checked in at 10:31. Doctor advised no change in medication. BP 128/82, weight steady. Next review in six weeks — I have added it to the calendar. Prescription and appointment slip photographed and uploaded. Dropped home at 12:40; he had lunch before I left.'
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
  { id: 2, user_id: FAMILY_ID, amount: 799,  kind: 'charge', description: 'Hospital escort · Manipal, Old Airport Road', task_id: 1, created_at: ago(29) },
  { id: 3, user_id: FAMILY_ID, amount: 249,  kind: 'charge', description: 'Medicines & refills · Telmisartan 40mg', task_id: 2, created_at: ago(22) },
  { id: 4, user_id: FAMILY_ID, amount: 299,  kind: 'charge', description: 'Groceries & essentials · monthly ration', task_id: 3, created_at: ago(15) },
  { id: 5, user_id: FAMILY_ID, amount: 2500, kind: 'topup',  description: 'Wallet top-up · ₹2,500', task_id: null, created_at: ago(9) },
  { id: 6, user_id: FAMILY_ID, amount: 349,  kind: 'charge', description: 'Bills, bank & post office', task_id: 5, created_at: ago(3) },
]

export const ALERTS = [
  { id: 1, user_id: FAMILY_ID, elder_name: 'Ramesh Iyer', emergency_type: 'Fall or injury', location: '12, 4th Block, Jayanagar, Bengaluru 560011', status: 'active', created_at: ago(0.006), resolved_at: null, resolved_by: null, notes: 'He is conscious but cannot stand on his own. The spare key is with Mrs. Shanthi on the ground floor.' },
  { id: 2, user_id: FAMILY_ID, elder_name: 'Lakshmi Iyer', emergency_type: 'Fever or sudden illness', location: '12, 4th Block, Jayanagar, Bengaluru 560011', status: 'resolved', created_at: ago(52), resolved_at: ago(51.9), resolved_by: HELPER_ID, notes: null },
]
