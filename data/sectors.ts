/**
 * Sectors
 * Sectors on the Solutions page. Each sector's case studies are added automatically from
 * content/case-studies (matched on their `sector`). Edit the text here, sector by sector.
 * `programmes` lists the kinds of programmes run on Avni, each linking to the organisations'
 * case studies or blog posts (a programme with no story yet has no examples).
 * The page groups `programmes` by organisation: one card per organisation, with every programme
 * it runs, so write each organisation's name the same way every time.
 * Optional: `headline` above the text, `stats` (impact numbers, with their source), `featured` organisations shown first (their case study slugs), and
 * `seoTitle` / `seoDescription` for search results (the title is used as written, no "| Avni" added).
 */

export interface ProgrammeExample {
  name: string;
  href: string;
}

export interface Programme {
  name: string;
  examples: ProgrammeExample[];
}

// A number shown under "Impact at a glance". `source` and `href` record where it comes from, for
// the team (not shown on the page). Set `confirmed: false` to keep a number off the page until its
// owner has checked it.
export interface Stat {
  value: string;
  label: string;
  source: string;
  href?: string;
  confirmed?: boolean;
}

export interface Sector {
  name: string;
  headline?: string;
  description: string[];
  stats?: Stat[];
  programmes?: Programme[];
  featured?: string[];
  seoTitle?: string;
  seoDescription?: string;
}

