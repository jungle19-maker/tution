export type TestimonialItem = {
  parent: string;
  studentClass: string;
  medium: string;
  feedback: string;
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export type PersonalizedCourse = {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  tagline: string;
  overview: string;
  audience: string;
  highlights: string[];
};

export const testimonials: TestimonialItem[] = [
  {
    parent: "राजेशभाई पटेल",
    studentClass: "Class 8 Parent",
    medium: "English Medium",
    feedback:
      "रिशि क्लासेस में दाखिला कराने के बाद मेरे बेटे का गणित और विज्ञान का डर बिल्कुल खत्म हो गया है। यहाँ हर विषय को बुनियादी अवधारणा से समझाया जाता है और नियमित अभ्यास करवाया जाता है।",
  },
  {
    parent: "सुनीता शर्मा",
    studentClass: "Class 5 Parent",
    medium: "Hindi Medium",
    feedback:
      "यहाँ हर विद्यार्थी पर व्यक्तिगत ध्यान दिया जाता है। मेरी बेटी पहले कक्षा में सवाल पूछने से झिझकती थी, लेकिन अब वह पूरे आत्मविश्वास के साथ पढ़ाई करती है और उसका परिणाम लगातार बेहतर हो रहा है।",
  },
  {
    parent: "मुकेश देसाई",
    studentClass: "Class 10 Parent",
    medium: "English Medium",
    feedback:
      "हर शनिवार होने वाले साप्ताहिक टेस्ट से हमें बच्चे की तैयारी की सही जानकारी मिलती रहती है। बोर्ड परीक्षा की तैयारी के लिए यहाँ का अनुशासित वातावरण और शिक्षकों का मार्गदर्शन बहुत उपयोगी है।",
  },
  {
    parent: "कविता यादव",
    studentClass: "Class 6 Parent",
    medium: "Hindi Medium",
    feedback:
      "7 दिनों की फ्री क्लास देखकर ही हमें पढ़ाने का तरीका बहुत पसंद आया। बच्चों की कमज़ोरियों को समझकर उन पर मेहनत की जाती है, जिससे अभिभावकों को पूरा भरोसा मिलता है।",
  },
];

export const achievementPlaceholders = [
  {
    rank: "01",
    name: "Upcoming Top Achiever",
    detail: "Classes 1st–10th · Board & School Exams",
    result: "Verified results updating soon",
  },
  {
    rank: "02",
    name: "Mathematics Merit",
    detail: "Concept & Practice Excellence",
    result: "Verified results updating soon",
  },
  {
    rank: "03",
    name: "Science Distinction",
    detail: "Weekly Assessment Recognition",
    result: "Verified results updating soon",
  },
];

export const faqs: FaqItem[] = [
  {
    id: "classes",
    question: "आप किन कक्षाओं की पढ़ाई करवाते हैं?",
    answer:
      "रिशि क्लासेस में कक्षा 1 से 10 तक के विद्यार्थियों को नियमित रूप से पढ़ाया जाता है, ताकि शुरुआत से ही उनकी शैक्षणिक नींव मजबूत बने।",
  },
  {
    id: "mediums",
    question: "क्या हिंदी और अंग्रेज़ी दोनों माध्यम उपलब्ध हैं?",
    answer:
      "जी हाँ, हमारे यहाँ अंग्रेज़ी माध्यम (English Medium) और हिंदी माध्यम (Hindi Medium) दोनों के लिए उपयुक्त और सुगम शिक्षण व्यवस्था उपलब्ध है।",
  },
  {
    id: "subjects",
    question: "यहाँ कौन-कौन से विषय पढ़ाए जाते हैं?",
    answer:
      "कक्षा 1 से 10 तक के मुख्य स्कूली विषय पढ़ाए जाते हैं, और गणित (Mathematics) तथा विज्ञान (Science) की गहरी समझ पर विशेष ध्यान दिया जाता है।",
  },
  {
    id: "maths-science",
    question: "क्या गणित और विज्ञान पर विशेष ध्यान दिया जाता है?",
    answer:
      "जी हाँ, गणित और विज्ञान को रटने के बजाय सरल उदाहरणों, नियमित अभ्यास और शंका-समाधान के माध्यम से समझाया जाता है।",
  },
  {
    id: "weekly-tests",
    question: "क्या हर सप्ताह टेस्ट लिए जाते हैं?",
    answer:
      "जी हाँ, विद्यार्थियों की समझ और परीक्षा की तैयारी परखने के लिए हर शनिवार नियमित साप्ताहिक टेस्ट आयोजित किए जाते हैं।",
  },
  {
    id: "personal-attention",
    question: "क्या प्रत्येक विद्यार्थी पर व्यक्तिगत ध्यान दिया जाता है?",
    answer:
      "जी हाँ, हर बच्चे की सीखने की गति अलग होती है। इसलिए कक्षा में व्यक्तिगत मार्गदर्शन दिया जाता है और बच्चों को खुलकर सवाल पूछने के लिए प्रोत्साहित किया जाता है।",
  },
  {
    id: "free-classes",
    question: "क्या 7 दिनों की फ्री क्लास की सुविधा उपलब्ध है?",
    answer:
      "जी हाँ, नए विद्यार्थियों के लिए 7 दिनों की निःशुल्क कक्षा (Free Class) उपलब्ध है, जिससे अभिभावक और छात्र प्रवेश लेने से पहले हमारे पढ़ाने के तरीके को अनुभव कर सकें।",
  },
  {
    id: "enroll",
    question: "प्रवेश या फ्री क्लास के लिए पंजीकरण कैसे करें?",
    answer:
      "आप 6355857469 पर सीधे कॉल कर सकते हैं या वेबसाइट पर दिए गए फॉर्म के माध्यम से व्हाट्सऐप पर अपनी जानकारी भेज सकते हैं।",
  },
  {
    id: "location",
    question: "रिशि क्लासेस कहाँ स्थित है?",
    answer:
      "हमारा संस्थान दूसरी मंज़िल, सागर बी बिल्डिंग, अमलिया, डाभेल, दमन (2nd Floor, Sagar B Building, Amaliya, Dabhel, Daman) में स्थित है।",
  },
  {
    id: "contact",
    question: "अभिभावक संस्थान से सीधे संपर्क कैसे कर सकते हैं?",
    answer:
      "अभिभावक +91 6355857469 पर कॉल या व्हाट्सऐप करके समय, बैच और प्रवेश से जुड़ी सभी जानकारी प्राप्त कर सकते हैं।",
  },
];

export const personalizedCourses: PersonalizedCourse[] = [
  {
    slug: "spoken-english",
    title: "Spoken English",
    seoTitle: "Spoken English Classes in Daman | Rishi Classes Dabhel",
    seoDescription:
      "Build daily English speaking confidence, grammar clarity, and vocabulary at Rishi Classes in Amaliya, Dabhel, Daman. Enquire for batches and 7 days of free classes.",
    tagline: "Speak clearly and communicate with everyday confidence.",
    overview:
      "A practical, confidence-first communication program in Amaliya, Dabhel, Daman designed to help school students form clear sentences, improve pronunciation, and speak comfortably in class and daily life. Batch timings and levels are shared during enquiry.",
    audience:
      "Ideal for school students in Daman looking to build fluency and stage confidence",
    highlights: [
      "Basic English Grammar & Sentence Structure",
      "Daily Conversation Practice",
      "Practical Vocabulary Building",
      "Pronunciation & Speaking Confidence",
      "School Presentation & Interview Preparation",
    ],
  },
  {
    slug: "computer-basics",
    title: "Computer Basics",
    seoTitle: "Computer Basics Course in Daman | Rishi Classes Dabhel",
    seoDescription:
      "Learn practical computer fundamentals, MS Word, MS Excel, PowerPoint, and internet basics at Rishi Classes in Amaliya, Dabhel, Daman. Enquire today.",
    tagline: "Build essential, hands-on digital skills for school and beyond.",
    overview:
      "A structured beginner-friendly course in Amaliya, Dabhel, Daman introducing computer fundamentals, office productivity tools, and safe internet usage through guided practice. Confirm current batch availability with the institute before enrollment.",
    audience:
      "Ideal for school students starting out with computers and digital project work",
    highlights: [
      "Computer Fundamentals & File Management",
      "MS Word Document Formatting",
      "MS Excel Basics & Simple Calculations",
      "MS PowerPoint School Presentations",
      "Safe Internet & Digital Literacy Basics",
      "Guided Practical Assignments",
    ],
  },
  {
    slug: "mental-maths",
    title: "Mental Maths",
    seoTitle: "Mental Maths Classes in Daman | Vedic Maths Techniques",
    seoDescription:
      "Calculate faster and boost school Mathematics confidence with Mental Maths & Vedic Maths techniques at Rishi Classes in Amaliya, Dabhel, Daman.",
    tagline: "Calculate faster and sharper with smart number techniques.",
    overview:
      "An engaging skill program in Amaliya, Dabhel, Daman focused on calculation speed, number sense, and logical thinking so students solve school mathematics problems faster and with fewer errors. Confirm batch schedules directly with the institute.",
    audience:
      "Ideal for students in Daman wanting faster calculations and stronger logic",
    highlights: [
      "Fast Mental Calculation Methods",
      "Vedic Maths Techniques",
      "Smart Multiplication Shortcuts",
      "Rapid Addition & Subtraction Strategies",
      "Logical & Analytical Thinking Drills",
    ],
  },
];
