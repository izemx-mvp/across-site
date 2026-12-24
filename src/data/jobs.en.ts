import type { JobLabels, JobText } from "./jobs";

export const jobLabelsEn: JobLabels = {
  facets: {
    metier: { label: "Profession", all: "All professions" },
    secteur: { label: "Sector", all: "All sectors" },
    ville: { label: "Location", all: "All cities" },
    contrat: { label: "Contract", all: "All contracts" },
  },
  metier: {
    works: "Works management",
    estimating: "Cost estimating",
    engineering: "Engineering",
    hr: "Human resources",
    maintenance: "Maintenance",
    qse: "Quality, safety, environment",
  },
  secteur: {
    construction: "Construction and public works",
    engineering: "Engineering",
    industry: "Industry",
    services: "Services",
  },
  ville: {
    casablanca: "Casablanca",
    rabat: "Rabat",
    marrakech: "Marrakech",
    tanger: "Tangier",
    kenitra: "Kenitra",
    agadir: "Agadir",
    abidjan: "Abidjan",
  },
  contrat: { permanent: "Permanent", "fixed-term": "Fixed-term", assignment: "Assignment" },
  pays: { ma: "Morocco", ci: "Côte d’Ivoire" },
};

export const jobTextsEn: Record<string, JobText> = {
  "charge-etudes-de-prix-casablanca": {
    title: "Cost estimator",
    experience: "3 to 5 years",
    mission:
      "Within the design office of a construction company, you price building projects and contribute to the technical and commercial quality of the bids submitted.",
    responsibilities: [
      "Analyse tender documents and identify sensitive points",
      "Prepare quantity take-offs and direct cost estimates",
      "Consult suppliers and subcontractors, then compare their offers",
      "Write technical submissions with the works teams",
      "Hand the project over to the site team once the contract is signed",
    ],
    profile: [
      "Training in civil engineering or construction economics",
      "Experience of estimating across all building trades",
      "Command of Excel and of quantity take-off software",
      "Analytical mind and respect for submission deadlines",
    ],
  },
  "conducteur-de-travaux-tce-rabat": {
    title: "Works manager, all trades",
    experience: "5 to 8 years",
    mission:
      "You manage all the trades involved in a building project, from site preparation to the clearance of the final snags.",
    responsibilities: [
      "Prepare the site and draw up the overall schedule",
      "Coordinate subcontractors and lead weekly meetings",
      "Monitor the budget, progress claims and contract variations",
      "Check the quality of the work and the application of safety rules",
      "Organise the handover and the clearance of snags",
    ],
    profile: [
      "Engineer or senior technician in building construction",
      "Management of at least one project covering all trades",
      "Ability to make decisions and keep to a schedule",
      "At ease working with project designers and clients",
    ],
  },
  "ingenieur-genie-civil-casablanca": {
    title: "Civil engineer",
    experience: "2 to 5 years",
    mission:
      "You work on the design and monitoring of reinforced concrete structures, as part of a multidisciplinary engineering team.",
    responsibilities: [
      "Produce design calculations and check load assumptions",
      "Check formwork and reinforcement drawings",
      "Answer technical questions from the site",
      "Take part in coordination meetings with the other work packages",
    ],
    profile: [
      "Degree in civil engineering",
      "Experience with structural design software",
      "Good knowledge of the Eurocodes",
      "Rigour and a taste for teamwork",
    ],
  },
  "chef-de-chantier-gros-oeuvre-marrakech": {
    title: "Site supervisor, structural works",
    experience: "5 years or more",
    mission:
      "You supervise the structural works teams on a building project and ensure the progress, quality and safety of the site every day.",
    responsibilities: [
      "Organise the daily work of teams and machinery",
      "Check setting out, formwork, reinforcement and concrete pouring",
      "Plan supplies ahead with the works manager",
      "Lead safety briefings and make sure instructions are followed",
      "Keep daily reports up to date",
    ],
    profile: [
      "Technical training in building construction or equivalent site experience",
      "Proven experience supervising structural works teams",
      "Ability to read plans and command of working methods",
      "Natural authority and good organisation",
    ],
  },
  "responsable-ressources-humaines-casablanca": {
    title: "Human resources manager",
    experience: "5 to 8 years",
    mission:
      "Reporting to senior management, you structure the HR function of a service company and support managers in their daily work.",
    responsibilities: [
      "Lead the recruitment and integration of staff",
      "Oversee personnel administration and payroll preparation",
      "Build the training plan with team leaders",
      "Advise managers on individual situations",
      "Monitor HR indicators and suggest improvements",
    ],
    profile: [
      "Higher education in human resources or management",
      "General experience across the HR function",
      "Good knowledge of Moroccan employment law",
      "Listening skills, discretion and the ability to make decisions",
    ],
  },
  "charge-de-recrutement-rabat": {
    title: "Recruitment officer",
    experience: "1 to 3 years",
    mission:
      "You handle a variety of recruitment assignments, from defining the need to integration, working directly with team leaders.",
    responsibilities: [
      "Write and publish job advertisements",
      "Search for candidates and screen profiles by phone",
      "Conduct interviews and write reports",
      "Inform every candidate of the outcome of their application",
    ],
    profile: [
      "Training in human resources or occupational psychology",
      "Initial experience in a recruitment firm or a company",
      "Very good French, fluent Arabic",
      "Good organisation and listening skills",
    ],
  },
  "responsable-maintenance-industrielle-tanger": {
    title: "Industrial maintenance manager",
    experience: "5 to 8 years",
    mission:
      "You run the maintenance department of a production site and ensure the long-term availability of its equipment.",
    responsibilities: [
      "Define and monitor the preventive maintenance plan",
      "Organise call-outs and on-call duty",
      "Supervise and develop the team of technicians",
      "Manage the budget, spare parts and contractors",
      "Suggest ways to make production lines more reliable",
    ],
    profile: [
      "Engineer in industrial, mechanical or electromechanical engineering",
      "Experience of supervising teams in an industrial environment",
      "Experience with a computerised maintenance management system",
      "Methodical, responsive and hands-on",
    ],
  },
  "ingenieur-methodes-kenitra": {
    title: "Methods engineer",
    experience: "2 to 5 years",
    mission:
      "You improve the workstations, flows and working methods of a production unit, together with the shop-floor teams.",
    responsibilities: [
      "Analyse times, flows and movements at the workstation",
      "Write process sheets and operating procedures",
      "Lead continuous improvement projects",
      "Support the launch of new products",
    ],
    profile: [
      "Degree in industrial or mechanical engineering",
      "Knowledge of continuous improvement tools",
      "Ability to persuade with facts",
      "Professional English an advantage",
    ],
  },
  "responsable-qse-agadir": {
    title: "QSE manager",
    experience: "3 to 5 years",
    mission:
      "You bring the quality, safety and environmental policy of an industrial site to life and support the teams in applying it.",
    responsibilities: [
      "Update procedures and the risk assessment document",
      "Carry out internal audits and monitor action plans",
      "Train the teams and raise their awareness",
      "Analyse incidents and suggest preventive measures",
    ],
    profile: [
      "Training in quality, health, safety or environment",
      "Knowledge of ISO 9001, 14001 and 45001 standards",
      "Teaching skills and a regular presence in the field",
      "Good writing skills",
    ],
  },
  "ingenieur-electricite-abidjan": {
    title: "Electrical engineer",
    experience: "5 years or more",
    mission:
      "You oversee the power and low-current packages of a commercial building project, from detailed design to commissioning.",
    responsibilities: [
      "Check detailed designs and power balances",
      "Monitor the works and approve equipment choices",
      "Coordinate interfaces with the other technical packages",
      "Prepare testing and commissioning",
    ],
    profile: [
      "Degree in electrical engineering",
      "Experience of commercial or industrial projects",
      "Willingness to travel within West Africa",
      "Independence and rigorous reporting",
    ],
  },
};