// Each sector's address: 'Water & Sanitation' -> /solutions/water-sanitation/
export const sectorSlug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const sectors: Sector[] = [
  {
    name: 'Education',
    description: [
      'Education programmes run across schools, anganwadis and community learning centres, often in remote and tribal areas. When attendance, learning levels and teacher support are tracked on paper, it is hard to see which children are falling behind, which classrooms need help, and whether the programme is working.',
      'With Avni, field teams record attendance, assessments and classroom observations on their phones, even offline, and follow each child or teacher over time. Programme managers and government partners see learning gaps across schools in real time and target support where it is needed, at the scale of a whole state.',
    ],
    programmes: [
      {
        name: 'Classroom observation and teacher development',
        examples: [
          { name: 'Leadership for Equity, Andhra Pradesh', href: '/resources/case-studies/classroom-observation-tool-for-andhra-pradesh/' },
          { name: 'Teach Nagaland', href: '/blog/2024-12-20-avni-in-2024/' },
        ],
      },
      {
        name: 'Foundational literacy, numeracy and life skills',
        examples: [
          { name: 'CInI (Tata Trusts)', href: '/resources/case-studies/2024-09-19-Scaling-Rural-Education/' },
        ],
      },
      {
        name: 'Early childhood care and creches',
        examples: [
          { name: 'Mobile Creches', href: '/blog/2024-01-05-a-review-of-2023/' },
          { name: 'BHS Phulwari', href: '/blog/2023-07-14-avni-sprint-udaipur-day-2/' },
        ],
      },
      {
        name: 'Community education for children',
        examples: [
          { name: 'Animedh Charitable Trust', href: '/blog/2025-10-31-ACT-Transformation-with-Avni/' },
        ],
      },
    ],
  },
  {
    name: 'Healthcare',
    // Text from Anjali's Health sector page draft (Dec 2026)
    headline: 'Better community healthcare starts with connected data.',
    description: [
      'Avni helps health organisations track individuals, identify high-risk cases, manage referrals and follow-ups, and monitor programme outcomes, even offline. Born out of community healthcare in India, it helps organisations such as ASHWINI, SEWA Rural, IHMP and JSS digitise their field operations and deliver more coordinated care.',
      'Without it, patient information is scattered across paper registers, spreadsheets and separate systems. High-risk individuals are hard to identify, referrals and follow-ups get missed, and manual reporting makes it difficult to see service coverage, find gaps and track programme outcomes.',
      'With Avni, frontline workers record home visits, screenings and camps without internet, and each person keeps one connected health history across visits and programmes. Programme rules, growth charts and calculated health indicators flag high-risk cases; visits, referrals and follow-ups are scheduled for the worker; and dashboards show key health indicators and service coverage. Forms, health protocols and languages are set up to fit each programme.',
    ],
    stats: [
      // Anjali marked 33+ 'to be validated'; shown for now (22 Dec 2026)
      { value: '33+', label: 'health projects supported', source: 'Avni team' },
      { value: '79,000', label: 'children tracked in APF Odisha’s nutrition programme', source: 'APF Odisha case study', href: '/resources/case-studies/2025-05-28-bridging-the-nutrition-gap-apf-odisha/' },
      { value: '22,000', label: 'pregnant women enrolled through APF Odisha', source: 'APF Odisha case study', href: '/resources/case-studies/2025-05-28-bridging-the-nutrition-gap-apf-odisha/' },
      { value: '25,000', label: 'people screened for sickle cell disease by Jan Swasthya Sahyog', source: 'JSS case study', href: '/resources/case-studies/avni-for-sickle-cell-disease-screening-and-treatment/' },
    ],
    programmes: [
      {
        name: 'Maternal, newborn and child health',
        examples: [
          { name: 'Calcutta Kids', href: '/resources/case-studies/calcutta-kids-avni-implemented-for-maternal-and-child-health-program/' },
          { name: 'APF Odisha', href: '/resources/case-studies/2025-05-28-bridging-the-nutrition-gap-apf-odisha/' },
          { name: 'ASHWINI', href: '/blog/how-avni-has-become-pillar-of-community-MIS-at-ASHWINI/' },
        ],
      },
      {
        name: 'Nutrition and growth monitoring',
        examples: [
          { name: 'JNPCT', href: '/resources/case-studies/use-of-avni-in-jnpct-malnutrition-project-case-study/' },
          { name: 'APF Odisha', href: '/resources/case-studies/2025-05-28-bridging-the-nutrition-gap-apf-odisha/' },
        ],
      },
      {
        name: 'Adolescent health and sexual and reproductive health and rights',
        examples: [
          { name: 'IHMP Pachod', href: '/resources/case-studies/2025-05-02-ihmp-strengthening-adolescent-health/' },
          { name: 'SEWA Rural', href: '/blog/2024-06-25-digitising-adolescent-community-program-using-avni/' },
        ],
      },
      {
        name: 'Non-communicable diseases',
        examples: [
          { name: 'Yenepoya', href: '/blog/2024-06-20-yenepoya-visit/' },
          { name: 'ASHWINI', href: '/blog/2026-06-16-inside-ashwini-community-healthcare-nilgiris/' },
          { name: 'Purna Clinic', href: '/resources/case-studies/2026-05-05-purna-clinic-tide-trust-dangs/' },
        ],
      },
      {
        name: 'Cancer screening and referral',
        examples: [
          { name: 'Yenepoya', href: '/blog/2024-06-20-yenepoya-visit/' },
        ],
      },
      {
        name: 'Sickle cell disease and tuberculosis',
        examples: [
          { name: 'Jan Swasthya Sahyog', href: '/resources/case-studies/avni-for-sickle-cell-disease-screening-and-treatment/' },
          { name: 'ASHWINI', href: '/blog/how-avni-has-become-pillar-of-community-MIS-at-ASHWINI/' },
        ],
      },
      {
        name: 'Mental health, disability and rehabilitation',
        examples: [
          { name: 'ASHWINI', href: '/blog/2026-06-16-inside-ashwini-community-healthcare-nilgiris/' },
          { name: 'Animedh Charitable Trust', href: '/blog/2025-10-31-ACT-Transformation-with-Avni/' },
        ],
      },
      {
        name: 'Eye care and vision screening',
        examples: [
          { name: 'Project Chashma', href: '/resources/case-studies/2024-05-22-empowering-vision-care-chashma-tech4dev/' },
        ],
      },
      {
        name: 'Mobile medical units and health camps',
        examples: [
          { name: 'Institute of Public Health, Kollegal', href: '/blog/2025-06-12-field-visit-to-kollegal-government-hospital/' },
        ],
      },
      {
        name: 'Public health research and demographic surveillance',
        examples: [
          { name: 'Yenepoya', href: '/blog/2024-06-20-yenepoya-visit/' },
        ],
      },
      {
        name: 'Healthcare access and government health scheme enrolment',
        examples: [],
      },
      {
        name: 'Primary care in remote villages',
        examples: [
          { name: 'Purna Clinic', href: '/resources/case-studies/2026-05-05-purna-clinic-tide-trust-dangs/' },
          { name: 'Lok Biradari Prakalp', href: '/resources/case-studies/2019-09-02-prescription-tool/' },
        ],
      },
    ],
    featured: ['2025-05-28-bridging-the-nutrition-gap-apf-odisha', '2025-05-02-ihmp-strengthening-adolescent-health'],
    seoTitle: 'Community Health Programme Management Software | Avni',
    seoDescription: 'Manage health programmes, screenings, referrals and follow-ups with Avni, an open-source, offline-first digital health platform for NGOs.',
  },
  {
    name: 'Water & Sanitation',
    description: [
      'Water and sanitation programmes build and look after physical assets, such as water bodies, household tap connections and toilets, across hundreds of villages and settlements. With work spread over many sites and seasons, it is hard to know on paper which work is done and verified, and whether the assets keep working.',
      'With Avni, field teams record each site with photos and location, follow work like desilting or tap connections from start to finish, and capture household and community details along the way. Programme teams, partners and funders see progress across every site and district in one place.',
    ],
    programmes: [
      {
        name: 'Restoring water bodies',
        examples: [
          { name: 'ATECF', href: '/resources/case-studies/2025-04-30-restoring-waterbodies-avni-atecf/' },
          { name: 'Government of Maharashtra', href: '/resources/case-studies/dam-and-water-bodies-desilting-work-monitoring-1/' },
        ],
      },
      {
        name: 'Drinking water for every household',
        examples: [
          { name: 'Arghyam, Jal Jeevan Mission', href: '/resources/case-studies/2024-11-11-jal-jeevan-mission-arghyam/' },
        ],
      },
      {
        name: 'Sanitation and housing in urban slums',
        examples: [
          { name: 'Shelter Associates', href: '/blog/shelter-journey-remoulding-data-collection-paper-kobotoolbox-avni/' },
        ],
      },
    ],
  },
  {
    name: 'Agriculture',
    description: [
      'Agriculture programmes support farmers across scattered villages and changing seasons, with inputs, training, water and soil improvement. Knowing which farmers were reached, what support they received and what changed on their land is hard to keep track of on paper.',
      'With Avni, field teams register farmers and their land, record visits, trainings and support, and follow results season after season, even offline. Programme teams can see which farmers benefited and show the change on the ground.',
    ],
    programmes: [
      {
        name: 'Silt from water bodies for farmland',
        examples: [
          { name: 'ATECF', href: '/blog/2026-10-01-jal-chaupal-2026/' },
        ],
      },
    ],
  },
  {
    name: 'Waste Management',
    description: [
      'Waste pickers keep cities clean, yet their work often goes unrecognised. Many have no identity documents, so they are left out of government schemes and services. Organisations that support them need to keep track of people, documents and services across many sites, and paper records get lost and slow down follow-ups.',
      'With Avni, field teams register waste pickers with digital profiles, track access to services such as KYC and scheme enrolment, and follow up from the field, even offline. Dashboards and exports show progress across projects at a glance.',
    ],
    programmes: [
      {
        name: 'Rights and services for waste pickers',
        examples: [
          { name: 'Hasiru Dala', href: '/resources/case-studies/2025-08-01-empowering-waste-pickers/' },
        ],
      },
    ],
  },
  {
    name: 'Social Security',
    description: [
      'Millions of eligible families miss out on government schemes, such as health insurance, ration cards and pensions, because of paperwork, low awareness and hard-to-reach offices. NGOs help them apply and follow up, often over many visits and many schemes.',
      'With Avni, field workers find out which schemes a family is eligible for, track each application until the benefit is received, and follow up even offline. Organisations see how many people they have helped, with which schemes, and where applications are stuck.',
    ],
    programmes: [
      {
        name: 'Access to health insurance schemes',
        examples: [
          { name: 'Project Potential', href: '/resources/case-studies/2024-11-27-Project-Potential-Bihar-Health-Access-Digitisation-Case-study/' },
        ],
      },
      {
        name: 'Relief and entitlements in emergencies',
        examples: [
          { name: 'Maha PECOnet', href: '/resources/case-studies/mahapeconet-use-of-avni-in-covid-relief/' },
        ],
      },
    ],
  },
  {
    name: 'Livelihood',
    description: [
      'Livelihood programmes work with artisans, self-help groups, farmers and small producers over months and years. Keeping track of who was trained, what they produce, what material and support reached them, and how their work is growing is hard on paper and scattered spreadsheets, and harder still to show to funders.',
      'With Avni, field teams register each person or group, record trainings, production, material and sales, and follow their progress over time, even offline. Programme teams see everything in one place, so the change in people’s livelihoods becomes something they can track and show.',
    ],
    programmes: [
      {
        name: 'Women artisans and handicraft enterprises',
        examples: [
          { name: 'Udgam Handicrafts', href: '/blog/2026-08-06-udgam-handicrafts-mumbai/' },
        ],
      },
      {
        name: 'Community development and material distribution',
        examples: [
          { name: 'Goonj', href: '/resources/case-studies/2025-09-03-how-goonj-uses-avni/' },
        ],
      },
    ],
  },
  {
    name: 'Child Protection',
    description: [
      'Child protection programmes work with children at risk of labour, trafficking, child marriage and dropping out of school. Each child’s situation changes over time, and following them across families, schools and services is hard on paper.',
      'With Avni, field workers keep a record for each child and family, note risks and follow-ups, and make sure no case is lost. Access control keeps sensitive information visible only to the people who need it.',
    ],
    programmes: [
      {
        name: 'Children in tea plantations',
        examples: [
          { name: 'Save the Children', href: '/blog/2021-12-30-savethechildren-golive/' },
        ],
      },
    ],
  },
  {
    name: 'Legal Aid',
    description: [
      'Legal aid organisations help people who cannot otherwise reach justice, such as survivors of violence, workers and marginalised communities. Each case moves through many steps over months or years, with documents, hearings and follow-ups that are easy to lose track of on paper.',
      'With Avni, paralegals and field teams register cases, record each step and the next date, and follow up with clients from the field. Managers see every open case and where it stands.',
    ],
  },
  {
    name: 'Human Rights',
    description: [
      'Human rights organisations document violations, support survivors and help communities claim their rights. This work needs careful, consistent records collected in the field, often in places with poor connectivity and from people who must be protected.',
      'With Avni, field teams document cases in a structured way, even offline, track support and follow-up, and control exactly who can see sensitive information. The organisation gets reliable evidence for advocacy and action.',
    ],
  },
  {
    name: 'Sports',
    // Text from Ashok's Sports section page draft (Dec 2026)
    headline: 'Know every child who plays. Notice who stops.',
    description: [
      'Avni helps sport-for-development teams track attendance, follow up with families and show donors what changed, even offline. Sport can build confidence, friendships and equality, but a programme’s story gets lost when records sit across paper, spreadsheets and separate tools.',
      'KhelMel’s coaches recorded a lot, but on paper, in Excel and in KoboToolbox, so one child’s story was split across files. Teams often learn that a child has left only weeks later. Maitrayana runs programmes across Mumbai, Bangalore and Delhi, and spreadsheets were not enough to track participants across many batches, sessions and donor-funded programmes.',
      'With Avni, coaches fill forms on an Android phone with or without a network, and every session, observation and home visit adds to one record per child, so a coach can see whether a child comes back after a visit. Dashboards flag children whose attendance is irregular, or who are hesitant to play or show signs of bullying, anxiety or anger. Maitrayana’s donor-wise dashboards show how many girls are active in each funded programme.',
    ],
    stats: [
      // From Avni's KhelMel dashboard; Ashok flagged the periods to be checked (end date December
      // or October 2026; period and denominator of the visits). Shown for now (22 Dec 2026).
      { value: '86,720', label: 'attendances across 6,925 sessions in KhelMel’s centres and partner villages', source: 'Avni reporting dashboard for KhelMel, March to December 2026' },
      { value: '12,749', label: 'visits recorded at KhelMel, 22% of them home visits', source: 'Avni records for KhelMel' },
      { value: '1,600+', label: 'records saved each month by 81–92 KhelMel app users', source: 'Avni records for KhelMel, March to September 2026' },
    ],
    programmes: [
      {
        name: 'Community sport for children, such as kho-kho sessions for ages 8–15',
        examples: [
          { name: 'KhelMel', href: '/blog/2026-07-20-visiting-khelmel-raigarh/' },
        ],
      },
      {
        name: 'Girls’ participation and gender equality through sport',
        examples: [
          { name: 'Maitrayana', href: '/resources/case-studies/2025-07-31-scoring-for-equality/' },
        ],
      },
      {
        name: 'Life skills, leadership and communication sessions',
        examples: [
          { name: 'Maitrayana', href: '/resources/case-studies/2025-07-31-scoring-for-equality/' },
        ],
      },
      {
        name: 'Health and wellbeing sessions',
        examples: [
          { name: 'Maitrayana', href: '/resources/case-studies/2025-07-31-scoring-for-equality/' },
        ],
      },
      {
        name: 'Gender and social awareness sessions',
        examples: [
          { name: 'Maitrayana', href: '/resources/case-studies/2025-07-31-scoring-for-equality/' },
        ],
      },
      {
        name: 'Coach monitoring and training, with session quality scores',
        examples: [],
      },
      {
        name: 'Home and community visits for follow-up',
        examples: [
          { name: 'KhelMel', href: '/blog/2026-07-20-visiting-khelmel-raigarh/' },
        ],
      },
    ],
    seoTitle: 'Avni for Sport-for-Development NGOs',
    seoDescription: 'Track attendance, follow up with families and report to donors with Avni, an offline, open-source app used by KhelMel and Maitrayana.',
  },
];
