/**
 * Feature Groups
 * Avni's features for the Features page, grouped by what an organisation wants to do.
 * Recordings in public/img/features/app-2026 are from Avni 18.3 (Dec 2026) with made-up demo
 * data; each .mp4 has a .webp poster of the same name. Older stills are in public/img/features.
 */

export interface FeatureMedia {
  src: string;
  alt: string;
  frame?: 'phone' | 'browser'; // recordings: shown inside a phone or browser frame
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  media: FeatureMedia[];
  link?: { label: string; href: string };
}

export interface FeatureGroup {
  id: string;
  title: string;
  summary: string;
  features: Feature[];
}

export const featureGroups: FeatureGroup[] = [
  {
    id: 'build',
    title: 'Build your app',
    summary: 'Set up Avni to match your programme, in the browser, without writing code',
    features: [
      {
        id: 'model-your-programme',
        title: 'Model your programme',
        description: 'Define the people, households, groups and places you work with, the programmes they enrol in and the visits they get. Much more than forms and case management.',
        media: [
          { src: '/img/features/app-2026/12-web-model-programme.mp4', alt: 'Setting up subject types, programmes and visit types in App Designer', frame: 'browser' },
          { src: '/img/features/data-model-1.webp', alt: 'Programme model: a beneficiary enrolled in pregnancy and child programmes' },
          { src: '/img/features/data-model-3.webp', alt: 'Household model with members and their relationships' },
        ],
      },
      {
        id: 'design-in-browser',
        title: 'Design forms in your browser',
        description: 'Create and change forms, questions and your data model from the web app. Your field workers get the changes on their next sync.',
        media: [
          { src: '/img/features/app-2026/13-web-form-designer.mp4', alt: 'A form in App Designer: pages, questions, and a show-or-hide rule built without code', frame: 'browser' },
        ],
      },
      {
        id: 'powerful-forms',
        title: 'Powerful forms',
        description: 'Questions appear only when they apply, values like BMI or date of birth fill in by themselves, and checks catch mistakes before the form is saved.',
        media: [
          { src: '/img/features/app-2026/04-bmi-calculated.mp4', alt: 'BMI and nutrition status worked out as height and weight are entered', frame: 'phone' },
          { src: '/img/features/app-2026/01-registration-form.mp4', alt: 'Date of birth filled in from age, and a question that appears only for the chosen village', frame: 'phone' },
          { src: '/img/features/app-2026/02-validation.mp4', alt: 'Required questions flagged before the form can move on', frame: 'phone' },
        ],
      },
      {
        id: 'reuse-programmes',
        title: 'Start from an existing programme',
        description: 'Copy another organisation’s Avni setup, such as a maternal and child health programme, and adapt it instead of starting from scratch.',
        media: [
          { src: '/img/features/app-2026/11-web-templates.mp4', alt: 'Ready-made templates in App Designer, such as Maternal and Child Health', frame: 'browser' },
        ],
      },
    ],
  },
  {
    id: 'field',
    title: 'Work in the field',
    summary: 'A mobile app built for field workers in places with poor connectivity',
    features: [
      {
        id: 'offline',
        title: 'Works fully offline',
        description: 'Every feature works without the internet. Field workers collect data all day and sync when they find a signal.',
        media: [
          { src: '/img/features/app-2026/07-sync.mp4', alt: 'Syncing when the phone is back online, and the sync status of each kind of record', frame: 'phone' },
        ],
      },
      {
        id: 'languages',
        title: 'In your field workers’ languages',
        description: 'Run one programme in several languages, with a translation manager to keep them up to date.',
        media: [
          { src: '/img/features/app-2026/06-language-gujarati.mp4', alt: 'Switching the field app to Gujarati', frame: 'phone' },
        ],
      },
      {
        id: 'search-dashboard',
        title: 'Find people and plan the day',
        description: 'Search people by name, phone number, ID or anything you choose, and see the day’s work, like overdue visits, on the field worker dashboard.',
        media: [
          { src: '/img/features/app-2026/05-search.mp4', alt: 'Searching by name and opening a person’s profile', frame: 'phone' },
          { src: '/img/features/app-2026/03-dashboard-profile-visit.mp4', alt: 'From the day’s dashboard to an overdue visit', frame: 'phone' },
        ],
      },
      {
        id: 'identifiers',
        title: 'IDs generated in the field',
        description: 'Assign each field worker a range of IDs, and the app generates unique IDs for new registrations, even offline.',
        media: [{ src: '/img/features/identifier-assignment.webp', alt: 'Assigning ID ranges to field workers' }],
      },
      {
        id: 'attendance',
        title: 'Take attendance',
        description: 'Record attendance for any group, such as a class, a self-help group or a training batch.',
        media: [
          { src: '/img/features/app-2026/10-attendance.mp4', alt: 'Marking a student absent and recording the reason', frame: 'phone' },
        ],
      },
    ],
  },
  {
    id: 'guide',
    title: 'Guide field workers',
    summary: 'The app helps field workers decide what to do next, not just record data',
    features: [
      {
        id: 'decision-support',
        title: 'Decision support',
        description: 'Add your own rules to flag high-risk cases and recommend actions, so every field worker follows the same protocol.',
        media: [
          { src: '/img/features/app-2026/09-growth-chart.mp4', alt: 'A child flagged as severely underweight with danger signs, then the growth chart', frame: 'phone' },
          { src: '/img/features/app-2026/08-summary-decision-support.mp4', alt: 'Anaemia and nutrition status worked out from the last visit', frame: 'phone' },
        ],
      },
      {
        id: 'counselling',
        title: 'Counselling checklists',
        description: 'Step-by-step checklists help field workers counsel beneficiaries on topics like nutrition, hygiene or addiction.',
        media: [
          { src: '/img/features/counselling2.webp', alt: 'Counselling checklist on menstrual hygiene' },
          { src: '/img/features/counselling1.webp', alt: 'Counselling checklist on addiction' },
        ],
      },
      {
        id: 'scheduling',
        title: 'Visit scheduling',
        description: 'Follow-up visits are scheduled automatically from your rules, and field workers can adjust them. Overdue visits stand out.',
        media: [
          { src: '/img/features/app-2026/03-dashboard-profile-visit.mp4', alt: 'Overdue visits on the dashboard, then starting one from the person’s profile', frame: 'phone' },
        ],
      },
    ],
  },
  {
    id: 'data',
    title: 'Use your data',
    summary: 'All field data in one place, ready for reports, exports and other systems',
    features: [
      {
        id: 'central-database',
        title: 'One central database',
        description: 'Data from every field worker comes together in one place. Download exports, including the full history of each person or case.',
        media: [
          { src: '/img/features/app-2026/14-web-data-export.mp4', alt: 'Choosing a programme and visit type for a data export', frame: 'browser' },
        ],
      },
      {
        id: 'reports',
        title: 'Reports and dashboards',
        description: 'Build reports and dashboards on your programme data with Metabase or Superset, set up for you on the Avni cloud.',
        media: [
          { src: '/img/2026-05-05-purna-clinic-tide-trust-dangs/encounters-growth-graph.webp', alt: 'Monthly visits recorded at Purna Clinic, from an Avni report' },
        ],
      },
      {
        id: 'api',
        title: 'API',
        description: 'Pull data out of Avni into your other systems with a REST and JSON API.',
        media: [],
        link: { label: 'API guide', href: 'https://avni.readme.io/docs/api-guide' },
      },
    ],
  },
  {
    id: 'security',
    title: 'Keep data safe',
    summary: 'Data stays in India, and you control who sees and changes what',
    features: [
      {
        id: 'access-control',
        title: 'Access control',
        description: 'Decide which user groups can view, register, edit or delete each kind of record. Log in with OTP.',
        media: [
          { src: '/img/features/app-2026/15-web-access-control.mp4', alt: 'A user group’s permissions for each kind of record, programme and visit', frame: 'browser' },
        ],
      },
      {
        id: 'data-in-india',
        title: 'Data stored in India',
        description: 'All data is stored in India, with backups at a second location in India, and encrypted on our servers. We are preparing Avni for India’s DPDP Act.',
        media: [],
        link: { label: 'Data protection and the DPDP Act', href: '/data-protection' },
      },
      {
        id: 'audit-trail',
        title: 'Every change recorded',
        description: 'Each record shows who created it and who last changed it, and only users you authorise can download data in bulk.',
        media: [],
      },
    ],
  },
  {
    id: 'health',
    title: 'For health programmes',
    summary: 'Ready-made features you can switch on for health work',
    features: [
      {
        id: 'growth-charts',
        title: 'WHO growth charts',
        description: 'Plot each child’s weight and height on WHO standard growth charts to spot malnutrition early.',
        media: [
          { src: '/img/features/app-2026/09-growth-chart.mp4', alt: 'Weight for age, height for age and weight for height on WHO charts', frame: 'phone' },
        ],
      },
      {
        id: 'immunisation',
        title: 'Immunisation schedules',
        description: 'Track standard vaccinations, see what is due or overdue, and add your own vaccines.',
        media: [
          { src: '/img/features/app-2026/17-immunisation.mp4', alt: 'A child’s vaccinations: overdue, missed and due, with dates', frame: 'phone' },
        ],
      },
    ],
  },
];
