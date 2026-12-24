import { ol, p, quote, ul } from "./article-blocks";
import type { ArticleText, Category } from "./articles";

export const authorEn = "The ACROSS team";

export const categoryLabelsEn: Record<Category, string> = {
  "recrutement-rh": "Recruitment and HR",
  carriere: "Careers",
  management: "Management",
};

/* Section ids are those of articles.ts, so an address keeps its place in both languages. */
export const articleTextsEn: Record<string, ArticleText> = {
  "definir-un-poste-avant-de-recruter": {
    title: "Defining a position properly before you recruit",
    excerpt:
      "A difficult recruitment often starts with a poorly expressed need. Here is how to lay the right foundations before publishing an advertisement.",
    intro:
      "When a position becomes vacant, the reflex is to take out the old job description and start the search. You gain an hour and sometimes lose several weeks. Taking the time to define the need means a shorter search and a calmer choice.",
    sections: [
      {
        id: "partir-du-travail-reel",
        title: "Start from the actual work",
        blocks: [
          p(
            "A job description often portrays an ideal role. To recruit, you need to describe the actual work. Begin by asking the people concerned: the line manager, the colleagues who will work with the new recruit and, if possible, the person leaving the position.",
          ),
          p("Three questions are enough to open the discussion:"),
          ul(
            "What does an ordinary week look like in this position?",
            "Which situations are the hardest to handle?",
            "What should have changed after the first year?",
          ),
          p(
            "The answers do not always agree, and that is useful. A director may be expecting an administrator while the team is hoping for technical support. It is better to discover this gap before the interviews than during the probation period.",
          ),
        ],
      },
      {
        id: "separer-indispensable-et-souhaitable",
        title: "Separate the essential from the desirable",
        blocks: [
          p(
            "An advertisement asking for ten skills discourages good candidates and does not help you sort the others. Put your criteria into two columns. In the first, the things without which the person could not do the job. In the second, what can be learned in the first few months.",
          ),
          quote("A criterion that nobody can assess in an interview is not a criterion."),
          p(
            "For each essential criterion, ask yourself how you are going to check it. A criterion that nobody can assess in an interview is not a criterion. “Being dynamic” cannot be measured. “Being able to run a site meeting with six subcontractors” can be explored through a real example or a role play.",
          ),
          p(
            "Limit yourself to four or five essential criteria. Beyond that, you are looking for someone who does not exist, or who has no reason to leave their current position.",
          ),
        ],
      },
      {
        id: "decrire-le-contexte",
        title: "Describe the context too",
        blocks: [
          p(
            "Candidates do not only choose a job. They choose a team, a manager, a place and a pace. An engineer used to large groups will not experience a company of twenty people, where everything is decided in the corridor, in the same way.",
          ),
          p("Before starting the search, put in writing:"),
          ul(
            "the size of the team and the management style;",
            "travel, working hours and site constraints;",
            "the resources the person will really have;",
            "the reasons why the position is open.",
          ),
          p(
            "Presenting these points honestly, including the less comfortable ones, prevents early departures. A well-informed candidate who turns down your position is doing you a favour.",
          ),
        ],
      },
      {
        id: "accorder-les-decideurs",
        title: "Align the decision-makers before the first interview",
        blocks: [
          p(
            "Many recruitments stall at the end, when two decision-makers discover that they were not looking for the same person. Bring them together at the start: half an hour is enough. Agree on the criteria, the order of priority and how to decide if you disagree.",
          ),
          p(
            "Use the opportunity to set out the stages: who meets the candidates, in what order and with which questions. A clear process gives a serious image of the company and means that everyone receives an answer within a reasonable time.",
          ),
          p(
            "This preparation may seem long. Yet it becomes your best tool: it guides the advertisement, structures the interviews and serves as a reference for integration. That is why needs analysis is always the first step in our recruitment method.",
          ),
        ],
      },
    ],
    takeaways: [
      "Ask the people who know the work day to day, not only senior management.",
      "Keep four or five essential criteria, all of which can be checked.",
      "Describe the context frankly, constraints included.",
      "Bring the decision-makers into agreement before meeting the first candidate.",
    ],
  },
  "preparer-une-evolution-de-carriere": {
    title: "Preparing a career move without rushing",
    excerpt:
      "A wish for change, weariness, an unexpected offer: before deciding, a few simple steps can help you see more clearly.",
    intro:
      "The desire to move on rarely comes at the right time. It is born of one meeting too many, a colleague leaving or an offer received one evening. Yet it deserves better than a decision made in fatigue or enthusiasm. Here is a methodical way to prepare for what comes next.",
    sections: [
      {
        id: "comprendre-ce-qui-doit-changer",
        title: "Understand what needs to change",
        blocks: [
          p(
            "Wanting to leave is not a plan. It is a signal, and it needs to be interpreted. Is it the profession that no longer suits you, the company, the relationship with your manager, or simply your current workload? Each answer leads to a different decision.",
          ),
          p(
            "For two weeks, note down every evening what gave you energy and what drained it. The exercise takes three minutes. It reveals patterns that memory erases. You may discover that you still love your profession, but no longer the way you practise it.",
          ),
          quote("Wanting to leave is not a plan."),
        ],
      },
      {
        id: "faire-inventaire-de-ses-acquis",
        title: "Take stock of what you have learned",
        blocks: [
          p(
            "We often describe our careers through job titles. They say very little. Instead, take five achievements you are pleased with and describe them simply: the starting point, what you did, what changed.",
          ),
          p("Then read these accounts again, looking for:"),
          ul(
            "the skills that recur from one achievement to the next;",
            "the conditions in which you work best;",
            "the subjects on which your colleagues come to you for advice.",
          ),
          p(
            "This gives you solid material. It will feed into your CV, your interviews and, above all, your thinking. Also ask two or three people you trust what they see as your strengths: their answers are often surprising.",
          ),
        ],
      },
      {
        id: "tester-la-cible",
        title: "Test the goal before you leap",
        blocks: [
          p(
            "A profession always looks simpler from a distance. Before committing yourself, test your idea against reality. Meet people who do the job you are aiming for and ask them precise questions: what do they do on a Monday morning, what tires them, what do they wish they had known beforehand?",
          ),
          p(
            "Look too for ways to try things out on a small scale. A cross-functional project, covering for a colleague, a short course or voluntary work will tell you things that no amount of reading can replace.",
          ),
          p(
            "If the gap between your profile and your goal is still wide, that is not a failure. It is a distance to be covered. List what you are missing and separate what can be learned from what comes with experience.",
          ),
        ],
      },
      {
        id: "construire-un-plan",
        title: "Build a plan that fits your life",
        blocks: [
          p(
            "A good plan is a modest one. It takes account of your family, your finances and your energy. Break it down into short stages:",
          ),
          ol(
            "Choose a main goal and an acceptable fallback.",
            "Set one action a week, such as a call, an application or some reading.",
            "Plan a monthly review to adjust your direction.",
            "Decide in advance what would make you give up or speed up.",
          ),
          p(
            "Talk about it within your company too, if the climate allows. An internal move takes preparation, and your manager cannot guess what you hope for. Present what you would like to learn rather than what you want to leave behind.",
          ),
          p(
            "Finally, do not stay alone with your questions. An outside view helps you spot false certainties and stay on course when doubts return. That is precisely the role of coaching: not to decide for you, but to help you make an informed decision.",
          ),
        ],
      },
    ],
    takeaways: [
      "Identify what needs to change: the profession, the company, the relationship or the workload.",
      "Describe your achievements rather than your job titles.",
      "Meet people who do the job you are aiming for.",
      "Move forward in small steps, with regular reviews.",
    ],
  },
  "premiers-mois-dun-nouveau-manager": {
    title: "A new manager’s first months",
    excerpt:
      "Moving from expert to team leader calls for a different profession. Some guidance on finding your place without skipping stages.",
    intro:
      "People often become managers because they were good at their job. The day after the appointment, the rules change: it is no longer your own work that counts, but the work you make possible. This transition is demanding, and it can be prepared for.",
    sections: [
      {
        id: "ecouter-avant-de-transformer",
        title: "Listen before you change things",
        blocks: [
          p(
            "New managers feel under pressure to show quickly that they deserve their place. So they change, sometimes within days, an organisation they do not yet understand. Resist this temptation. Spend your first few weeks meeting each member of the team one to one.",
          ),
          p("Ask everyone the same questions and take notes:"),
          ul(
            "What works well and must be kept at all costs?",
            "What makes you lose time?",
            "What do you expect from me?",
          ),
          p(
            "At the end of this round, share what you have understood with the team. You will show that people have been heard, and correct any misunderstandings along the way.",
          ),
        ],
      },
      {
        id: "clarifier-les-regles",
        title: "Clarify the rules of the game",
        blocks: [
          p(
            "A team copes well with high standards. It copes badly with vagueness. Say clearly who decides what, which matters must come to you and which can be settled without you. Explain how you wish to be kept informed, and how often.",
          ),
          quote("A team copes well with high standards. It copes badly with vagueness."),
          p(
            "For each team member, set two or three priorities, no more. A useful priority describes an expected result and a deadline. “Improve order tracking” is still vague. “Every customer should know their delivery date when they order” gives a direction that everyone can understand.",
          ),
        ],
      },
      {
        id: "apprendre-a-deleguer",
        title: "Learn to delegate",
        blocks: [
          p(
            "The most common trap is to carry on doing your old job. It is reassuring, it is visible and you do it well. Meanwhile, nobody is looking after the team.",
          ),
          p("Delegating is not a matter of getting rid of a task. Proceed in four stages:"),
          ol(
            "Explain the expected result and why it matters.",
            "Check that the person has the time, information and resources they need.",
            "Agree on progress reviews, then let them work.",
            "Review the outcome together, even when everything has gone well.",
          ),
          p(
            "Accept that a task may be done differently from the way you would have done it. If the result is good, the method belongs to the person who chose it.",
          ),
        ],
      },
      {
        id: "installer-un-rythme",
        title: "Establish a rhythm of conversations",
        blocks: [
          p(
            "The most useful feedback is short and close to the facts. Describe what you observed, the effect it had and what you expect from now on. Do the same for what is going well: precise recognition is worth more than a general compliment.",
          ),
          p(
            "A regular one-to-one meeting, even a brief one, prevents tensions from building up. Let the person choose the first subject, then raise your own. This meeting is as much theirs as yours. Avoid cancelling it: it is often where the important things are said.",
          ),
          p(
            "Keep some time for yourself too. The role of manager can be isolating, especially when you are supervising former colleagues. Talking to other managers, taking a course or working with a coach helps you step back and avoid carrying everything alone.",
          ),
        ],
      },
    ],
    takeaways: [
      "Meet everyone before changing the organisation.",
      "Give each person two or three clear priorities.",
      "Delegate a result, not a way of working.",
      "Hold regular one-to-one meetings.",
    ],
  },
  "guide-cv": {
    title: "Writing a clear and convincing CV",
    excerpt:
      "Structure, wording, proofreading: the essentials of a CV that is quick and easy to read.",
    intro:
      "A recruiter skims a CV before reading it. Your aim is therefore simple: to let them understand within moments who you are, what you can do and what you are looking for.",
    sections: [
      {
        id: "structure",
        title: "Use a simple structure",
        blocks: [
          p(
            "One page is enough at the start of a career, and two pages suit a longer one. Choose a legible font, comfortable margins and an order that holds no surprises:",
          ),
          ol(
            "your contact details and the title of the position you are seeking;",
            "a three-line summary;",
            "your experience, from the most recent to the oldest;",
            "your education and training;",
            "your languages, tools and certifications.",
          ),
          p(
            "Avoid skill charts and rating bars. They take up space and say nothing about your real level.",
          ),
        ],
      },
      {
        id: "experiences",
        title: "Describe results, not tasks",
        blocks: [
          p(
            "For each position, give the employer, the place, the dates and one sentence of context. Then add three to five achievements. Begin each line with a verb: managed, negotiated, reduced, trained, built.",
          ),
          p(
            "Compare “Responsible for site monitoring” with “Monitored three housing projects, from preparation to handover”. The second version conveys scale and responsibility. Use figures when they are accurate, and only then.",
          ),
          quote("Use figures when they are accurate, and only then."),
        ],
      },
      {
        id: "adapter",
        title: "Adapt your CV to each opening",
        blocks: [
          p(
            "Reread the advertisement and pick out the five most important terms. If they match your experience, they should appear in your CV, in the same words. Move the achievements closest to the position higher up and shorten the others.",
          ),
          p(
            "Adapting does not mean embellishing. An exaggerated skill is exposed at the technical interview and casts doubt on everything else. If you are a beginner in a field, simply say so: “basic knowledge” is an honest phrase.",
          ),
        ],
      },
      {
        id: "relecture",
        title: "Proofread before sending",
        blocks: [
          p("Before you send it, take ten minutes to check these points:"),
          ul(
            "the dates follow on from each other and any gaps are explained in a few words;",
            "the phone number and email address are correct;",
            "the file is in PDF format and bears your name;",
            "someone else has checked the spelling.",
          ),
          p(
            "Finally, read your CV aloud. A sentence that is hard to say is a sentence to rewrite. Keep a full version of your career history: you can draw on it for each new application, without starting from scratch.",
          ),
        ],
      },
    ],
    takeaways: [
      "A classic, well-spaced structure is easier to read than an original layout.",
      "Each position shows a context, an action and a result.",
      "The words of the advertisement should appear in your CV if they are true.",
    ],
  },
  "guide-lettre-de-motivation": {
    title: "Writing a useful covering letter",
    excerpt: "Three paragraphs are enough, provided you talk about the job as much as yourself.",
    intro:
      "A covering letter does not repeat the CV. It explains why this position, in this company, makes sense for you now. Short and precise, it can make the difference between two similar backgrounds.",
    sections: [
      {
        id: "avant-ecrire",
        title: "Do your research before writing",
        blocks: [
          p(
            "Spend some time on the company: its business, its recent projects, its locations. Reread the advertisement and identify the problem the recruitment is meant to solve. A team is growing, a site is opening, a manager is leaving: your letter will respond to that situation.",
          ),
          p(
            "If you are replying to a recruitment firm and the company is not named, concentrate on the profession, the sector and the location. Nobody will blame you for not knowing a name that is not given.",
          ),
        ],
      },
      {
        id: "trois-paragraphes",
        title: "Build three paragraphs",
        blocks: [
          ol(
            "The position: what you have understood of the need and what attracts you.",
            "You: one or two experiences that respond directly to that need.",
            "What comes next: your availability and your wish to discuss it in person.",
          ),
          p(
            "The second paragraph is the most important. Choose an example and tell it in a few sentences: the situation, what you did, what came of it. One precise story is worth more than a list of qualities.",
          ),
          quote("One precise story is worth more than a list of qualities."),
        ],
      },
      {
        id: "ton",
        title: "Find the right tone",
        blocks: [
          p(
            "Write as you would speak to a manager you respect: politely, simply and without old-fashioned phrases. Replace “I am taking the liberty of submitting my application” with a sentence that says something about the position.",
          ),
          p("A few habits to avoid:"),
          ul(
            "adjectives without evidence, such as rigorous, dynamic or motivated;",
            "flattering the company;",
            "apologising for a skill you lack;",
            "sending the same letter everywhere.",
          ),
          p(
            "If you are changing profession, say why in one sentence and show what your previous experience brings to the new position.",
          ),
        ],
      },
      {
        id: "verifier",
        title: "Check the essentials",
        blocks: [
          p(
            "A letter should be between half a page and one page long. Check the recipient’s name, the exact job title and the spelling. Leave the text for a few hours, then reread it from the recruiter’s point of view: do they understand why you?",
          ),
          p(
            "If you are applying by email, put the essentials in the body of the message, in a few lines, and attach the letter as a PDF with your CV. Give the job title in the subject line.",
          ),
        ],
      },
    ],
    takeaways: [
      "Talk about the company’s need before you talk about yourself.",
      "Rely on a real and precise example.",
      "One page at most, reread with fresh eyes.",
    ],
  },
  "guide-entretien-embauche": {
    title: "Succeeding in a job interview",
    excerpt:
      "Preparing your examples, listening, asking questions: an interview is a conversation.",
    intro:
      "An interview is not an exam. It is a conversation between two parties trying to find out whether they can work together. Good preparation leaves you freer to listen and to answer naturally.",
    sections: [
      {
        id: "preparer",
        title: "Prepare five examples",
        blocks: [
          p(
            "Recruiters are interested in what you have actually done. Prepare five varied work situations: a success, a difficulty, a disagreement, a mistake and a piece of teamwork.",
          ),
          p("For each one, remember four things:"),
          ul(
            "the context, in one sentence;",
            "your exact role;",
            "what you decided or achieved;",
            "the result and what you learned from it.",
          ),
          p("These examples will serve you for most questions, even unexpected ones."),
        ],
      },
      {
        id: "pendant",
        title: "Answer precisely",
        blocks: [
          p(
            "Listen to the whole question. Take a second before answering, and ask for clarification if you need it. A two-minute answer is usually enough: the interviewer will follow up if they want to know more.",
          ),
          p(
            "If you do not know, say so and explain how you would look for the answer. Admitting a limit inspires more confidence than an approximate answer.",
          ),
          quote("Admitting a limit inspires more confidence than an approximate answer."),
          p(
            "Speak about your former employers with restraint. You can explain a departure without blaming anyone: describe what you are looking for now, and what those experiences gave you.",
          ),
        ],
      },
      {
        id: "questions",
        title: "Ask your own questions",
        blocks: [
          p(
            "Your questions show how well you understand the position. They also help you decide. You might ask, for example:",
          ),
          ul(
            "What will the priorities be in the first few months?",
            "How is the team organised?",
            "What makes this position difficult?",
            "What are the next stages of the recruitment process?",
          ),
          p(
            "Pay has its place in the conversation. Find out beforehand about practices in the sector and state a considered expectation, without aggression or embarrassment.",
          ),
        ],
      },
      {
        id: "apres",
        title: "Keep in touch after the interview",
        blocks: [
          p(
            "On the same day, note down your impressions, the strong points of the conversation and any questions left open. Then send a short message of thanks that restates your interest and, if necessary, completes an answer.",
          ),
          p(
            "If you are turned down, politely ask for feedback. It will help you in future, and a relationship that is well maintained can lead to another offer.",
          ),
        ],
      },
    ],
    takeaways: [
      "Five well-prepared examples cover most questions.",
      "A short, honest answer is better than a long speech.",
      "Your questions matter as much as your answers.",
    ],
  },
};
