export const CATEGORIES = [
  'Therapy Programs',
  'Manual Techniques',
  'Specialized Treatments',
  'Training & Assessment',
] as const

export type Category = (typeof CATEGORIES)[number]

export interface ServiceFAQ {
  question: string
  answer: string
}

export interface Service {
  slug: string
  name: string
  category: Category
  image: string
  shortDescription: string
  fullDescription: string[]
  benefits: string[]
  whoIsItFor: string[]
  duration: string
  faqs: ServiceFAQ[]
  relatedServices: string[]
  /** When set, renders a prominent location-restriction notice on the service page. */
  clinicNote?: string
  /** When set, overrides the default "Medicare & Most Plans" insurance line with this note. */
  insuranceNote?: string
  /** Provider slugs (from THERAPISTS) associated with this service. */
  providers?: string[]
  /** Optional SEO overrides. Falls back to `${name} | NYC Home Rehab Physical Therapy` / shortDescription. */
  metaTitle?: string
  metaDescription?: string
}

export const SERVICES: Service[] = [
  // ─── THERAPY PROGRAMS ──────────────────────────────────────────────────────
  {
    slug: 'pelvic-floor-vitality-program',
    name: 'Pelvic Floor Vitality Program',
    category: 'Therapy Programs',
    image: '/images/services/pelvic-floor-vitality.jpeg',
    shortDescription:
      'Specialized exercises and manual techniques to strengthen, rehabilitate, and restore pelvic floor function.',
    fullDescription: [
      'The Pelvic Floor Vitality Program is a comprehensive, evidence-based rehabilitation program designed to address dysfunction of the pelvic floor muscles — the group of muscles that support the bladder, bowel, and uterus. Our licensed physical therapists conduct a thorough internal and external assessment to identify muscular imbalances, weakness, or hypertonicity.',
      'Treatment includes a combination of manual therapy, biofeedback, therapeutic exercises, and patient education. We tailor every session to your unique presentation, whether you are recovering from childbirth, managing urinary incontinence, or experiencing pelvic pain.',
      'Sessions are conducted in the comfort and privacy of your own home. Our therapists are specially trained in pelvic health and approach every session with sensitivity, professionalism, and respect.',
    ],
    benefits: [
      'Reduces or eliminates urinary and fecal incontinence',
      'Relieves pelvic pain and pressure',
      'Supports postpartum recovery and return to activity',
      'Improves sexual function and comfort',
      'Enhances core stability and overall functional strength',
      'Reduces symptoms of pelvic organ prolapse',
    ],
    whoIsItFor: [
      'Women recovering from childbirth (vaginal or C-section)',
      'Individuals with urinary or fecal incontinence',
      'Men and women experiencing pelvic pain',
      'Patients before or after pelvic surgery',
      'Athletes with pelvic floor dysfunction',
    ],
    duration: '45–60 minutes',
    faqs: [
      {
        question: 'Is pelvic floor therapy uncomfortable?',
        answer:
          'Your therapist will always communicate clearly and prioritize your comfort. Assessments are gentle and can be modified based on your pain levels and preferences.',
      },
      {
        question: 'How many sessions will I need?',
        answer:
          'Most patients see significant improvement in 6–12 sessions. The exact number depends on the severity of your condition and how quickly you respond to treatment.',
      },
      {
        question: 'Does insurance cover pelvic floor therapy?',
        answer:
          'Many insurance plans, including Medicare, cover pelvic floor physical therapy when medically necessary. We can help verify your benefits before your first session.',
      },
    ],
    relatedServices: [
      'therapeutic-exercise-programs',
      'manual-therapy',
      'comprehensive-pt-evaluation',
    ],
  },
  {
    slug: 'home-exercise-program',
    name: 'Home Exercise Program (HEP)',
    category: 'Therapy Programs',
    image: '/images/services/home-exercise-program.jpeg',
    shortDescription:
      'Customized exercise plans designed for you to perform independently between sessions, accelerating your recovery.',
    fullDescription: [
      'A Home Exercise Program (HEP) is a personalized set of exercises created by your physical therapist to complement your in-session treatment. These programs bridge the gap between appointments, ensuring you make continuous progress toward your recovery goals.',
      'Your therapist will select exercises based on your diagnosis, functional limitations, strength level, and daily schedule. Programs are designed to be achievable in 15–30 minutes and can be done with minimal or no equipment.',
      'We use easy-to-follow written instructions and video demonstrations so you can perform every exercise with correct form and confidence. Your program is updated regularly as you progress.',
    ],
    benefits: [
      'Accelerates recovery between therapy sessions',
      'Builds long-term strength and mobility',
      'Reduces risk of re-injury',
      'Empowers you to take control of your recovery',
      'Adaptable to your home environment with minimal equipment',
    ],
    whoIsItFor: [
      'All patients undergoing physical therapy',
      'Individuals managing chronic pain or stiffness',
      'Post-surgical patients in recovery',
      'Athletes returning to sport',
    ],
    duration: '15–30 minutes (independent)',
    faqs: [
      {
        question: 'Do I need special equipment?',
        answer:
          'Most HEP exercises use body weight or simple items like resistance bands. Your therapist will work with what you have available at home.',
      },
      {
        question: 'What if an exercise causes pain?',
        answer:
          'Stop the exercise and contact your therapist. Mild discomfort is sometimes expected, but sharp or worsening pain is a signal to pause and reassess.',
      },
    ],
    relatedServices: [
      'therapeutic-exercise-programs',
      'functional-mobility-training',
      'comprehensive-pt-evaluation',
    ],
  },
  {
    slug: 'therapeutic-exercise-programs',
    name: 'Therapeutic Exercise Programs',
    category: 'Therapy Programs',
    image: '/images/services/therapeutic-exercise.jpeg',
    shortDescription:
      'Evidence-based exercise programs designed to restore strength, flexibility, endurance, and functional movement.',
    fullDescription: [
      'Therapeutic exercise is the cornerstone of physical therapy rehabilitation. Our therapists design progressive, goal-oriented exercise programs that address specific impairments such as muscle weakness, limited range of motion, poor endurance, or balance deficits.',
      'Programs are grounded in current clinical evidence and tailored to your diagnosis, fitness level, and personal goals — whether that means returning to work, resuming a sport, or simply climbing stairs without pain.',
      'Each session includes supervised exercise with real-time feedback and form correction. As you improve, your program is progressively advanced to keep challenging you and ensuring continued gains.',
    ],
    benefits: [
      'Improves strength, flexibility, and endurance',
      'Restores functional movement patterns',
      'Reduces pain and inflammation',
      'Prevents future injury through neuromuscular re-education',
      'Supports weight management and cardiovascular health',
      'Enhances mental wellbeing and energy levels',
    ],
    whoIsItFor: [
      'Patients recovering from injury or surgery',
      'Individuals with chronic musculoskeletal conditions',
      'Older adults seeking to maintain independence',
      'Athletes returning to sport',
      'Anyone wanting to improve overall physical function',
    ],
    duration: '45–60 minutes',
    faqs: [
      {
        question: 'Is therapeutic exercise the same as going to the gym?',
        answer:
          'Not exactly. Therapeutic exercise is highly specific to your condition and supervised by a licensed therapist who monitors your form, safety, and progression.',
      },
      {
        question: 'How do I know the exercises are working?',
        answer:
          'Your therapist will track measurable outcomes like range of motion, strength tests, and functional performance at regular intervals to confirm your progress.',
      },
    ],
    relatedServices: [
      'home-exercise-program',
      'functional-mobility-training',
      'post-surgical-rehabilitation',
    ],
  },
  {
    slug: 'neurological-rehabilitation',
    name: 'Neurological Rehabilitation',
    category: 'Therapy Programs',
    image: '/images/services/neurological-rehabilitation.jpeg',
    shortDescription:
      'Specialized therapy for stroke, Parkinson\'s, MS, and other neurological conditions to restore movement, balance, and independence.',
    fullDescription: [
      'Neurological rehabilitation addresses the motor, sensory, and functional deficits caused by conditions affecting the brain, spinal cord, or peripheral nervous system. Our therapists are experienced in treating stroke, Parkinson\'s disease, multiple sclerosis, traumatic brain injury, spinal cord injury, and other neurological disorders.',
      'Treatment combines task-specific training, gait retraining, balance and coordination exercises, and neuromuscular re-education. We apply principles of neuroplasticity — the brain\'s ability to rewire itself — to help patients relearn movements and regain lost function.',
      'In-home therapy is especially beneficial for neurological patients, as it allows us to work in the exact environment where daily activities occur, making carry-over of skills immediate and practical.',
    ],
    benefits: [
      'Improves walking ability and safety',
      'Reduces fall risk in neurological patients',
      'Restores arm and hand function after stroke',
      'Addresses spasticity and abnormal muscle tone',
      'Enhances speech and swallowing when coordinated with SLP',
      'Supports caregiver training for safe home management',
    ],
    whoIsItFor: [
      'Stroke survivors at any stage of recovery',
      'Patients with Parkinson\'s disease or multiple sclerosis',
      'Individuals with traumatic brain injury',
      'Patients with spinal cord injuries',
      'Those recovering from Guillain-Barré or peripheral neuropathy',
    ],
    duration: '60 minutes',
    faqs: [
      {
        question: 'Is it too late to benefit from neuro rehab years after my stroke?',
        answer:
          'No. While early intervention produces the best outcomes, neuroplasticity allows for meaningful recovery even years after a neurological event with the right therapy.',
      },
      {
        question: 'Will therapy help my Parkinson\'s disease progress more slowly?',
        answer:
          'Exercise and physical therapy are among the strongest evidence-based interventions for managing Parkinson\'s symptoms and slowing functional decline.',
      },
    ],
    relatedServices: [
      'balance-fall-prevention-training',
      'gait-mobility-training',
      'therapeutic-exercise-programs',
    ],
  },
  {
    slug: 'post-surgical-rehabilitation',
    name: 'Post-Surgical Rehabilitation',
    category: 'Therapy Programs',
    image: '/images/services/post-surgical-rehabilitation.jpeg',
    shortDescription:
      'Structured recovery programs after orthopedic or other surgeries to restore strength, mobility, and full function.',
    fullDescription: [
      'Post-surgical rehabilitation is a critical phase of your recovery. Our therapists follow evidence-based, surgeon-approved protocols to ensure you regain full strength and range of motion while protecting the surgical repair.',
      'We work closely with your surgical team and tailor your rehabilitation timeline to your specific procedure — whether it\'sa total knee replacement, rotator cuff repair, spinal fusion, or any other surgery. Treatment begins as early as the day after surgery in many cases.',
      'In-home therapy after surgery eliminates the need to travel during the early, most vulnerable recovery phase. Your therapist comes to you, providing hands-on treatment and progressing your exercises safely in your own environment.',
    ],
    benefits: [
      'Reduces swelling, pain, and scar tissue formation',
      'Restores range of motion faster than rest alone',
      'Prevents complications like DVT and joint stiffness',
      'Rebuilds muscle strength progressively and safely',
      'Reduces risk of re-injury or surgical complications',
      'Shortens overall recovery timeline',
    ],
    whoIsItFor: [
      'Patients after total knee or hip replacement',
      'Those recovering from rotator cuff or shoulder surgery',
      'Spinal fusion or laminectomy patients',
      'ACL, meniscus, or other orthopedic surgery patients',
      'Post-cardiac or thoracic surgery patients requiring mobility work',
    ],
    duration: '45–60 minutes',
    faqs: [
      {
        question: 'When can I start physical therapy after surgery?',
        answer:
          'Many surgeons recommend starting PT within 24–72 hours of surgery for certain procedures. We coordinate directly with your surgical team to begin at the right time for your protocol.',
      },
      {
        question: 'Do I need a referral from my surgeon?',
        answer:
          'In New York State, you can see a physical therapist directly without a referral (direct access). However, we do communicate with your surgeon to align on your rehabilitation plan.',
      },
    ],
    relatedServices: [
      'therapeutic-exercise-programs',
      'manual-therapy',
      'pain-management-therapy',
    ],
  },

  {
    slug: 'pelvic-floor-therapy',
    name: 'Pelvic Floor Therapy',
    category: 'Specialized Treatments',
    image: '/images/services/pelvic-floor-vitality.jpeg',
    clinicNote:
      'Pelvic Floor Therapy is available exclusively at our Midtown Manhattan clinic (25 W 45th St, Suite 507). It is not offered at our Woodside or Astoria / Long Island City locations, or through Brooklyn in-home services.',
    shortDescription:
      'Specialized therapy to improve pelvic health, reduce pain, restore bladder and bowel function, strengthen pelvic floor muscles, and support recovery before and after pregnancy or surgery.',
    fullDescription: [
      'Pelvic Floor Therapy at NYC Home Rehab helps patients improve pelvic health, reduce pain, restore bladder and bowel function, strengthen pelvic floor muscles, and support recovery before and after pregnancy or surgery. Our specialized therapists provide personalized treatment plans in a comfortable and professional environment.',
      'Pelvic floor dysfunction can present as urinary or fecal incontinence, pelvic pain, painful intercourse, prolapse symptoms, or difficulty with bowel movements. These conditions are common yet frequently undertreated — pelvic floor physical therapy offers a highly effective, non-surgical solution backed by strong clinical evidence.',
      'Treatment includes a thorough internal and external assessment, manual therapy, biofeedback training, progressive therapeutic exercises, and patient education. Every treatment plan is fully individualized to your unique condition, goals, and comfort level. Sessions are conducted in a private, professional setting at our Midtown Manhattan clinic.',
    ],
    benefits: [
      'Reduces or eliminates urinary and fecal incontinence',
      'Relieves chronic pelvic pain and pressure',
      'Supports pre- and postnatal recovery',
      'Improves sexual function and reduces painful intercourse',
      'Strengthens and coordinates pelvic floor muscles',
      'Addresses symptoms of pelvic organ prolapse',
      'Non-surgical, drug-free approach to pelvic health',
    ],
    whoIsItFor: [
      'Women recovering from childbirth (vaginal or C-section)',
      'Individuals experiencing urinary or fecal incontinence',
      'Patients with chronic pelvic pain or endometriosis',
      'Those preparing for or recovering from pelvic surgery',
      'Men post-prostatectomy managing incontinence',
      'Women experiencing painful intercourse',
      'Athletes with pelvic floor dysfunction',
    ],
    duration: '45–60 minutes',
    faqs: [
      {
        question: 'Is pelvic floor therapy uncomfortable?',
        answer:
          'Your therapist always communicates clearly and prioritizes your comfort. Assessments and treatments are gentle and can be fully modified based on your pain levels and preferences at every step.',
      },
      {
        question: 'How many sessions will I need?',
        answer:
          'Most patients see significant improvement in 6–12 sessions, depending on the severity of their condition. Your therapist will provide a realistic timeline at your initial evaluation.',
      },
      {
        question: 'Does insurance cover pelvic floor therapy?',
        answer:
          'Many insurance plans, including Medicare, cover pelvic floor physical therapy when medically necessary. We can verify your specific benefits before your first session.',
      },
      {
        question: 'Why is this service only available at Midtown Manhattan?',
        answer:
          'Pelvic floor therapy requires a private clinical setting and specialized equipment. Our Midtown Manhattan clinic is fully equipped and staffed for this service. We are evaluating expanding access to additional locations in the future.',
      },
    ],
    relatedServices: [
      'pelvic-floor-vitality-program',
      'manual-therapy',
      'therapeutic-exercise-programs',
    ],
  },

  // ─── MANUAL TECHNIQUES ─────────────────────────────────────────────────────
  {
    slug: 'active-release-technique',
    name: 'Active Release Technique',
    category: 'Manual Techniques',
    image: '/images/services/active-release-technique.jpeg',
    shortDescription:
      'Patented soft tissue therapy that breaks down scar tissue, relieves tension, and restores full range of motion.',
    fullDescription: [
      'Active Release Technique (ART) is a patented, state-of-the-art soft tissue system that treats problems with muscles, tendons, ligaments, fascia, and nerves. Conditions treated include headaches, back pain, carpal tunnel syndrome, shin splints, shoulder pain, sciatica, plantar fasciitis, knee problems, and tennis elbow.',
      'ART uses over 500 specific treatment protocols. Your therapist uses their hands to evaluate the texture, tightness, and movement of muscles, fascia, tendons, ligaments, and nerves. Abnormal tissues are treated by combining precisely directed tension with very specific patient movements.',
      'Many patients experience dramatic improvement after just 3–6 sessions, particularly for overuse injuries and cumulative trauma disorders.',
    ],
    benefits: [
      'Rapidly eliminates pain and stiffness from overuse injuries',
      'Breaks down adhesions and scar tissue',
      'Restores full range of motion',
      'Treats nerve entrapments and carpal tunnel syndrome',
      'Effective for repetitive strain injuries',
      'Speeds return to sport and work',
    ],
    whoIsItFor: [
      'Athletes with overuse or repetitive strain injuries',
      'Office workers with neck, shoulder, or wrist pain',
      'Patients with carpal tunnel syndrome or tennis elbow',
      'Anyone with chronic soft tissue pain or restricted movement',
    ],
    duration: '30–45 minutes',
    faqs: [
      {
        question: 'Is ART painful?',
        answer:
          'Treatment can feel like a "good hurt" — you may feel some discomfort as adhesions are released, but most patients report immediate relief of tension and improved movement after each session.',
      },
      {
        question: 'How is ART different from regular massage?',
        answer:
          'ART is a precise, movement-based technique targeting specific soft tissue pathology. It is not relaxation massage — it is a clinical treatment with specific treatment protocols for specific conditions.',
      },
    ],
    relatedServices: ['manual-therapy', 'myofascial-release', 'graston-iastm'],
  },
  {
    slug: 'adjustments',
    name: 'Adjustments',
    category: 'Manual Techniques',
    image: '/images/services/adjustments.jpeg',
    shortDescription:
      'Precise joint manipulation techniques to restore alignment, reduce pain, and improve mobility.',
    fullDescription: [
      'Joint adjustments involve high-velocity, low-amplitude (HVLA) thrusts applied to specific spinal or peripheral joints to restore normal joint mechanics. Our trained physical therapists are qualified to perform adjustments as part of a comprehensive rehabilitation plan.',
      'Adjustments are particularly effective for joint restrictions that cause pain and limit movement — such as cervical (neck) stiffness, thoracic back pain, or lumbar stiffness. The characteristic popping sound you may hear is gas being released from the joint, which is harmless.',
      'Unlike chiropractic adjustments alone, our approach integrates manipulation with therapeutic exercise and soft tissue work for lasting results rather than temporary relief.',
    ],
    benefits: [
      'Immediately improves joint mobility and range of motion',
      'Reduces pain by releasing pressure on joint structures',
      'Restores normal spinal mechanics',
      'Reduces muscle guarding and spasm around restricted joints',
      'Effective for acute and chronic back/neck pain',
    ],
    whoIsItFor: [
      'Patients with acute or chronic spinal pain',
      'Individuals with joint stiffness or mobility restrictions',
      'Those who have not responded to other conservative treatments',
      'Patients with facet joint syndrome or zygapophyseal joint dysfunction',
    ],
    duration: '30–45 minutes',
    faqs: [
      {
        question: 'Is it safe to get adjustments from a physical therapist?',
        answer:
          'Yes. Physical therapists who perform manipulation undergo advanced training and always conduct a thorough evaluation beforehand to screen for any contraindications.',
      },
      {
        question: 'Will one adjustment fix my problem?',
        answer:
          'A single adjustment often provides significant relief, but lasting improvement typically requires a course of treatment that includes exercise and mobility work alongside manipulation.',
      },
    ],
    relatedServices: [
      'spinal-manipulation-mobilization',
      'manual-therapy',
      'spinal-decompression-traction',
    ],
  },
  {
    slug: 'manual-therapy',
    name: 'Manual Therapy',
    category: 'Manual Techniques',
    image: '/images/services/manual-therapy.jpeg',
    shortDescription:
      'Hands-on techniques including joint mobilization and soft tissue work to reduce pain and restore mobility.',
    fullDescription: [
      'Manual therapy is a specialized form of physical therapy delivered with the therapist\'s hands rather than machines or devices. It includes joint mobilization, joint manipulation, soft tissue mobilization, and neural mobilization techniques.',
      'Our therapists use manual therapy to assess and treat joint restrictions, muscle tightness, and nerve mobility deficits that contribute to pain and limited movement. It is an integral part of most physical therapy treatment plans.',
      'Manual therapy is particularly effective when combined with therapeutic exercise, providing both immediate pain relief and long-term functional improvements.',
    ],
    benefits: [
      'Reduces pain and muscle tension immediately',
      'Improves joint mobility and range of motion',
      'Addresses neural mobility restrictions',
      'Reduces scar tissue and fascial restrictions',
      'Improves circulation and tissue healing',
      'Complements active exercise for lasting results',
    ],
    whoIsItFor: [
      'Patients with joint stiffness or restricted mobility',
      'Individuals with muscle tension or trigger points',
      'Those recovering from injury or surgery',
      'Anyone with acute or chronic musculoskeletal pain',
    ],
    duration: '30–45 minutes',
    faqs: [
      {
        question: 'Is manual therapy covered by insurance?',
        answer:
          'Manual therapy performed by a licensed physical therapist is typically covered by most major insurance plans, including Medicare, when medically indicated.',
      },
      {
        question: 'How often will I need manual therapy?',
        answer:
          'Frequency depends on your condition. Many patients benefit from 1–2 sessions per week initially, tapering as their condition improves and they gain independence with their exercise program.',
      },
    ],
    relatedServices: [
      'active-release-technique',
      'myofascial-release',
      'adjustments',
    ],
  },
  {
    slug: 'medical-massage',
    name: 'Medical Massage',
    category: 'Manual Techniques',
    image: '/images/services/medical-massage.jpeg',
    shortDescription:
      'Therapeutic massage targeting specific injuries and medical conditions to promote healing and relieve pain.',
    fullDescription: [
      'Medical massage differs from relaxation massage in that it is outcome-based and specifically targeted to a patient\'s diagnosis. Our therapists use medical massage as part of a comprehensive treatment plan to address pain, muscle spasm, edema, scar tissue, and restricted mobility.',
      'Techniques used include deep tissue massage, trigger point therapy, lymphatic drainage, cross-fiber friction, and myofascial release. Sessions are always focused on a specific clinical goal rather than general relaxation.',
      'Medical massage is particularly effective as an adjunct to exercise therapy and joint mobilization — it prepares tissues for movement and enhances the effectiveness of other interventions.',
    ],
    benefits: [
      'Relieves muscle tension, spasm, and trigger points',
      'Reduces localized pain and inflammation',
      'Improves circulation and lymphatic drainage',
      'Breaks down scar tissue from injury or surgery',
      'Reduces stress and promotes the relaxation response',
      'Improves tissue flexibility before exercise',
    ],
    whoIsItFor: [
      'Patients with muscle spasms or chronic tension',
      'Individuals recovering from injury or surgery',
      'Those with edema or lymphedema',
      'Patients experiencing stress-related muscle tension',
    ],
    duration: '30–60 minutes',
    faqs: [
      {
        question: 'Is medical massage the same as a spa massage?',
        answer:
          'No. Medical massage is clinically directed, targeting specific conditions with measurable outcomes. It is performed by a licensed physical therapist as part of a treatment protocol.',
      },
    ],
    relatedServices: ['myofascial-release', 'manual-therapy', 'massage-therapy'],
  },
  {
    slug: 'massage-therapy',
    name: 'Massage Therapy',
    category: 'Manual Techniques',
    image: '/images/services/medical-massage.jpeg',
    clinicNote:
      'Massage Therapy with Jonathan Choi, LMT is available exclusively at our Midtown Manhattan clinic (25 W 45th St, Suite 507), Monday 11:00 AM – 8:00 PM and Wednesday 11:00 AM – 7:00 PM. It is not currently offered at our Woodside or Astoria / Long Island City locations, or through Brooklyn in-home services.',
    insuranceNote:
      'Insurance coverage may be available for eligible services. Coverage and benefits vary by plan and must be verified before treatment. Please contact our office or your insurance provider to confirm your benefits and eligibility.',
    providers: ['jonathan-choi'],
    metaTitle: 'Massage Therapy NYC | Licensed Massage Therapist Midtown Manhattan',
    metaDescription:
      'Clinical and therapeutic massage therapy with Jonathan Choi, LMT, at NYC Home Rehab in Midtown Manhattan. Supports recovery, mobility, and pain management. Mondays & Wednesdays.',
    shortDescription:
      'Clinical and therapeutic massage designed to support recovery, reduce muscle tension, improve mobility, and complement your rehabilitation plan.',
    fullDescription: [
      'Massage Therapy at NYC Home Rehab Physical Therapy is provided by Jonathan Choi, a New York State Licensed Massage Therapist with nearly two decades of experience in clinical massage therapy, injury recovery, pain management, and wellness.',
      'Jonathan has worked alongside physical therapists, chiropractors, acupuncturists, physicians, and fitness professionals, helping patients manage pain, improve mobility, and recover from sports injuries, work-related injuries, surgery, and other musculoskeletal conditions. His approach is individualized and focused on each patient\'s specific needs and goals.',
      'Massage therapy sessions are designed to work alongside your physical therapy plan of care — supporting recovery, reducing muscle tension, improving mobility, and helping you return to the activities you enjoy.',
    ],
    benefits: [
      'Helps reduce muscle tension and tightness',
      'Supports improved mobility and range of motion',
      'May support recovery from sports and work-related injuries',
      'Complements pain management as part of a broader treatment plan',
      'Supports post-surgical recovery where appropriate',
      'Individualized treatment focused on your specific goals',
    ],
    whoIsItFor: [
      'Patients recovering from sports or work-related injuries',
      'Individuals managing muscle tension or chronic tightness',
      'Patients supporting a post-surgical recovery plan, where appropriate',
      'Anyone looking to complement their physical therapy with clinical massage',
      'Individuals interested in wellness-focused massage as part of ongoing care',
    ],
    duration: '30–60 minutes',
    faqs: [
      {
        question: 'Who provides massage therapy at NYC Home Rehab?',
        answer:
          'Massage Therapy is provided by Jonathan Choi, LMT, a New York State Licensed Massage Therapist with nearly two decades of clinical experience, available at our Midtown Manhattan clinic on Mondays (11:00 AM – 8:00 PM) and Wednesdays (11:00 AM – 7:00 PM).',
      },
      {
        question: 'Where is massage therapy available?',
        answer:
          'Massage Therapy with Jonathan Choi is currently available exclusively at our Midtown Manhattan clinic. It is not offered at our Woodside or Astoria / Long Island City locations at this time.',
      },
      {
        question: 'Does insurance cover massage therapy?',
        answer:
          'Insurance coverage may be available for eligible services, but coverage and benefits vary by plan and must be verified before treatment. Please contact our office or your insurance provider to confirm your benefits and eligibility.',
      },
      {
        question: 'Is massage therapy the same as medical massage performed by a physical therapist?',
        answer:
          'They are related but distinct services. Medical massage is performed by a licensed physical therapist as part of a clinical treatment protocol. Massage Therapy is performed by Jonathan Choi, our Licensed Massage Therapist, and is designed to complement your overall rehabilitation and wellness plan.',
      },
    ],
    relatedServices: ['medical-massage', 'myofascial-release', 'manual-therapy'],
  },
  {
    slug: 'myofascial-release',
    name: 'Myofascial Release',
    category: 'Manual Techniques',
    image: '/images/services/myofascial-release.jpeg',
    shortDescription:
      'Gentle sustained pressure to release myofascial restrictions and eliminate pain throughout the body.',
    fullDescription: [
      'Myofascial Release (MFR) is a safe and very effective hands-on technique that involves applying gentle sustained pressure into the myofascial connective tissue restrictions to eliminate pain and restore motion. Fascia is a continuous web of connective tissue that surrounds every muscle, bone, nerve, and organ in the body.',
      'Trauma, inflammation, or posture can cause the fascia to become restricted, creating tension and pain throughout the body — often in areas far from the original injury. MFR addresses these restrictions at their source rather than just treating symptoms.',
      'Unlike deeper massage techniques, MFR uses gentle pressure held for 90–120 seconds, allowing the tissue to soften and release naturally. Patients often describe a warmth, melting sensation, and immediate relief from chronic pain patterns.',
    ],
    benefits: [
      'Releases chronic pain patterns held in the fascial system',
      'Improves posture and structural alignment',
      'Reduces headaches caused by craniosacral restrictions',
      'Addresses scar tissue from old injuries and surgeries',
      'Restores full-body mobility and ease of movement',
      'Effective for fibromyalgia and chronic pain syndromes',
    ],
    whoIsItFor: [
      'Patients with chronic pain that hasn\'t responded to other treatments',
      'Individuals with fibromyalgia or widespread body pain',
      'Patients with scar tissue from surgery or injury',
      'Those with postural imbalances and structural tension',
      'Athletes seeking peak performance and injury prevention',
    ],
    duration: '45–60 minutes',
    faqs: [
      {
        question: 'How is MFR different from regular massage?',
        answer:
          'MFR uses gentle, sustained pressure (not sliding strokes) held for extended periods to allow the fascia to release. It is specifically targeting fascial restrictions in the connective tissue system.',
      },
      {
        question: 'Will I feel sore after myofascial release?',
        answer:
          'Some patients feel mild soreness for 24–48 hours after treatment, similar to after a workout. This is normal and indicates tissue changes are occurring. Most feel significant relief and improved mobility.',
      },
    ],
    relatedServices: ['manual-therapy', 'active-release-technique', 'medical-massage'],
  },
  {
    slug: 'graston-iastm',
    name: 'Graston / IASTM',
    category: 'Manual Techniques',
    image: '/images/services/graston-iastm.jpeg',
    shortDescription:
      'Instrument-assisted soft tissue mobilization to detect and treat fascial restrictions and chronic soft tissue conditions.',
    fullDescription: [
      'Graston Technique® and Instrument-Assisted Soft Tissue Mobilization (IASTM) use specially designed stainless steel instruments to detect and treat fascial restrictions and areas of scar tissue. The instruments amplify the clinician\'s sense of feel, allowing precise identification of adhesions that are difficult to detect by hand alone.',
      'The controlled microtrauma induced by the instruments stimulates a local inflammatory healing response, activating the body\'s natural repair process to break down and remodel scar tissue into healthy, organized collagen.',
      'IASTM is particularly effective for chronic conditions, overuse injuries, and post-surgical scars. Many patients experience significant improvement in 3–6 sessions.',
    ],
    benefits: [
      'Breaks down chronic scar tissue and adhesions',
      'Reduces pain and inflammation in chronic conditions',
      'Improves range of motion in restricted areas',
      'Stimulates tissue healing at a cellular level',
      'Effective for conditions unresponsive to other manual techniques',
      'Faster recovery than traditional massage for soft tissue injuries',
    ],
    whoIsItFor: [
      'Patients with chronic tendinopathy (Achilles, patellar, rotator cuff)',
      'Those with post-surgical scars or adhesions',
      'Individuals with IT band syndrome, plantar fasciitis, or carpal tunnel',
      'Athletes with overuse injuries',
    ],
    duration: '30–45 minutes',
    faqs: [
      {
        question: 'Is Graston technique painful?',
        answer:
          'The treatment can feel like a scraping sensation with some discomfort during the session. However, most patients tolerate it well and find the immediate improvement in mobility worth it.',
      },
      {
        question: 'Will I get bruising after IASTM?',
        answer:
          'Some petechiae (small red spots) or mild bruising is possible and is a normal result of the treatment. This typically resolves within a few days.',
      },
    ],
    relatedServices: ['active-release-technique', 'myofascial-release', 'manual-therapy'],
  },
  {
    slug: 'spinal-manipulation-mobilization',
    name: 'Spinal Manipulation / Mobilization',
    category: 'Manual Techniques',
    image: '/images/services/spinal-manipulation.jpeg',
    shortDescription:
      'Skilled manual techniques to restore spinal joint mobility, reduce pain, and improve overall spinal function.',
    fullDescription: [
      'Spinal manipulation and mobilization are manual therapy techniques that apply controlled force to the spine to restore normal joint mechanics, reduce pain, and improve mobility. Manipulation uses a high-velocity thrust, while mobilization uses slower, gentler movements to achieve similar goals.',
      'Our therapists select the most appropriate technique based on your specific presentation, age, bone density, and comfort level. Both techniques are highly effective for acute and chronic spinal pain when combined with a comprehensive rehabilitation program.',
      'Current evidence strongly supports spinal manipulation for low back pain, neck pain, and headaches, making it a first-line treatment recommendation by major clinical guidelines.',
    ],
    benefits: [
      'Rapid pain relief for acute back and neck pain',
      'Restores normal spinal joint mechanics',
      'Reduces facet joint restriction and muscle guarding',
      'Improves overall spinal range of motion',
      'Reduces headaches of cervicogenic origin',
      'Evidence-based first-line treatment for low back pain',
    ],
    whoIsItFor: [
      'Patients with acute or chronic low back pain',
      'Individuals with neck pain or stiffness',
      'Those with cervicogenic headaches',
      'Patients with facet joint syndrome or joint restriction',
    ],
    duration: '30–45 minutes',
    faqs: [
      {
        question: 'Is spinal manipulation safe?',
        answer:
          'When performed by a trained physical therapist after appropriate screening, spinal manipulation is very safe. Serious adverse events are extremely rare.',
      },
      {
        question: 'What does the popping sound mean?',
        answer:
          'The popping or cracking sound during manipulation is a harmless release of gas (nitrogen) from the joint fluid — similar to cracking your knuckles. It is not bone cracking.',
      },
    ],
    relatedServices: ['adjustments', 'manual-therapy', 'spinal-decompression-traction'],
  },

  // ─── SPECIALIZED TREATMENTS ────────────────────────────────────────────────
  {
    slug: 'ultrasound-therapy',
    name: 'Ultrasound Therapy',
    category: 'Specialized Treatments',
    image: '/images/services/ultrasound-therapy.jpeg',
    shortDescription:
      'Deep tissue heating using sound waves to reduce inflammation, relieve pain, and accelerate tissue repair.',
    fullDescription: [
      'Therapeutic ultrasound uses high-frequency sound waves to penetrate soft tissue, producing both thermal and non-thermal effects. The thermal effect heats deep tissues to improve extensibility and circulation, while the non-thermal (cavitation) effect accelerates tissue healing at a cellular level.',
      'Ultrasound is particularly effective for treating deep soft tissue injuries such as muscle strains, tendinopathies, bursitis, and scar tissue. The treatment is non-invasive and painless — patients typically feel a gentle warmth during application.',
      'Our therapists use diagnostic protocols to determine the appropriate frequency, intensity, and duration for your specific condition, maximizing therapeutic benefit.',
    ],
    benefits: [
      'Penetrates deep tissue beyond the reach of surface heat',
      'Reduces inflammation and muscle spasm',
      'Accelerates healing of soft tissue injuries',
      'Improves tissue extensibility before stretching and exercise',
      'Non-invasive and well-tolerated',
      'Effective for calcific tendinitis and bursitis',
    ],
    whoIsItFor: [
      'Patients with tendinopathy or bursitis',
      'Individuals with deep muscle strains or contusions',
      'Those with scar tissue from surgery or injury',
      'Patients with joint contractures needing tissue heating',
    ],
    duration: '15–30 minutes (combined with other treatments)',
    faqs: [
      {
        question: 'Will I feel the ultrasound working?',
        answer:
          'You may feel a gentle warmth or tingling during the treatment. The non-thermal effects are imperceptible but equally important for tissue healing.',
      },
    ],
    relatedServices: ['pain-management-therapy', 'manual-therapy', 'therapeutic-exercise-programs'],
  },
  {
    slug: 'spinal-decompression-traction',
    name: 'Spinal Decompression / Traction',
    category: 'Specialized Treatments',
    image: '/images/services/spinal-decompression.jpeg',
    shortDescription:
      'Mechanical therapy to relieve pressure on spinal discs and nerve roots, treating herniated discs and sciatica.',
    fullDescription: [
      'Spinal decompression therapy uses mechanical traction to gently stretch the spine, creating negative intradiscal pressure that draws herniated disc material back toward the center and promotes healing. It is an effective non-surgical treatment for disc herniations, sciatica, degenerative disc disease, and spinal stenosis.',
      'Treatment is delivered using a specialized traction device or manual techniques by your therapist. The forces applied are carefully controlled and adjusted based on your comfort and response. Most patients find the treatment comfortable and report immediate relief from radiating pain.',
      'A typical course of treatment involves 15–20 sessions over 4–6 weeks, combined with core strengthening exercises to support long-term spinal health.',
    ],
    benefits: [
      'Reduces pressure on compressed nerves (sciatica, radiculopathy)',
      'Promotes rehydration and healing of intervertebral discs',
      'Reduces radiating arm or leg pain from disc herniation',
      'Non-surgical alternative to disc procedures',
      'Reduces spinal stenosis symptoms',
      'Effective for facet joint compression',
    ],
    whoIsItFor: [
      'Patients with herniated or bulging discs',
      'Those with sciatica or cervical radiculopathy',
      'Individuals with degenerative disc disease',
      'Patients with spinal stenosis',
      'Those who want to avoid spinal injections or surgery',
    ],
    duration: '30–45 minutes',
    faqs: [
      {
        question: 'Is spinal decompression the same as chiropractic traction?',
        answer:
          'Spinal decompression as performed by physical therapists uses computerized or manual traction with controlled forces. The protocols are evidence-based and specific to intervertebral disc pathology.',
      },
      {
        question: 'How many sessions will I need?',
        answer:
          'Most disc conditions respond well in 15–20 sessions. You may notice improvement within the first 5–10 sessions, and the full course of treatment provides the most durable results.',
      },
    ],
    relatedServices: [
      'spinal-manipulation-mobilization',
      'pain-management-therapy',
      'manual-therapy',
    ],
  },
  {
    slug: 'pain-management-therapy',
    name: 'Pain Management Therapy',
    category: 'Specialized Treatments',
    image: '/images/services/pain-management-therapy.jpeg',
    shortDescription:
      'Multimodal approach combining manual therapy, exercise, and patient education to manage acute and chronic pain.',
    fullDescription: [
      'Chronic pain affects millions of Americans and is one of the most common reasons people seek physical therapy. Our pain management approach is multimodal — combining manual therapy, therapeutic exercise, modalities, and pain neuroscience education to address pain from multiple angles.',
      'We help patients understand the science of pain — how the nervous system processes and amplifies pain signals — and use this knowledge to reduce fear, improve function, and break the pain-avoidance cycle. This approach is supported by decades of research and is highly effective for conditions like fibromyalgia, chronic low back pain, and complex regional pain syndrome.',
      'Our goal is not just to reduce pain scores but to improve your overall quality of life, activity tolerance, and confidence in your body.',
    ],
    benefits: [
      'Reduces pain intensity and frequency',
      'Improves functional tolerance for daily activities',
      'Reduces dependence on pain medications',
      'Breaks the fear-avoidance cycle in chronic pain',
      'Improves sleep quality and mental wellbeing',
      'Provides long-term pain management strategies',
    ],
    whoIsItFor: [
      'Patients with chronic low back or neck pain',
      'Those with fibromyalgia or central sensitization',
      'Individuals wanting to reduce pain medication use',
      'Patients with complex regional pain syndrome (CRPS)',
      'Anyone seeking a comprehensive, non-surgical pain approach',
    ],
    duration: '45–60 minutes',
    faqs: [
      {
        question: 'Can physical therapy really help with chronic pain?',
        answer:
          'Absolutely. Physical therapy is one of the most effective long-term treatments for chronic pain, with strong evidence for reducing pain, improving function, and preventing recurrence.',
      },
      {
        question: 'What is pain neuroscience education?',
        answer:
          'It is a clinical approach that teaches patients about how pain works at a neurological level. Understanding pain (that it is not always a sign of tissue damage) can significantly reduce pain intensity and improve function.',
      },
    ],
    relatedServices: ['manual-therapy', 'ultrasound-therapy', 'therapeutic-exercise-programs'],
  },

  // ─── TRAINING & ASSESSMENT ─────────────────────────────────────────────────
  {
    slug: 'balance-fall-prevention-training',
    name: 'Balance and Fall Prevention Training',
    category: 'Training & Assessment',
    image: '/images/services/balance-fall-prevention.jpeg',
    shortDescription:
      'Evidence-based exercises to improve stability, coordination, and reaction time to reduce fall risk.',
    fullDescription: [
      'Falls are the leading cause of injury in adults over 65. Our balance and fall prevention program uses validated assessments to identify your specific risk factors and designs a targeted program to address them.',
      'Training includes static and dynamic balance exercises, vestibular rehabilitation (when inner ear dysfunction contributes to imbalance), proprioceptive training, strength building for the lower extremities and core, and functional mobility practice.',
      'We also provide environmental assessment recommendations for your home to eliminate hazards, and caregiver training when appropriate. Our goal is to keep you safe, independent, and confident in your movement.',
    ],
    benefits: [
      'Reduces fall risk and fear of falling',
      'Improves static and dynamic balance',
      'Strengthens lower extremities and core',
      'Addresses vestibular dysfunction contributing to dizziness',
      'Improves reaction time and protective responses',
      'Supports independent living in older adults',
    ],
    whoIsItFor: [
      'Adults 65+ at risk for falls',
      'Patients who have experienced a recent fall',
      'Individuals with Parkinson\'s disease or MS',
      'Those with dizziness or vestibular dysfunction',
      'Patients recovering from lower extremity surgery',
    ],
    duration: '45–60 minutes',
    faqs: [
      {
        question: 'I\'ve only fallen once — do I need fall prevention training?',
        answer:
          'One fall significantly increases your risk of future falls. Starting a prevention program after a single fall is one of the most effective interventions to prevent future, more serious injuries.',
      },
      {
        question: 'Is this program appropriate for someone with Parkinson\'s disease?',
        answer:
          'Yes. Balance training is one of the highest-evidence interventions for Parkinson\'s disease and can significantly reduce fall risk and improve quality of life.',
      },
    ],
    relatedServices: [
      'neurological-rehabilitation',
      'gait-mobility-training',
      'therapeutic-exercise-programs',
    ],
  },
  {
    slug: 'comprehensive-pt-evaluation',
    name: 'Comprehensive Physical Therapy Evaluation',
    category: 'Training & Assessment',
    image: '/images/services/comprehensive-pt-evaluation.jpeg',
    shortDescription:
      'Thorough assessment of your movement, strength, flexibility, and function to create a personalized treatment plan.',
    fullDescription: [
      'Your first physical therapy visit begins with a comprehensive evaluation — a detailed assessment that forms the foundation of your entire treatment plan. Our therapists spend 60–90 minutes gathering information about your medical history, pain patterns, functional limitations, and movement quality.',
      'The evaluation includes postural analysis, range of motion measurement, strength testing, neurological screening, special orthopedic tests, and functional movement assessment. We use standardized, validated outcome measures to establish your baseline and track your progress over time.',
      'By the end of your evaluation, you will have a clear diagnosis, an explanation of your condition in plain language, a personalized treatment plan, and realistic goals with expected timelines.',
    ],
    benefits: [
      'Precise diagnosis and identification of contributing factors',
      'Personalized treatment plan tailored to your goals',
      'Clear explanation of your condition and prognosis',
      'Baseline measurements to objectively track progress',
      'Identification of movement impairments and compensations',
      'Screening for conditions requiring medical referral',
    ],
    whoIsItFor: [
      'Anyone beginning physical therapy for the first time',
      'Patients returning after a gap in treatment',
      'Individuals with complex or multi-system presentations',
      'Those seeking a second opinion on their diagnosis',
    ],
    duration: '60–90 minutes',
    faqs: [
      {
        question: 'What should I wear to my evaluation?',
        answer:
          'Wear comfortable, loose-fitting clothing that allows access to the area being evaluated. For a knee evaluation, shorts work well; for a shoulder, a tank top or loose t-shirt.',
      },
      {
        question: 'Will I receive treatment during my evaluation?',
        answer:
          'In many cases, yes. After the assessment, your therapist will often begin treatment in the same session to provide immediate relief and give you exercises to start right away.',
      },
    ],
    relatedServices: [
      'therapeutic-exercise-programs',
      'home-exercise-program',
      'post-surgical-rehabilitation',
    ],
  },
  {
    slug: 'functional-mobility-training',
    name: 'Functional Mobility Training',
    category: 'Training & Assessment',
    image: '/images/services/functional-mobility-training.jpeg',
    shortDescription:
      'Goal-oriented exercises that improve your ability to perform daily activities safely and efficiently.',
    fullDescription: [
      'Functional mobility training focuses on improving the specific movements you need for everyday life — getting in and out of a chair, climbing stairs, reaching overhead, walking to the bathroom safely, or getting on and off the floor.',
      'Our therapists analyze how you perform these activities, identify the strength, flexibility, and coordination deficits that limit you, and design a program specifically targeting those impairments in the context of your real-life tasks.',
      'Because we work in your home, we can train these activities in the exact environment where they occur — your specific chairs, your actual staircase, your kitchen layout — making carry-over immediate and practical.',
    ],
    benefits: [
      'Restores independence with daily activities',
      'Reduces risk of falls during functional tasks',
      'Improves confidence and safety in the home',
      'Targeted to your specific daily routine and goals',
      'In-home setting ensures immediate real-world carry-over',
    ],
    whoIsItFor: [
      'Older adults with mobility limitations',
      'Post-surgical patients regaining independence',
      'Neurological patients working on functional skills',
      'Anyone recovering from illness or hospitalization',
    ],
    duration: '45–60 minutes',
    faqs: [
      {
        question: 'How is this different from regular exercise?',
        answer:
          'Functional mobility training is specific to the movements YOU need, trained in YOUR home environment. It bridges the gap between clinical exercises and real-world performance.',
      },
    ],
    relatedServices: [
      'gait-mobility-training',
      'balance-fall-prevention-training',
      'therapeutic-exercise-programs',
    ],
  },
  {
    slug: 'gait-mobility-training',
    name: 'Gait and Mobility Training',
    category: 'Training & Assessment',
    image: '/images/services/gait-mobility-training.jpeg',
    shortDescription:
      'Specialized training to improve walking patterns, stride quality, endurance, and overall mobility.',
    fullDescription: [
      'Gait analysis and training addresses abnormal walking patterns that develop after injury, surgery, neurological events, or chronic pain. Our therapists conduct a detailed gait analysis to identify deviations in your walking pattern — such as limping, decreased stride length, foot drop, or trunk instability.',
      'Treatment includes targeted strengthening, coordination exercises, assistive device training (canes, walkers, orthotics), and progressive walking challenges in your home environment.',
      'Improving your gait quality reduces fall risk, decreases energy expenditure, and often resolves secondary pain in the hips, knees, back, and feet caused by compensatory movement patterns.',
    ],
    benefits: [
      'Improves walking speed, distance, and endurance',
      'Normalizes walking pattern and reduces limping',
      'Reduces secondary pain from gait compensations',
      'Addresses foot drop and other neurological gait deviations',
      'Optimizes use of assistive devices',
      'Improves safety and confidence when walking',
    ],
    whoIsItFor: [
      'Stroke survivors with hemiplegia or hemiparesis',
      'Patients after total knee or hip replacement',
      'Individuals with Parkinson\'s disease or MS',
      'Those recovering from lower extremity fractures or surgery',
      'Older adults with decreased walking confidence',
    ],
    duration: '45–60 minutes',
    faqs: [
      {
        question: 'Can you help me reduce my limp after knee replacement?',
        answer:
          'Yes. A limp after total knee replacement is very common and directly addressable through targeted gait training and strengthening. Most patients significantly reduce their limp with focused therapy.',
      },
    ],
    relatedServices: [
      'balance-fall-prevention-training',
      'neurological-rehabilitation',
      'functional-mobility-training',
    ],
  },
  {
    slug: 'home-based-physical-therapy',
    name: 'Home-Based Physical Therapy',
    category: 'Training & Assessment',
    image: '/images/services/home-based-physical-therapy.jpeg',
    shortDescription:
      'Full physical therapy services delivered directly to your home across Manhattan, Brooklyn, and Queens by licensed therapists.',
    fullDescription: [
      'Home-based physical therapy brings expert, personalized rehabilitation directly to where you live. Our licensed physical therapists travel to your home with all necessary equipment, delivering the same quality of care you would receive in a clinic — without the stress of transportation.',
      'In-home PT is ideal for patients who are homebound due to recent surgery, injury, illness, or mobility limitations, but it also benefits those who simply prefer the convenience, privacy, and comfort of receiving care at home.',
      'We serve Manhattan, Brooklyn, Queens, and surrounding areas. All visits are one-on-one with your therapist, with no scheduling gaps or shared attention.',
    ],
    benefits: [
      'No transportation required — we come to you',
      'One-on-one attention for the full session',
      'Treatment in your actual home environment',
      'Flexible scheduling including early mornings and evenings',
      'Ideal for homebound patients after surgery or illness',
      'Privacy and comfort of your own home',
    ],
    whoIsItFor: [
      'Patients who are temporarily or permanently homebound',
      'Anyone who prefers in-home care for convenience',
      'Those recovering from surgery in the early stages',
      'Older adults with transportation barriers',
      'Patients in Manhattan, Brooklyn, Queens, and surrounding areas',
    ],
    duration: '45–60 minutes',
    faqs: [
      {
        question: 'Do I qualify for home physical therapy?',
        answer:
          'Any patient who can benefit from PT is welcome. For insurance coverage of in-home services, some plans require you to be homebound, while others cover in-home PT for any reason. We can verify your specific benefits.',
      },
      {
        question: 'What areas do you serve?',
        answer:
          'We serve Manhattan, Brooklyn, and Queens. We also have clinic locations in Midtown Manhattan, Woodside (Queens), and Astoria/LIC.',
      },
    ],
    relatedServices: [
      'comprehensive-pt-evaluation',
      'post-surgical-rehabilitation',
      'functional-mobility-training',
    ],
  },
]

export function getServiceBySlug(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug)
}

export function getServicesByCategory(category: Category): Service[] {
  return SERVICES.filter((s) => s.category === category)
}
