export type StudyGuide = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: string;
  readTime: string;
  publishedDate: string;
  excerpt: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  relatedCourseSlug?: string;
  relatedCourseLabel?: string;
};

export const studyGuides: StudyGuide[] = [
  {
    slug: "how-to-choose-the-best-tuition-classes-in-daman",
    title: "How to Choose the Best Tuition Classes in Daman",
    metaTitle: "How to Choose the Best Tuition Classes in Daman",
    metaDescription:
      "A practical checklist for parents in Daman and Dabhel to evaluate personal attention, weekly tests, concept clarity, and free classes before enrolling.",
    category: "Parent Guide",
    readTime: "4 min read",
    publishedDate: "2026-12-18",
    excerpt:
      "Choosing after-school coaching in Daman is about more than proximity. Here is how parents can spot personal attention, structured revision, and clear teaching.",
    sections: [
      {
        heading: "Look Beyond Batch Size and Marketing Claims",
        paragraphs: [
          "Parents searching for tuition classes in Daman often hear similar promises, yet everyday classroom quality varies widely. Crowded batches make shy students hesitate before raising doubts, leaving foundational gaps unaddressed for months.",
          "Before finalizing any coaching center in Amaliya, Dabhel, or nearby areas of Daman, check whether every child actually gets space to ask questions and receive individual feedback on classwork.",
        ],
      },
      {
        heading: "Five Practical Things Every Parent Should Check",
        paragraphs: [
          "During your visit or introductory conversation, focus on daily teaching habits rather than posters alone:",
        ],
        bullets: [
          "Medium compatibility: Ensure separate, clear support for English Medium and Hindi Medium students.",
          "Concept-first teaching: Students should learn why a method works instead of memorizing textbook lines.",
          "Regular weekly testing: Short Saturday assessments reveal weak chapters early before final exams.",
          "Maths and Science focus: Check if problem-solving and foundational science ideas get dedicated time.",
          "Introductory free classes: A genuine 7-day free class window helps your child test comfort and clarity first.",
        ],
      },
      {
        heading: "Experience the Classroom Before Deciding",
        paragraphs: [
          "At RISHI CLASSES in Amaliya, Dabhel, new students from Classes 1st to 10th can attend 7 days of free classes so both parents and learners can experience our teaching approach firsthand before admission.",
        ],
      },
    ],
    relatedCourseSlug: "spoken-english",
    relatedCourseLabel: "Explore Spoken English",
  },
  {
    slug: "why-extra-learning-support-helps-school-students",
    title: "Why Extra Learning Support Helps School Students",
    metaTitle: "Why Extra Learning Support Helps School Students in Daman",
    metaDescription:
      "Learn how structured after-school coaching helps students in Classes 1st to 10th reinforce school concepts, build confidence, and clear doubts regularly.",
    category: "Student Success",
    readTime: "4 min read",
    publishedDate: "2026-12-18",
    excerpt:
      "School classrooms move fast to finish the syllabus. Structured after-school guidance gives students time to revisit tricky concepts at their own pace.",
    sections: [
      {
        heading: "Bridging the Gap Between School Lectures and True Understanding",
        paragraphs: [
          "School teachers often manage large classrooms with strict term calendars. Even attentive students sometimes miss one key step in a Science chapter or Mathematics lesson, and that small confusion grows over the term.",
          "Thoughtful after-school coaching in Daman provides a calmer second space where students revisit the same concept slowly, ask questions without hesitation, and practice until it clicks.",
        ],
      },
      {
        heading: "Key Benefits Across Primary, Middle, and Secondary Classes",
        paragraphs: [
          "Extra learning support works differently as children move from primary school to board-oriented grades:",
        ],
        bullets: [
          "Primary Classes (1st–5th): Builds neat writing habits, reading fluency, and early number comfort.",
          "Middle Classes (6th–8th): Keeps pace as Science branches out and algebra/geometry begin.",
          "Secondary Classes (9th–10th): Strengthens exam writing structure, time management, and revision discipline.",
        ],
      },
      {
        heading: "Confidence Grows When Doubts Are Welcomed",
        paragraphs: [
          "When students feel safe saying 'I did not understand this step,' academic anxiety drops noticeably. Consistent personal guidance turns hesitant learners into steady, self-assured participants in school.",
        ],
      },
    ],
    relatedCourseSlug: "computer-basics",
    relatedCourseLabel: "Explore Computer Basics",
  },
  {
    slug: "tips-to-improve-mathematics-skills",
    title: "Tips to Improve Mathematics Skills",
    metaTitle: "Tips to Improve Mathematics Skills for Classes 1 to 10",
    metaDescription:
      "Simple daily practice habits to remove fear of Maths, improve calculation speed, and master school Mathematics concepts for Classes 1st to 10th.",
    category: "Maths & Science",
    readTime: "5 min read",
    publishedDate: "2026-12-18",
    excerpt:
      "Mathematics becomes much easier when students understand underlying patterns and practice a little every single day instead of cramming before tests.",
    sections: [
      {
        heading: "Understand the Concept Before Memorizing Formulas",
        paragraphs: [
          "Many students struggle in Mathematics because they memorize formulas without knowing when or why each step applies. When an exam question phrases a problem slightly differently, memorized steps break down.",
          "Start every new chapter by working through two simple examples slowly—explaining each line aloud—before attempting harder exercises.",
        ],
      },
      {
        heading: "Daily Habits That Build Lasting Maths Confidence",
        paragraphs: [
          "Consistent small habits outperform marathon study sessions before exams:",
        ],
        bullets: [
          "Practice 20–30 minutes daily rather than skipping all week and cramming on Sunday.",
          "Keep a dedicated mistake notebook to review recurring calculation or sign errors.",
          "Strengthen mental arithmetic—multiplication tables, squares, and quick mental addition—to save exam time.",
          "Write every step neatly on paper so errors are easy to spot and fix.",
        ],
      },
      {
        heading: "Dedicated Maths Support and Mental Maths Practice",
        paragraphs: [
          "At RISHI CLASSES, our Mathematics Special guidance and Mental Maths skill sessions help Daman students replace hesitation with steady analytical confidence.",
        ],
      },
    ],
    relatedCourseSlug: "mental-maths",
    relatedCourseLabel: "Explore Mental Maths",
  },
  {
    slug: "how-parents-can-support-childrens-education",
    title: "How Parents Can Support Children's Education",
    metaTitle: "How Parents Can Support Children's Education at Home",
    metaDescription:
      "Practical ways parents in Daman can create supportive home routines, track weekly test progress positively, and partner with teachers.",
    category: "Parent Guide",
    readTime: "4 min read",
    publishedDate: "2026-12-18",
    excerpt:
      "Parents do not need to solve every textbook question themselves to help their child thrive. Consistency, encouragement, and routine matter most.",
    sections: [
      {
        heading: "Create a Calm, Predictable Study Environment",
        paragraphs: [
          "Children concentrate far better when study time happens at roughly the same hour each evening in a quiet corner free from television or phone notifications.",
          "A fixed routine reduces daily arguments about homework and trains the brain to settle into focus faster.",
        ],
      },
      {
        heading: "Encourage Effort and Track Weekly Progress Gently",
        paragraphs: [
          "How parents respond to test marks shapes how brave a child feels tackling tough subjects:",
        ],
        bullets: [
          "Review Saturday test papers together to spot topics that need revision, rather than focusing only on grades.",
          "Celebrate small improvements in handwriting, neatness, and regular attendance.",
          "Ask open questions like 'What new idea did you understand today?' instead of only asking about marks.",
          "Stay in touch with tuition teachers so home guidance and classroom teaching stay aligned.",
        ],
      },
      {
        heading: "A Strong Home-and-Classroom Partnership",
        paragraphs: [
          "At RISHI CLASSES in Amaliya, Dabhel, we welcome regular conversations with parents so every student receives encouragement both in class and at home.",
        ],
      },
    ],
    relatedCourseSlug: "spoken-english",
    relatedCourseLabel: "Explore Spoken English",
  },
  {
    slug: "importance-of-regular-practice-and-revision",
    title: "Importance of Regular Practice and Revision",
    metaTitle: "Importance of Regular Practice and Revision for School Exams",
    metaDescription:
      "Why weekly Saturday tests and steady revision routines improve memory retention, reduce exam stress, and build confidence for Classes 1st to 10th.",
    category: "Study Habits",
    readTime: "4 min read",
    publishedDate: "2026-12-18",
    excerpt:
      "Understanding a topic once in class is only the first step. Regular revision and weekly testing lock concepts into long-term memory.",
    sections: [
      {
        heading: "Why Waiting Until Exam Week Fails Students",
        paragraphs: [
          "Without periodic revision, students naturally forget a large share of what they learned earlier in the term. Trying to re-learn ten chapters in the final week creates unnecessary stress and careless exam mistakes.",
          "Short weekly revision loops keep earlier chapters fresh while new lessons build smoothly on top of them.",
        ],
      },
      {
        heading: "How Weekly Saturday Tests Help Students Improve",
        paragraphs: [
          "Structured weekly testing builds far more than recall:",
        ],
        bullets: [
          "Early gap detection: Weak concepts show up within days rather than months later.",
          "Exam temperament: Students grow comfortable reading questions carefully and managing time.",
          "Better presentation: Practicing written answers weekly sharpens clarity and neatness.",
          "Measurable progress: Parents and teachers can track steady improvement week by week.",
        ],
      },
      {
        heading: "Steady Practice Every Week at RISHI CLASSES",
        paragraphs: [
          "That is why RISHI CLASSES pairs weekday concept teaching with Saturday weekly tests—helping students across Classes 1st to 10th enter school exams prepared and calm.",
        ],
      },
    ],
    relatedCourseSlug: "mental-maths",
    relatedCourseLabel: "Explore Mental Maths",
  },
];
