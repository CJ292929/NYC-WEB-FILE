export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  content: string
  category: string
  author: string
  authorTitle: string
  date: string
  readTime: string
  image: string
  featured: boolean
  tags: string[]
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'benefits-of-in-home-physical-therapy',
    title: '7 Reasons In-Home Physical Therapy Is Better Than Clinic PT',
    excerpt:
      'Discover why thousands of New Yorkers are choosing in-home physical therapy over traditional clinic visits — and how it can accelerate your recovery.',
    content: `
      In-home physical therapy has transformed how New Yorkers recover from injury, surgery, and chronic conditions. Here are the top reasons patients consistently prefer it.

      **1. No Transportation Stress**
      After surgery or during acute pain flares, getting to a clinic can be its own ordeal. In-home PT eliminates that barrier entirely.

      **2. Real-World Environment Training**
      Your therapist trains you in the exact environment where you need to function — your specific stairs, your bathroom grab bar, your kitchen layout.

      **3. One-on-One Attention**
      In-home sessions are exclusively yours. No waiting rooms, no other patients competing for your therapist's attention.

      **4. More Comfortable for Sensitive Conditions**
      For pelvic floor disorders, neurological conditions, or patients with severe pain, the privacy of home makes treatment more accessible and less stressful.

      **5. Flexible Scheduling**
      We offer early morning and evening appointments that work around your life, not the other way around.

      **6. Family Involvement**
      Caregivers and family members can be present to learn techniques, ask questions, and support your recovery.

      **7. Better Outcomes for Homebound Patients**
      Research shows homebound patients who receive in-home PT achieve equivalent or better outcomes compared to clinic-based care.
    `,
    category: 'In-Home Care',
    author: 'Dr. Jerome T. Rivera Jr.',
    authorTitle: 'PT, DPT — Founder, NYC Home Rehab',
    date: 'June 15, 2025',
    readTime: '5 min read',
    image: '/images/blog/in-home-pt.jpg',
    featured: true,
    tags: ['in-home therapy', 'physical therapy', 'NYC', 'recovery'],
  },
  {
    slug: 'fall-prevention-tips-for-seniors',
    title: 'Fall Prevention: 10 Evidence-Based Tips Every Senior Should Know',
    excerpt:
      'Falls are the leading cause of injury in adults over 65. A physical therapist shares the most effective strategies to reduce your risk right now.',
    content: `
      One in four Americans over 65 falls each year, and falls are the leading cause of both fatal and non-fatal injuries in older adults. The good news: falls are largely preventable.

      **1. Get a Physical Therapy Evaluation**
      The single most effective fall prevention intervention is a PT-guided assessment and exercise program. We identify your specific risk factors and address them directly.

      **2. Strengthen Your Lower Extremities**
      Weak legs are a major fall risk factor. Targeted exercises for your quads, glutes, and ankles dramatically improve stability.

      **3. Practice Single-Leg Standing**
      Standing on one leg (near a counter for safety) for 30 seconds at a time improves proprioception and balance significantly.

      **4. Remove Home Hazards**
      Loose rugs, poor lighting, cluttered walkways, and slippery floors account for many falls. A home safety assessment can identify and eliminate these risks.

      **5. Review Your Medications**
      Certain medications (blood pressure drugs, sedatives, antihistamines) increase fall risk. Ask your doctor to review your medication list.

      **6. Check Your Vision and Hearing**
      Poor vision and hearing affect spatial awareness and balance. Annual check-ups are important for fall prevention.

      **7. Use Assistive Devices Correctly**
      A cane or walker fitted to the wrong height can increase fall risk. Your PT can ensure your assistive device is correctly fitted and you're using it properly.

      **8. Wear Supportive Footwear**
      Avoid walking in socks, loose slippers, or high heels. Supportive, rubber-soled shoes significantly reduce slip and trip risk.

      **9. Stay Hydrated**
      Dehydration can cause dizziness and confusion, both of which increase fall risk. Aim for 6-8 glasses of water daily.

      **10. Keep Moving**
      Inactivity leads to muscle weakness and stiffness that increases fall risk. Regular exercise — even a daily walk — is protective.
    `,
    category: 'Fall Prevention',
    author: 'Dr. Aisha Johnson',
    authorTitle: 'PT, DPT, GCS — Geriatric Specialist',
    date: 'May 28, 2025',
    readTime: '7 min read',
    image: '/images/blog/fall-prevention.jpg',
    featured: false,
    tags: ['fall prevention', 'seniors', 'balance', 'safety'],
  },
  {
    slug: 'recovering-from-knee-replacement',
    title: 'What to Expect in the First 6 Weeks After Total Knee Replacement',
    excerpt:
      'A week-by-week guide to total knee replacement recovery, including what PT exercises to do, what to avoid, and when to call your surgeon.',
    content: `
      Total knee replacement is one of the most common orthopedic surgeries in the United States. Understanding what to expect during recovery helps you heal faster and with fewer setbacks.

      **Days 1-3: The Hospital Phase**
      Your physical therapy begins in the hospital — often the day of surgery. Your PT will help you stand, take your first steps, and practice getting in and out of bed safely.

      **Week 1: Home Setup and Pain Management**
      Ice for 20 minutes every 2 hours, keep your leg elevated, and perform your PT exercises as instructed. Focus on gentle range of motion and preventing blood clots.

      **Weeks 2-3: Building Momentum**
      Range of motion goals: aim for 90 degrees of knee bend. Pain should be decreasing. Continue with walking, quad sets, and straight leg raises.

      **Weeks 4-6: Progressive Strengthening**
      By week 6, most patients walk without a walker (using a cane), can climb stairs one step at a time, and have 100-110 degrees of knee flexion.

      **Red Flags — Call Your Surgeon If You Notice:**
      - Sudden increase in pain, swelling, or warmth
      - Fever over 101°F
      - Calf pain or swelling (possible DVT)
      - Wound drainage or opening of incision

      **The Role of In-Home PT**
      In-home physical therapy in the first weeks after knee replacement allows you to begin rehabilitation immediately without the difficulty of transportation. Your therapist comes to you and progresses your program based on your daily presentation.
    `,
    category: 'Post-Surgical Recovery',
    author: 'Dr. Jerome T. Rivera Jr.',
    authorTitle: 'PT, DPT — Founder, NYC Home Rehab',
    date: 'May 10, 2025',
    readTime: '8 min read',
    image: '/images/blog/knee-replacement.jpg',
    featured: false,
    tags: ['knee replacement', 'post-surgical', 'orthopedics', 'recovery'],
  },
  {
    slug: 'understanding-chronic-pain',
    title: 'Why Your Chronic Pain May Not Be What You Think — And What to Do About It',
    excerpt:
      'The neuroscience of chronic pain has revolutionized how we treat it. Understanding why pain persists is the first step to overcoming it.',
    content: `
      Chronic pain affects over 50 million Americans and remains one of the most misunderstood conditions in medicine. Recent advances in neuroscience have transformed our understanding of why pain becomes chronic — and what we can do about it.

      **Pain Is Not Always a Sign of Tissue Damage**
      After an injury heals, pain can persist because the nervous system has become sensitized — amplifying signals that would normally be ignored. This is called central sensitization, and it's one of the most important concepts in modern pain science.

      **The Pain-Fear-Avoidance Cycle**
      Chronic pain often creates a vicious cycle: pain leads to fear of movement, which leads to avoidance, which leads to deconditioning, which leads to more pain. Breaking this cycle requires a targeted approach.

      **What Actually Helps Chronic Pain**
      Research shows the most effective treatments for chronic pain are:
      1. Graded exposure to movement (gradually doing more)
      2. Pain neuroscience education (understanding pain)
      3. Manual therapy
      4. Exercise therapy
      5. Cognitive behavioral approaches

      **The Role of Physical Therapy in Chronic Pain**
      Physical therapists are uniquely positioned to address chronic pain because we treat the whole person — not just the tissue. We combine hands-on treatment with education, exercise, and gradual return to meaningful activities.

      If you've been told your pain is "all in your head" or that you "just have to live with it," please seek a second opinion from a qualified physical therapist. Help is available.
    `,
    category: 'Pain Management',
    author: 'Dr. Priya Patel',
    authorTitle: 'PT, DPT — Pain Management Specialist',
    date: 'April 22, 2025',
    readTime: '6 min read',
    image: '/images/blog/chronic-pain.jpg',
    featured: false,
    tags: ['chronic pain', 'pain science', 'rehabilitation', 'neuroscience'],
  },
  {
    slug: 'pelvic-floor-myths',
    title: '5 Pelvic Floor Myths That Are Keeping You From Getting Help',
    excerpt:
      'Leaking, pelvic pain, and postpartum issues are not things you have to live with. A pelvic floor specialist debunks the most common myths.',
    content: `
      Pelvic floor dysfunction affects millions of people — yet most suffer in silence because of embarrassment or misconceptions about treatment. Let's set the record straight.

      **MYTH 1: Leaking after childbirth is normal and you just have to live with it**
      FACT: Urinary incontinence after childbirth is common but not normal. It is a sign of pelvic floor dysfunction that responds very well to physical therapy. Most patients see significant improvement in 6-8 sessions.

      **MYTH 2: Kegels fix everything**
      FACT: Some pelvic floor problems are caused by muscles that are too tight, not too weak. Doing Kegels in that case can make things worse. A pelvic floor PT assesses whether you need strengthening or relaxation.

      **MYTH 3: Only women need pelvic floor therapy**
      FACT: Men have a pelvic floor too. Post-prostatectomy incontinence, pelvic pain, and erectile dysfunction are all conditions that respond to pelvic floor physical therapy in men.

      **MYTH 4: Pelvic floor therapy is embarrassing or invasive**
      FACT: Your therapist approaches every session with the utmost professionalism and sensitivity. Internal assessment is always optional and only performed with your full, informed consent.

      **MYTH 5: Surgery is the only option for pelvic organ prolapse**
      FACT: Pelvic floor physical therapy is a highly effective first-line treatment for pelvic organ prolapse. Many patients avoid surgery entirely with a course of pelvic PT.
    `,
    category: 'Pelvic Health',
    author: 'Dr. Maria Santos',
    authorTitle: 'PT, DPT, PRPC — Pelvic Health Specialist',
    date: 'April 5, 2025',
    readTime: '5 min read',
    image: '/images/blog/pelvic-floor.jpg',
    featured: false,
    tags: ['pelvic floor', 'women\'s health', 'incontinence', 'postpartum'],
  },
  {
    slug: 'stroke-recovery-at-home',
    title: 'Stroke Recovery at Home: How In-Home PT Accelerates Your Return to Life',
    excerpt:
      'Stroke recovery doesn\'t have to happen in a clinical setting. Learn how in-home neurological rehabilitation provides a powerful path back to independence.',
    content: `
      Stroke is the leading cause of long-term disability in the United States. But with the right rehabilitation, many stroke survivors achieve remarkable recoveries — even years after their stroke.

      **The Brain's Remarkable Ability to Heal**
      Neuroplasticity — the brain's ability to form new connections and reorganize itself — is the foundation of stroke recovery. Intensive, task-specific practice promotes new neural pathways that allow damaged areas to recover function.

      **Why the Home Environment Matters**
      Research consistently shows that practicing skills in the environment where they'll be used produces better outcomes. Your bathroom, your kitchen, your specific staircase — training in these real spaces accelerates carry-over of gains made in therapy.

      **What In-Home Neurological PT Looks Like**
      - Balance and walking practice in your actual home
      - Transfer training (bed to chair, chair to toilet)
      - Arm and hand function exercises specific to your daily tasks
      - Caregiver and family training
      - Environmental modification recommendations
      - Coordination with other members of your care team

      **When to Start**
      The earlier rehabilitation begins after a stroke, the better the outcomes. Most patients begin PT within days of their stroke. However, it is never too late — meaningful improvements can occur years after a stroke with the right intervention.

      **Insurance Coverage**
      Medicare covers in-home physical therapy after a stroke for patients who meet homebound criteria. We help navigate the insurance process so you can focus on recovery.
    `,
    category: 'Neurological Recovery',
    author: 'Dr. David Kim',
    authorTitle: 'PT, DPT, NCS — Neurological Specialist',
    date: 'March 18, 2025',
    readTime: '6 min read',
    image: '/images/blog/stroke-recovery.jpg',
    featured: false,
    tags: ['stroke', 'neurological', 'rehabilitation', 'in-home PT'],
  },
  {
    slug: 'massage-therapy-now-available',
    title: 'Massage Therapy Is Now Available at NYC Home Rehab',
    excerpt:
      'NYC Home Rehab Physical Therapy now offers massage therapy with Jonathan Choi, LMT, a New York State Licensed Massage Therapist with nearly two decades of clinical experience — available at our Midtown Manhattan location.',
    content: `
      We're pleased to announce that massage therapy is now available at NYC Home Rehab Physical Therapy, provided by Jonathan Choi, a New York State Licensed Massage Therapist (LMT) with nearly two decades of experience in clinical massage therapy, injury recovery, pain management, and wellness.

      **About Jonathan Choi, LMT**
      Jonathan has worked alongside physical therapists, chiropractors, acupuncturists, physicians, and fitness professionals, helping patients manage pain, improve mobility, and recover from sports injuries, work-related injuries, surgery, and other musculoskeletal conditions. His approach is individualized and focused on each patient's specific needs and goals.

      **What Massage Therapy Can Support**
      - Reducing muscle tension and tightness
      - Supporting improved mobility and range of motion
      - Recovery support for sports and work-related injuries
      - Complementing pain management as part of a broader treatment plan
      - Post-surgical recovery support, where appropriate
      - Individualized, wellness-focused care

      **Where and When**
      Massage Therapy with Jonathan Choi is currently available exclusively at our Midtown Manhattan clinic (25 W 45th St, Suite 507):
      - Monday: 11:00 AM – 8:00 PM
      - Wednesday: 11:00 AM – 7:00 PM

      **Insurance**
      Insurance coverage may be available for eligible services. Coverage and benefits vary by plan and must be verified before treatment. Please contact our office or your insurance provider to confirm your benefits and eligibility.

      Ready to book? Call us at 347-997-0221 or book online to schedule with Jonathan.
    `,
    category: 'Announcements',
    author: 'NYC Home Rehab Physical Therapy',
    authorTitle: 'Team Announcement',
    date: 'September 1, 2026',
    readTime: '3 min read',
    image: '/images/services/medical-massage.jpeg',
    featured: false,
    tags: ['massage therapy', 'Jonathan Choi', 'Midtown Manhattan', 'announcement'],
  },
]

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((b) => b.slug === slug)
}

export function getFeaturedBlog(): BlogPost | undefined {
  return BLOG_POSTS.find((b) => b.featured)
}
