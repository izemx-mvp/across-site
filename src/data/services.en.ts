import type { Area, AreaId } from "./services";

/* Same ids and addresses as services.ts: only the texts change. */
export const areasEn: Record<AreaId, Area> = {
  recrutement: {
    id: "recrutement",
    index: 0,
    name: "Recruitment",
    path: "/recrutement",
    promise: "Finding the people who move your projects forward.",
    paragraph:
      "When a key position is poorly filled, the whole team slows down. We study your needs, seek out the right people wherever they are, then assess their skills and personality before introducing them to you.",
    title: "The right hire, first time.",
    intro:
      "We find, assess and support the managers, engineers and technicians your projects depend on.",
    audience: [
      {
        title: "Business leaders and senior management",
        text: "You need to fill a strategic position, sometimes in strict confidence.",
      },
      {
        title: "Human resources departments",
        text: "You are looking for a partner able to handle all or part of the process.",
      },
      {
        title: "Project and site managers",
        text: "You need technical staff who are ready to work, in the right place at the right time.",
      },
    ],
    offers: [
      {
        id: "cadres-dirigeants",
        title: "Management and executive recruitment",
        summary:
          "General management, site management, support functions: a discreet search based on a job profile we agree together.",
      },
      {
        id: "technique-ingenierie",
        title: "Technical and engineering recruitment",
        summary:
          "Engineers, project managers, design draughtspeople and technicians, assessed on situations close to your own.",
      },
      {
        id: "btp",
        title: "Construction and public works recruitment",
        summary:
          "Our speciality since 2014. We know the professions, the pace of site work and the demands of each trade.",
        details: ["Structural works", "Finishing works", "Public works", "Civil engineering"],
      },
      {
        id: "secteurs-industriels",
        title: "Industrial sectors",
        summary:
          "Production, maintenance, methods, quality and safety: people who understand the constraints of an industrial site.",
      },
    ],
    method: [
      {
        title: "Needs analysis",
        text: "Together we define the position, its context and the criteria that really matter.",
      },
      {
        title: "Multichannel sourcing",
        text: "We draw on our network, our applicants and direct approaches.",
      },
      {
        title: "Shortlisting",
        text: "We compare each background with the criteria we have agreed.",
      },
      {
        title: "HR interview",
        text: "We explore the candidate’s motivation, behaviour and plans.",
      },
      {
        title: "Technical assessment",
        text: "We test professional skills using practical cases.",
      },
      {
        title: "Final interview",
        text: "You meet the selected candidates and we help inform your decision.",
      },
      {
        title: "Integration",
        text: "We work with you to prepare the arrival and the first few weeks.",
      },
      {
        title: "Post-recruitment follow-up",
        text: "We stay in touch with you and with the person you have hired.",
      },
    ],
    faq: [
      {
        question: "Do you only recruit for construction and public works?",
        answer:
          "No. Construction and public works is one of the firm’s strengths, but we also recruit managers, executives, engineers and industrial professionals.",
      },
      {
        question: "Which countries do you work in?",
        answer: "We work in Morocco, Central Africa and West Africa.",
      },
      {
        question: "How do you assess candidates?",
        answer:
          "We combine three perspectives: psychological analysis, HR expertise and technical assessment. You receive a reasoned opinion on every candidate we present.",
      },
      {
        question: "I am a candidate. How can I send you my CV?",
        answer:
          "Reply to a published opening or send a speculative application. Your profile may be considered for positions close to your background.",
      },
    ],
    action: {
      label: "Entrust us with a search",
      href: "/contact?profil=entreprise&service=recrutement",
    },
    secondary: { label: "View job openings", href: "/offres" },
  },
  coaching: {
    id: "coaching",
    index: 1,
    name: "Coaching",
    path: "/coaching",
    promise: "Taking a decisive step in your career.",
    paragraph:
      "The ACROSS story began with coaching, in 2011. A new position, a step up, a change of career: we help you ask the right questions, clarify your plans and move forward at your own pace.",
    title: "Take the time to choose what comes next.",
    intro:
      "Coaching is where ACROSS began. We support managers and professionals who want to decide on their next step rather than have it decided for them.",
    audience: [
      {
        title: "Managers and executives",
        text: "You carry significant responsibilities and need space to step back.",
      },
      {
        title: "Professionals on the move",
        text: "You are aiming for a new position, a wider remit or a different environment.",
      },
      {
        title: "People changing careers",
        text: "You are considering another profession and want to build a realistic plan.",
      },
    ],
    offers: [
      {
        id: "cadres-dirigeants",
        title: "Managers and executives",
        summary: "Stepping back to look at your role, your decisions and the way you lead.",
        audience:
          "Executives, directors and managers who are taking up a position, going through a change or wanting to develop their leadership.",
        objectives: [
          "Clarify your role and priorities",
          "Work on your presence and communication",
          "Prepare important decisions",
        ],
        process:
          "Confidential one-to-one sessions, built around the situations you experience. Between sessions, you experiment and observe.",
      },
      {
        id: "evolution-carriere",
        title: "Career progression",
        summary: "Preparing for a new position, a move or greater responsibility.",
        audience:
          "Employees and managers who have outgrown their position or are preparing for a change, within their company or elsewhere.",
        objectives: [
          "Take stock of your skills",
          "Define a coherent career goal",
          "Build your pitch and your action plan",
        ],
        process:
          "We start from your background and identify your strengths, then prepare the practical steps together: applications, interviews, negotiation.",
      },
      {
        id: "reconversion",
        title: "Career change and guidance",
        summary: "Exploring other professions and building a realistic plan.",
        audience:
          "Professionals who want to change occupation or sector, and people looking for their direction.",
        objectives: [
          "Identify your motivations and constraints",
          "Explore professions and test them against reality",
          "Choose a plan and its stages",
        ],
        process:
          "We begin with an assessment. We then explore the options, talk to professionals and build a step-by-step plan.",
      },
      {
        id: "developpement",
        title: "Personal and professional development",
        summary: "Strengthening your confidence, organisation and working relationships.",
        audience:
          "Anyone who wants to improve the way they work, communicate or manage their priorities.",
        objectives: [
          "Understand better how you work",
          "Feel more at ease when speaking and in a team",
          "Establish new working habits",
        ],
        process:
          "Together we choose one or two areas for improvement, then simple exercises to apply in your daily work.",
      },
    ],
    method: [
      {
        title: "Initial conversation",
        text: "We listen to your situation and check that coaching meets your needs.",
      },
      {
        title: "Assessment and objectives",
        text: "We review your background and set precise objectives.",
      },
      {
        title: "Coaching sessions",
        text: "We work on real situations, in a confidential setting.",
      },
      {
        title: "Progress review",
        text: "Together we measure how far you have come and adjust the programme.",
      },
    ],
    faq: [
      {
        question: "What is the difference between coaching and consulting?",
        answer:
          "Consulting provides an organisation with a recommendation. Coaching helps a person find their own answers, through a framework, questions and exercises.",
      },
      {
        question: "Can my company request coaching for a manager?",
        answer:
          "Yes. The objectives are then agreed with the company and the person being coached. The content of the sessions remains confidential.",
      },
      {
        question: "How do I choose the right programme?",
        answer:
          "You do not have to decide alone. The initial conversation helps us understand your situation and point you towards the right support.",
      },
      {
        question: "How much does coaching cost?",
        answer:
          "Every programme is designed around your needs. Tell us about your situation and we will come back to you with a proposal.",
      },
    ],
    action: { label: "Request coaching", href: "/contact?profil=coaching" },
  },
  conseil: {
    id: "conseil",
    index: 2,
    name: "Consulting",
    path: "/conseil",
    promise: "Structuring, training and developing your teams.",
    paragraph:
      "A clear organisation is built with the people who bring it to life. We analyse your HR practices, support your managers and design training that is directly useful in the field.",
    title: "Give your teams a framework for growth.",
    intro:
      "We help companies organise their HR function, support their managers and train their staff.",
    audience: [
      {
        title: "Growing companies",
        text: "Your workforce is expanding and your HR practices need to keep up.",
      },
      {
        title: "Organisations in transition",
        text: "You are reviewing your roles, your processes or your management style.",
      },
      {
        title: "Teams in need of training",
        text: "You want to strengthen specific skills, with content suited to your professions.",
      },
    ],
    offers: [
      {
        id: "conseil-rh",
        title: "HR and organisation consulting",
        summary:
          "We examine your practices, roles and tools, then suggest improvements you can realistically make.",
        details: ["HR audit", "Process optimisation"],
      },
      {
        id: "management",
        title: "Management consulting",
        summary:
          "We help your managers set a direction, delegate, conduct interviews and keep a team spirit alive.",
        details: ["Management practices", "Change management"],
      },
      {
        id: "formation",
        title: "Tailored training",
        summary:
          "We design every course around your working situations, so that skills can be used as soon as people are back at work.",
        details: ["Team management", "Sales and negotiation techniques"],
      },
    ],
    method: [
      {
        title: "Diagnosis",
        text: "We meet the teams, observe how they work and share our findings.",
      },
      {
        title: "Recommendations",
        text: "We suggest clear priorities, suited to your resources.",
      },
      {
        title: "Implementation",
        text: "We support the teams as they put them into practice, step by step.",
      },
      {
        title: "Follow-up",
        text: "We check what is working and correct what needs correcting.",
      },
    ],
    faq: [
      {
        question: "Do we need an HR department to work with you?",
        answer:
          "No. We also support companies that do not yet have an HR function and want to lay the foundations for one.",
      },
      {
        question: "Are your training courses standardised?",
        answer:
          "No. We define the objectives with you and build the exercises around your professions and real situations.",
      },
      {
        question: "Which sectors do you work in?",
        answer: "Mainly construction and public works, engineering, industry and services.",
      },
      {
        question: "How does a consulting assignment begin?",
        answer:
          "With a conversation about your context and expectations. We then agree the scope of the diagnosis with you, before making any recommendation.",
      },
    ],
    action: {
      label: "Request a consultation",
      href: "/contact?profil=entreprise&service=conseil-rh",
    },
  },
};

export const interventionFieldsEn = [
  "Construction and public works",
  "Engineering",
  "Industry",
  "Services",
];

/** In the order of `timeline`. */
export const timelineEn = [
  { year: "2011", text: "Beginnings in career guidance coaching for senior executives" },
  { year: "2013", text: "Management training for construction and public works companies" },
  { year: "2014", text: "Specialisation in construction and public works recruitment" },
  { year: "2018", text: "Development of HR consulting and training" },
  { year: "Today", text: "More than 2,000 successful placements and a team of 10 consultants" },
];

export const valuesEn = [
  {
    name: "Expertise",
    text: "We talk about professions we know, and we say so when a subject is not ours.",
  },
  {
    name: "Closeness",
    text: "You deal with the consultants who are actually handling your case.",
  },
  {
    name: "Rigour",
    text: "Every assignment follows a method, every opinion rests on verified facts.",
  },
  {
    name: "Honesty",
    text: "We prefer a frank answer to a promise we could not keep.",
  },
  {
    name: "Commitment",
    text: "Our work does not stop when the contract is signed: we follow through on what we have started.",
  },
];
