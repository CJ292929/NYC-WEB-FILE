import { FAQ } from '@/types/chat'

export const FAQS: FAQ[] = [
  // ── ABOUT PHYSICAL THERAPY ─────────────────────────────────────────────────
  {
    id: 'what-is-pt',
    category: 'About Physical Therapy',
    question: 'What is physical therapy?',
    answer:
      'Physical therapy (PT) helps restore movement, strength, and function after injury, surgery, or illness. Our licensed therapists use hands-on treatment, therapeutic exercises, and specialized techniques to reduce pain, improve mobility, and help you return to the activities you love.',
    keywords: ['what', 'is', 'physical', 'therapy', 'pt', 'definition', 'about', 'mean', 'explain'],
    suggestedActions: ['book_appointment', 'view_services'],
  },
  {
    id: 'referral-needed',
    category: 'About Physical Therapy',
    question: 'Do I need a doctor\'s referral to start PT?',
    answer:
      'No referral needed! New York State allows Direct Access to physical therapy. You can start treatment immediately without a doctor\'s prescription for up to 10 visits or 30 days — whichever comes first. After that, a physician referral may be needed depending on your insurance plan.',
    keywords: ['referral', 'doctor', 'prescription', 'need', 'require', 'direct', 'access', 'without', 'order'],
    suggestedActions: ['book_appointment'],
  },
  {
    id: 'licensed-therapists',
    category: 'About Physical Therapy',
    question: 'Are your therapists licensed and qualified?',
    answer:
      'Our team includes physical therapists, physical therapist assistants, licensed massage therapists, and a licensed acupuncturist. Each clinician\'s degrees, licenses, and certifications are listed on their profile on our Meet Our Therapists page. Our care team brings expertise in orthopedics, neurology, geriatrics, pelvic health, and more. NYC Home Rehab was founded by Dr. Jerome T. Rivera Jr., PT, DPT.',
    keywords: ['licensed', 'qualified', 'certified', 'doctor', 'dpt', 'therapist', 'team', 'credentials', 'experience', 'qualify'],
    suggestedActions: ['book_appointment', 'view_services'],
  },

  // ── APPOINTMENTS & VISITS ──────────────────────────────────────────────────
  {
    id: 'how-to-book',
    category: 'Appointments & Visits',
    question: 'How do I book an appointment?',
    answer:
      'Booking is easy! Click the "Book Appointment" button to fill out a short form with your contact info, insurance, and reason for PT. You can also call us at 347-997-0221 or email info@nychomerehab.com. We typically confirm within a few hours.',
    keywords: ['book', 'appointment', 'schedule', 'how', 'reserve', 'start', 'sign', 'register', 'get started'],
    suggestedActions: ['book_appointment', 'call_us'],
  },
  {
    id: 'how-quickly-start',
    category: 'Appointments & Visits',
    question: 'How quickly can I get started?',
    answer:
      'We work hard to get you started fast — often within 24 to 48 hours of booking. Early morning and evening appointments are available to fit around your schedule. Same-week appointments are usually available.',
    keywords: ['quickly', 'soon', 'fast', 'long', 'wait', 'availability', 'start', 'when', 'today', 'tomorrow', 'asap'],
    suggestedActions: ['book_appointment'],
  },
  {
    id: 'session-length',
    category: 'Appointments & Visits',
    question: 'How long is each PT session?',
    answer:
      'Each session typically lasts 45 to 60 minutes. Your first visit (the evaluation) may take up to 75 minutes as your therapist performs a thorough assessment and builds your personalized treatment plan.',
    keywords: ['long', 'duration', 'session', 'visit', 'minutes', 'hour', 'time', 'how long', 'length'],
    suggestedActions: ['book_appointment'],
  },
  {
    id: 'scheduling-hours',
    category: 'Appointments & Visits',
    question: 'Do you offer evening or weekend appointments?',
    answer:
      'Yes! We offer flexible scheduling including early morning appointments starting at 7 AM and evening slots until 8 PM. We\'re available Monday through Sunday — including weekends — to fit around your work and family commitments.',
    keywords: ['hours', 'evening', 'weekend', 'morning', 'schedule', 'saturday', 'sunday', 'available', 'flexible', 'night', 'early'],
    suggestedActions: ['book_appointment', 'call_us'],
  },

  // ── SERVICE AREAS & HOME VISITS ────────────────────────────────────────────
  {
    id: 'home-visits',
    category: 'Service Areas & Home Visits',
    question: 'Do you offer in-home physical therapy?',
    answer:
      'Yes — in-home PT is our specialty! Our licensed therapists travel directly to your home anywhere in the five NYC boroughs, bringing all the equipment needed for a full clinical session. You get the same quality care as a clinic, in the comfort of your own home.',
    keywords: ['home', 'visit', 'in-home', 'travel', 'come', 'house', 'apartment', 'mobile', 'house call', 'deliver', 'come to me'],
    suggestedActions: ['book_appointment', 'view_locations'],
  },
  {
    id: 'areas-served',
    category: 'Service Areas & Home Visits',
    question: 'What areas of NYC do you serve?',
    answer:
      'We serve Manhattan, Brooklyn, and Queens. Popular neighborhoods include Midtown, Astoria, Long Island City, Woodside, Sunnyside, Jackson Heights, and many more. We also have clinic locations in Midtown Manhattan (W 45th St), Woodside (67th St), and Astoria (30th Ave).',
    keywords: ['area', 'serve', 'borough', 'manhattan', 'brooklyn', 'queens', 'astoria', 'woodside', 'midtown', 'location', 'where', 'neighborhood', 'lic', 'sunnyside', 'jackson heights', 'cover'],
    suggestedActions: ['book_appointment', 'view_locations'],
  },

  // ── INSURANCE & DOCUMENTATION ──────────────────────────────────────────────
  {
    id: 'accept-medicare',
    category: 'Insurance & Documentation',
    question: 'Do you accept Medicare?',
    answer:
      'Yes, we accept Medicare Part B for both in-home and outpatient physical therapy. Medicare typically covers PT when it is medically necessary. Our team handles all Medicare paperwork and billing so you can focus on your recovery.',
    keywords: ['medicare', 'accept', 'part b', 'senior', 'government', 'coverage', 'covered', 'medicare part'],
    suggestedActions: ['book_appointment', 'call_us'],
  },
  {
    id: 'insurance-accepted',
    category: 'Insurance & Documentation',
    question: 'What insurance plans do you accept?',
    answer:
      'We accept Medicare, Medicaid, United Healthcare, Aetna, Cigna, Blue Cross Blue Shield, Humana, Emblem Health, Fidelis Care, VNS Health, MetroPlus Health, Healthfirst, and Anthem. Don\'t see yours? Call us at 347-997-0221 — we may still be able to help.',
    keywords: ['insurance', 'plan', 'accept', 'cover', 'aetna', 'united', 'cigna', 'bcbs', 'blue cross', 'medicaid', 'humana', 'emblem', 'fidelis', 'vns', 'metroplus', 'healthfirst', 'anthem', 'what insurance'],
    suggestedActions: ['call_us', 'book_appointment'],
  },
  {
    id: 'what-to-bring',
    category: 'Insurance & Documentation',
    question: 'What do I need for my first visit?',
    answer:
      'For your first visit, have your insurance card, a photo ID, any relevant medical records or imaging (X-rays, MRI reports), a list of current medications, and comfortable clothing you can move in. A physician referral is helpful but not required to start.',
    keywords: ['bring', 'need', 'first visit', 'prepare', 'require', 'documents', 'wear', 'id', 'insurance card', 'preparation', 'what to'],
    suggestedActions: ['book_appointment'],
  },
  {
    id: 'why-insurance-check-to-patient',
    category: 'Insurance & Documentation',
    question: 'Why did I receive a check from my insurance company instead of the clinic?',
    answer:
      'When we submit claims to certain commercial insurance companies, we may elect not to accept an Assignment of Benefits (AOB). This means your insurance company may issue the reimbursement directly to you, the policyholder, rather than sending it directly to our clinic. Receiving a check from your insurance company does not automatically mean you owe additional money for your treatment. See our page "Understanding Your Out-of-Network Insurance Payments" at /insurance-payments-faq.',
    keywords: ['check', 'insurance check', 'reimbursement', 'out of network', 'oon', 'aob', 'assignment of benefits', 'received', 'got', 'mail'],
    suggestedActions: ['call_us'],
  },
  {
    id: 'what-to-do-with-insurance-check',
    category: 'Insurance & Documentation',
    question: 'What should I do when I receive the insurance check?',
    answer:
      'Step 1 — Receive your insurance payment (a physical check or an electronic payment). Step 2 — Notify our billing department so we can verify the corresponding claim. Step 3 — Bring the check to our office or follow our billing department\'s instructions for transferring the applicable reimbursement. Step 4 — We will apply the payment to the corresponding treatment sessions and update your account accordingly. If you already deposited or cashed the check, please notify our billing department and we will provide instructions. Call us at 347-997-0221.',
    keywords: ['check', 'insurance check', 'reimbursement', 'deposit', 'cashed', 'what do i do', 'forward', 'remit', 'out of network', 'oon'],
    suggestedActions: ['call_us'],
  },
  {
    id: 'eob-not-a-bill',
    category: 'Insurance & Documentation',
    question: 'My insurance statement (EOB) says I owe money. Do I really owe that amount?',
    answer:
      'An Explanation of Benefits, commonly referred to as an EOB, is not a bill. It is a statement generated by your insurance company that explains how your claims were processed. The amount displayed on your EOB may not reflect payments you have already made or any lawful financial arrangements established with our clinic. Please contact our billing department before assuming you owe the amount displayed.',
    keywords: ['eob', 'what is an eob', 'what is eob', 'explanation of benefits', 'owe', 'bill', 'statement', 'amount', 'balance', 'money'],
    suggestedActions: ['call_us'],
  },

  // ── TREATMENT & CONDITIONS ─────────────────────────────────────────────────
  {
    id: 'sessions-needed',
    category: 'Treatment & Conditions',
    question: 'How many PT sessions will I need?',
    answer:
      'It depends on your condition and goals. Many patients see significant improvement in 6–12 sessions. Acute injuries may resolve in fewer visits, while chronic conditions or post-surgical recovery can require more. Your therapist will give you a personalized estimate at your evaluation.',
    keywords: ['how many', 'sessions', 'visits', 'how long', 'treatment', 'weeks', 'recover', 'duration', 'total', 'number of'],
    suggestedActions: ['book_appointment'],
  },
  {
    id: 'conditions-treated',
    category: 'Treatment & Conditions',
    question: 'What conditions do you treat?',
    answer:
      'We treat a wide range of conditions including back and neck pain, post-surgical rehabilitation, knee and hip replacement recovery, stroke and neurological conditions, balance disorders and fall prevention, pelvic floor dysfunction, sports injuries, arthritis, COPD, and more. We offer 21+ specialized services.',
    keywords: ['conditions', 'treat', 'back pain', 'knee', 'hip', 'neck', 'stroke', 'surgery', 'rehab', 'injury', 'arthritis', 'balance', 'fall', 'pelvic', 'sports', 'neurological', 'pain'],
    suggestedActions: ['view_services', 'book_appointment'],
  },
  {
    id: 'massage-therapy',
    category: 'Treatment & Conditions',
    question: 'Do you offer massage therapy?',
    answer:
      'Yes! Massage Therapy is available with Jonathan Choi, LMT, a New York State Licensed Massage Therapist with nearly two decades of experience. It\'s currently available exclusively at our Midtown Manhattan clinic on Mondays (11:00 AM – 8:00 PM) and Wednesdays (11:00 AM – 7:00 PM). Insurance coverage may be available for eligible services — benefits must be verified before treatment.',
    keywords: ['massage', 'massage therapy', 'jonathan', 'choi', 'lmt', 'licensed massage therapist', 'body work', 'deep tissue'],
    suggestedActions: ['book_appointment', 'view_services'],
  },

  // ── POLICIES ───────────────────────────────────────────────────────────────
  {
    id: 'cancellation-policy',
    category: 'Policies',
    question: 'What is your cancellation policy?',
    answer:
      'We ask for at least 24 hours notice if you need to cancel or reschedule. This allows us to offer the slot to another patient in need. We understand emergencies happen — please call us at 347-997-0221 as soon as possible and we will do our best to accommodate you.',
    keywords: ['cancel', 'reschedule', 'policy', 'fee', 'charge', 'miss', 'late', 'change', 'no show', 'cancellation'],
    suggestedActions: ['call_us', 'book_appointment'],
  },
]

export const FAQ_CATEGORIES = [
  'About Physical Therapy',
  'Appointments & Visits',
  'Service Areas & Home Visits',
  'Insurance & Documentation',
  'Treatment & Conditions',
  'Policies',
] as const

export type FAQCategory = (typeof FAQ_CATEGORIES)[number]
