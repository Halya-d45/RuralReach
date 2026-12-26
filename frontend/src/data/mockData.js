/**
 * SAMPLE / ILLUSTRATIVE DATA FOR FRONTEND DEMONSTRATION ONLY.
 * --------------------------------------------------------------------------
 * This file contains temporary sample records so every RuralReach page
 * works before Member 2's backend APIs are connected.
 *
 * IMPORTANT: Never present sample values in this file as verified official
 * government scheme terms, deadlines, or amounts. Users are always prompted
 * to verify details on official portals (e.g., india.gov.in / myscheme.gov.in).
 */

export const SCHEME_CATEGORIES = [
  'Education',
  'Agriculture',
  'Women and Child Welfare',
  'Healthcare',
  'Employment',
  'Housing',
  'Financial Assistance',
];

export const INDIAN_STATES = [
  'Andhra Pradesh',
  'Telangana',
  'Karnataka',
  'Tamil Nadu',
  'Kerala',
  'Maharashtra',
  'Odisha',
  'Madhya Pradesh',
  'Uttar Pradesh',
  'Rajasthan',
  'Gujarat',
  'West Bengal',
  'Bihar',
  'Other State / UT',
];

export const SAMPLE_SCHEMES = [
  {
    id: 'sample-post-matric-scholarship',
    category: 'Education',
    title: {
      en: 'Post-Matric Student Scholarship (Sample Guide)',
      te: 'పోస్ట్-మెట్రిక్ విద్యార్థి స్కాలర్‌షిప్ (నమూనా గైడ్)',
    },
    shortDescription: {
      en: 'Sample educational support guide for students pursuing higher secondary, diploma, or degree courses from lower-income families.',
      te: 'తక్కువ ఆదాయం గల కుటుంబాల నుండి ఇంటర్, డిప్లొమా లేదా డిగ్రీ చదువుతున్న విద్యార్థుల కోసం నమూనా విద్యా సహాయ గైడ్.',
    },
    description: {
      en: 'This sample record illustrates how RuralReach presents scholarship information, including purpose, typical required documents, and application steps. Actual income limits and scholarship amounts vary by state and academic year.',
      te: 'స్కాలర్‌షిప్ ఉద్దేశం, సాధారణంగా అవసరమైన పత్రాలు మరియు దరఖాస్తు దశలను RuralReach ఎలా చూపుతుందో ఈ నమూనా వివరిస్తుంది. అసలు ఆదాయ పరిమితులు మరియు మొత్తం రాష్ట్రం మరియు విద్యా సంవత్సరాన్ని బట్టి మారతాయి.',
    },
    purpose: {
      en: 'Help students continue education after Class 10 without dropping out due to tuition or study expenses.',
      te: '10వ తరగతి తర్వాత ఫీజులు లేదా చదువు ఖర్చుల వల్ల చదువు ఆగకుండా విద్యార్థులకు సహాయం చేయడం.',
    },
    eligibleCategoriesLabel: {
      en: 'Students (Class 11 to Postgraduate)',
      te: 'విద్యార్థులు (11వ తరగతి నుండి PG వరకు)',
    },
    eligibilityRequirements: {
      en: [
        'Student enrolled in a recognized college, diploma, or higher secondary institution.',
        'Annual family income below the limit specified by the respective state/central notification (sample check: up to ₹2,50,000).',
        'Valid bank account linked for Direct Benefit Transfer (DBT).',
      ],
      te: [
        'గుర్తింపు పొందిన కళాశాల, డిప్లొమా లేదా ఇంటర్మీడియట్ సంస్థలో చదువుతూ ఉండాలి.',
        'వార్షిక కుటుంబ ఆదాయం ప్రభుత్వ నోటిఫికేషన్ పరిమితి లోపు ఉండాలి (నమూనా: ₹2,50,000 వరకు).',
        'DBT కోసం బ్యాంక్ ఖాతా సిద్ధంగా ఉండాలి.',
      ],
    },
    requiredDocuments: {
      en: [
        'Identity proof (e.g., Aadhaar card)',
        'Previous qualifying exam marks sheet',
        'Family income certificate',
        'Community/category certificate (if applicable)',
        'College bonafide / admission receipt',
        'Bank passbook front page copy',
      ],
      te: [
        'గుర్తింపు కార్డు (ఉదా., ఆధార్ కార్డ్)',
        'గత పరీక్ష మార్కుల జాబితా',
        'కుటుంబ ఆదాయ ధృవీకరణ పత్రం',
        'కుల/వర్గ ధృవీకరణ పత్రం (అవసరమైతే)',
        'కళాశాల బోనఫైడ్ / ప్రవేశ రసీదు',
        'బ్యాంక్ పాస్‌బుక్ మొదటి పేజీ కాపీ',
      ],
    },
    benefits: {
      en: [
        'Sample tuition fee reimbursement support (varies by course and official rules).',
        'Maintenance allowance guidance for eligible hostellers and day scholars.',
      ],
      te: [
        'కోర్సు మరియు అధికారిక నియమాలను బట్టి ట్యూషన్ ఫీజు సహాయం.',
        'హాస్టల్ మరియు డే స్కాలర్ విద్యార్థులకు నిర్వహణ భత్యం మార్గదర్శనం.',
      ],
    },
    applicationSteps: {
      en: [
        'Verify your eligibility and open dates on the official scholarship portal.',
        'Register as a new student using your active mobile number.',
        'Fill in academic, family income, and bank details carefully.',
        'Upload clear scans or photos of the required documents.',
        'Submit the application and save the acknowledgement number for tracking.',
      ],
      te: [
        'అధికారిక స్కాలర్‌షిప్ పోర్టల్‌లో మీ అర్హత మరియు చివరి తేదీని తనిఖీ చేయండి.',
        'మొబైల్ నంబర్ ఉపయోగించి కొత్త విద్యార్థిగా నమోదు చేసుకోండి.',
        'విద్యా, ఆదాయ మరియు బ్యాంక్ వివరాలను జాగ్రత్తగా నింపండి.',
        'అవసరమైన పత్రాల స్పష్టమైన ఫోటోలను అప్‌లోడ్ చేయండి.',
        'దరఖాస్తును సమర్పించి రసీదు నంబర్‌ను భద్రపరచుకోండి.',
      ],
    },
    officialWebsite: 'https://scholarships.gov.in/',
    officialPortalName: 'National Scholarship Portal (scholarships.gov.in)',
    lastUpdated: 'Sample Record',
    sampleRules: {
      minAge: 15,
      maxAge: 35,
      occupations: ['Student'],
      maxIncome: 250000,
      educationLevels: ['Higher Secondary', 'Undergraduate', 'Postgraduate'],
      socialCategories: ['Any'],
      gender: 'Any',
    },
  },
  {
    id: 'sample-farmer-income-support',
    category: 'Agriculture',
    title: {
      en: 'Farmer Income Support Scheme (Sample Guide)',
      te: 'రైతు ఆదాయ సహాయ పథకం (నమూనా గైడ్)',
    },
    shortDescription: {
      en: 'Sample guide illustrating direct seasonal financial assistance and crop support information for small and marginal farmers.',
      te: 'చిన్న మరియు సన్నకారు రైతులకు సీజనల్ ఆర్థిక సహాయం మరియు పంట మద్దతు వివరాలను చూపే నమూనా గైడ్.',
    },
    description: {
      en: 'This sample entry demonstrates how agricultural welfare guides are organized in RuralReach. Exact landholding rules, installment amounts, and e-KYC requirements must always be verified on the official portal.',
      te: 'వ్యవసాయ సంక్షేమ గైడ్లను RuralReach లో ఎలా అమర్చారో ఈ నమూనా చూపుతుంది. ఖచ్చితమైన భూమి నియమాలు మరియు e-KYC అవసరాలను అధికారిక పోర్టల్‌లో తనిఖీ చేయండి.',
    },
    purpose: {
      en: 'Support farmers with timely funds for seeds, fertilizers, and basic agricultural needs.',
      te: 'విత్తనాలు, ఎరువులు మరియు ప్రాథమిక వ్యవసాయ అవసరాల కోసం రైతులకు సకాలంలో సహాయం చేయడం.',
    },
    eligibleCategoriesLabel: {
      en: 'Farmers & Agricultural Families',
      te: 'రైతులు & వ్యవసాయ కుటుంబాలు',
    },
    eligibilityRequirements: {
      en: [
        'Applicant belongs to an active farming household.',
        'Land ownership/cultivation records updated with local revenue office.',
        'e-KYC and bank account seeding completed as required by official norms.',
      ],
      te: [
        'దరఖాస్తుదారు వ్యవసాయ కుటుంబానికి చెందిన వారై ఉండాలి.',
        'భూమి రికార్డులు స్థానిక రెవెన్యూ కార్యాలయంలో అప్‌డేట్ చేయబడి ఉండాలి.',
        'అధికారిక నియమాల ప్రకారం e-KYC మరియు బ్యాంక్ ఖాతా లింక్ పూర్తి కావాలి.',
      ],
    },
    requiredDocuments: {
      en: [
        'Identity proof (Aadhaar card)',
        'Land ownership / pattadar passbook document',
        'Active bank account passbook',
        'Mobile number linked for OTP / e-KYC',
      ],
      te: [
        'గుర్తింపు కార్డు (ఆధార్ కార్డ్)',
        'భూమి హక్కు / పట్టాదార్ పాస్‌బుక్',
        'బ్యాంక్ ఖాతా పాస్‌బుక్',
        'OTP / e-KYC కోసం మొబైల్ నంబర్',
      ],
    },
    benefits: {
      en: [
        'Illustrative periodic direct bank support for agricultural inputs.',
        'Option to check beneficiary status online or at a Common Service Centre (CSC).',
      ],
      te: [
        'వ్యవసాయ పెట్టుబడి కోసం ప్రత్యక్ష బ్యాంక్ ఖాతా సహాయం (నమూనా).',
        'CSC కేంద్రం లేదా ఆన్‌లైన్ ద్వారా లబ్ధిదారు స్థితిని తెలుసుకునే సౌకర్యం.',
      ],
    },
    applicationSteps: {
      en: [
        'Check official guidelines at the farmer portal or visit your local CSC / agriculture office.',
        'Complete new farmer registration with land record details.',
        'Finish e-KYC verification using Aadhaar-linked mobile or biometric kiosk.',
        'Keep the registration receipt to check status later.',
      ],
      te: [
        'రైతు పోర్టల్ లేదా స్థానిక CSC / వ్యవసాయ కార్యాలయంలో అధికారిక నియమాలను తనిఖీ చేయండి.',
        'భూమి రికార్డు వివరాలతో కొత్త రైతు నమోదు పూర్తి చేయండి.',
        'OTP లేదా బయోమెట్రిక్ ద్వారా e-KYC పూర్తి చేయండి.',
        'స్థితిని తనిఖీ చేయడానికి రసీదును భద్రపరచండి.',
      ],
    },
    officialWebsite: 'https://pmkisan.gov.in/',
    officialPortalName: 'PM-KISAN Official Portal (pmkisan.gov.in)',
    lastUpdated: 'Sample Record',
    sampleRules: {
      minAge: 18,
      maxAge: 90,
      occupations: ['Farmer'],
      maxIncome: 400000,
      educationLevels: ['Any'],
      socialCategories: ['Any'],
      gender: 'Any',
    },
  },
  {
    id: 'sample-women-maternal-support',
    category: 'Women and Child Welfare',
    title: {
      en: 'Women & Child Nutrition Support (Sample Guide)',
      te: 'మహిళా & శిశు పోషకాహార సహాయం (నమూనా గైడ్)',
    },
    shortDescription: {
      en: 'Sample welfare guide for expectant mothers, young children, and rural women seeking nutrition and maternity support.',
      te: 'గర్భిణీ స్త్రీలు, చిన్న పిల్లలు మరియు గ్రామీణ మహిళల పోషకాహార సహాయం కోసం నమూనా గైడ్.',
    },
    description: {
      en: 'This sample guide demonstrates how women and child welfare resources are explained clearly in RuralReach. Contact your nearest Anganwadi worker or verify rules on official portals for current eligibility.',
      te: 'మహిళా మరియు శిశు సంక్షేమ సమాచారాన్ని సులభంగా చూపేందుకు ఈ నమూనా గైడ్ రూపొందించబడింది. తాజా వివరాల కోసం సమీప అంగన్‌వాడీ కేంద్రాన్ని సంప్రదించండి.',
    },
    purpose: {
      en: 'Improve maternal nutrition, child health checkups, and access to safe healthcare services.',
      te: 'తల్లుల పోషకాహారం, శిశు ఆరోగ్య పరీక్షలు మరియు సురక్షిత వైద్య సేవలను మెరుగుపరచడం.',
    },
    eligibleCategoriesLabel: {
      en: 'Women, Expectant Mothers & Families',
      te: 'మహిళలు, గర్భిణీ స్త్రీలు & కుటుంబాలు',
    },
    eligibilityRequirements: {
      en: [
        'Female applicant aged 18 or above (sample criteria).',
        'Registered at local Anganwadi centre or primary health facility.',
        'Household income within scheme-specific priority guidelines (sample check: up to ₹3,00,000).',
      ],
      te: [
        '18 సంవత్సరాలు లేదా అంతకంటే ఎక్కువ వయసు గల మహిళా దరఖాస్తుదారు (నమూనా).',
        'స్థానిక అంగన్‌వాడీ లేదా ప్రాథమిక ఆరోగ్య కేంద్రంలో నమోదు చేసుకోవాలి.',
        'కుటుంబ ఆదాయం ప్రభుత్వ నియమాల పరిమితి లోపు ఉండాలి (నమూనా: ₹3,00,000 వరకు).',
      ],
    },
    requiredDocuments: {
      en: [
        'Mother and Child Protection (MCP) card (where applicable)',
        'Identity proof',
        'Bank or post office account details',
        'Active contact mobile number',
      ],
      te: [
        'తల్లి మరియు శిశు రక్షణ (MCP) కార్డు (అవసరమైతే)',
        'గుర్తింపు పత్రం',
        'బ్యాంక్ లేదా పోస్ట్ ఆఫీస్ ఖాతా వివరాలు',
        'మొబైల్ నంబర్',
      ],
    },
    benefits: {
      en: [
        'Guidance on nutrition counseling and periodic health checkups.',
        'Direct benefit support subject to official scheme rules.',
      ],
      te: [
        'పోషకాహార సలహాలు మరియు ఆరోగ్య పరీక్షల మార్గదర్శనం.',
        'అధికారిక నియమాల ప్రకారం ప్రత్యక్ష ఆర్థిక సహాయం.',
      ],
    },
    applicationSteps: {
      en: [
        'Visit your nearest Anganwadi centre or ASHA worker to confirm active state/central programs.',
        'Submit the required registration details and MCP card copy.',
        'Check official portal updates or ask your health worker for approval status.',
      ],
      te: [
        'సమీప అంగన్‌వాడీ కేంద్రం లేదా ఆశా కార్యకర్తను సంప్రదించి ప్రస్తుత పథకాలను నిర్ధారించుకోండి.',
        'అవసరమైన వివరాలు మరియు MCP కార్డు కాపీని సమర్పించండి.',
        'అధికారిక పోర్టల్ లేదా ఆరోగ్య కార్యకర్త ద్వారా స్థితిని తెలుసుకోండి.',
      ],
    },
    officialWebsite: 'https://wcd.gov.in/',
    officialPortalName: 'Ministry of Women & Child Development (wcd.gov.in)',
    lastUpdated: 'Sample Record',
    sampleRules: {
      minAge: 18,
      maxAge: 55,
      occupations: ['Any'],
      maxIncome: 300000,
      educationLevels: ['Any'],
      socialCategories: ['Any'],
      gender: 'Female',
    },
  },
  {
    id: 'sample-family-health-cover',
    category: 'Healthcare',
    title: {
      en: 'Public Health Insurance Guide (Sample Guide)',
      te: 'ప్రజా ఆరోగ్య బీమా గైడ్ (నమూనా గైడ్)',
    },
    shortDescription: {
      en: 'Sample guide explaining cashless hospital care coverage and health card verification for eligible families.',
      te: 'అర్హులైన కుటుంబాలకు నగదు రహిత ఆసుపత్రి వైద్య సేవలు మరియు హెల్త్ కార్డు వివరాలను చూపే నమూనా గైడ్.',
    },
    description: {
      en: 'RuralReach provides this sample card to show how hospital coverage details and empaneled hospital lookups can be presented clearly. Always confirm beneficiary eligibility on the official health portal.',
      te: 'ఆరోగ్య బీమా కవరేజ్ మరియు ఆసుపత్రి వివరాలను స్పష్టంగా చూపేందుకు ఈ నమూనా ఇవ్వబడింది. అర్హతను ఎప్పుడూ అధికారిక ఆరోగ్య పోర్టల్‌లో తనిఖీ చేయండి.',
    },
    purpose: {
      en: 'Protect low-income families from high secondary and tertiary hospitalization expenses.',
      te: 'అధిక ఆసుపత్రి ఖర్చుల నుండి తక్కువ ఆదాయ కుటుంబాలకు ఆర్థిక రక్షణ కల్పించడం.',
    },
    eligibleCategoriesLabel: {
      en: 'Low-Income Rural & Urban Families',
      te: 'తక్కువ ఆదాయ గ్రామీణ & పట్టణ కుటుంబాలు',
    },
    eligibilityRequirements: {
      en: [
        'Family listed under applicable socio-economic or state health card database.',
        'Annual family income within official state/central criteria (sample check: up to ₹2,50,000).',
      ],
      te: [
        'కుటుంబం అధికారిక ఆరోగ్య కార్డు లేదా సామాజిక-ఆర్థిక జాబితాలో ఉండాలి.',
        'వార్షిక కుటుంబ ఆదాయం నియమాల పరిమితిలో ఉండాలి (నమూనా: ₹2,50,000 వరకు).',
      ],
    },
    requiredDocuments: {
      en: [
        'Ration card / family ID card',
        'Aadhaar or valid photo ID',
        'Mobile number for e-KYC verification',
      ],
      te: [
        'రేషన్ కార్డు / కుటుంబ గుర్తింపు కార్డు',
        'ఆధార్ లేదా ఫోటో గుర్తింపు కార్డు',
        'e-KYC కోసం మొబైల్ నంబర్',
      ],
    },
    benefits: {
      en: [
        'Cashless treatment information at empaneled public and private hospitals.',
        'Coverage overview for approved surgeries and hospital stays (check official list).',
      ],
      te: [
        'ఎంపిక చేసిన ప్రభుత్వ మరియు ప్రైవేట్ ఆసుపత్రులలో నగదు రహిత చికిత్స వివరాలు.',
        'ఆమోదించిన శస్త్రచికిత్సలు మరియు ఆసుపత్రి ఖర్చులకు కవరేజ్ (అధికారిక జాబితా చూడండి).',
      ],
    },
    applicationSteps: {
      en: [
        'Visit the official health portal or nearest health help desk (Ayushman Mitra / Aarogyasri Mitra).',
        'Check your family record using your ration card or mobile number.',
        'Complete e-KYC to generate or download your health card.',
        'Show the card at an empaneled hospital desk before admission.',
      ],
      te: [
        'అధికారిక ఆరోగ్య పోర్టల్ లేదా సమీప ఆసుపత్రి సహాయ కేంద్రాన్ని సంప్రదించండి.',
        'రేషన్ కార్డు లేదా మొబైల్ నంబర్‌తో కుటుంబ పేరును తనిఖీ చేయండి.',
        'e-KYC పూర్తి చేసి హెల్త్ కార్డును డౌన్‌లోడ్ చేయండి.',
        'చికిత్స కోసం చేరే ముందు ఆసుపత్రి డెస్క్ వద్ద కార్డును చూపించండి.',
      ],
    },
    officialWebsite: 'https://pmjay.gov.in/',
    officialPortalName: 'Ayushman Bharat PM-JAY Portal (pmjay.gov.in)',
    lastUpdated: 'Sample Record',
    sampleRules: {
      minAge: 5,
      maxAge: 100,
      occupations: ['Any'],
      maxIncome: 250000,
      educationLevels: ['Any'],
      socialCategories: ['Any'],
      gender: 'Any',
    },
  },
  {
    id: 'sample-rural-skill-employment',
    category: 'Employment',
    title: {
      en: 'Rural Youth Skill & Employment Program (Sample Guide)',
      te: 'గ్రామీణ యువత నైపుణ్య & ఉపాధి కార్యక్రమం (నమూనా గైడ్)',
    },
    shortDescription: {
      en: 'Sample guide for rural youth looking for practical job training, digital literacy, or placement assistance.',
      te: 'ఉద్యోగ శిక్షణ, డిజిటల్ నైపుణ్యాలు మరియు ఉపాధి సహాయం కోసం చూస్తున్న గ్రామీణ యువతకు నమూనా గైడ్.',
    },
    description: {
      en: 'This sample listing illustrates how employment and skill training schemes can be explored in RuralReach. Batch schedules and training centres must be verified on official government portals.',
      te: 'ఉపాధి మరియు నైపుణ్య శిక్షణ పథకాలను RuralReach లో ఎలా చూడవచ్చో ఈ నమూనా వివరిస్తుంది. శిక్షణ కేంద్రాల వివరాలను అధికారిక పోర్టల్‌లో తనిఖీ చేయండి.',
    },
    purpose: {
      en: 'Equip young adults and job seekers with practical skills for local jobs or self-employment.',
      te: 'స్థానిక ఉద్యోగాలు లేదా స్వయం ఉపాధి కోసం యువతకు అవసరమైన నైపుణ్యాలను అందించడం.',
    },
    eligibleCategoriesLabel: {
      en: 'Rural Youth & Job Seekers (18–35 yrs)',
      te: 'గ్రామీణ యువత & ఉపాధి అన్వేషకులు (18–35 సం.)',
    },
    eligibilityRequirements: {
      en: [
        'Age between 18 and 35 years (sample range; relaxation may apply under official rules).',
        'Currently unemployed or seeking skill certification for better livelihood.',
      ],
      te: [
        'వయసు 18 నుండి 35 సంవత్సరాల మధ్య ఉండాలి (నమూనా పరిధి).',
        'ఉద్యోగం కోసం లేదా నైపుణ్య శిక్షణ కోసం ప్రయత్నిస్తున్న వారు.',
      ],
    },
    requiredDocuments: {
      en: [
        'Identity and age proof',
        'Highest educational qualification certificate',
        'Passport-size photographs',
        'Bank account details',
      ],
      te: [
        'గుర్తింపు మరియు వయసు ధృవీకరణ పత్రం',
        'విద్యార్హత సర్టిఫికేట్',
        'పాస్‌పోర్ట్ సైజు ఫోటోలు',
        'బ్యాంక్ ఖాతా వివరాలు',
      ],
    },
    benefits: {
      en: [
        'Sample overview of free or subsidized short-term trade training.',
        'Guidance on certification and local placement drives.',
      ],
      te: [
        'ఉచిత లేదా రాయితీ స్వల్పకాలిక నైపుణ్య శిక్షణ వివరాలు (నమూనా).',
        'సర్టిఫికేషన్ మరియు ఉపాధి మేళాల మార్గదర్శనం.',
      ],
    },
    applicationSteps: {
      en: [
        'Visit the official Skill India portal or district employment office.',
        'Choose an available trade course near your district.',
        'Submit your registration with education documents.',
        'Attend the scheduled orientation and training sessions.',
      ],
      te: [
        'అధికారిక స్కిల్ ఇండియా పోర్టల్ లేదా జిల్లా ఉపాధి కార్యాలయాన్ని సందర్శించండి.',
        'మీ జిల్లా సమీపంలోని కోర్సును ఎంచుకోండి.',
        'విద్యా పత్రాలతో నమోదు చేసుకోండి.',
        'శిక్షణా తరగతులకు హాజరు కండి.',
      ],
    },
    officialWebsite: 'https://www.skillindiadigital.gov.in/',
    officialPortalName: 'Skill India Digital Hub (skillindiadigital.gov.in)',
    lastUpdated: 'Sample Record',
    sampleRules: {
      minAge: 18,
      maxAge: 35,
      occupations: ['Unemployed', 'Student', 'Daily Wage Worker', 'Self-Employed'],
      maxIncome: 350000,
      educationLevels: ['Secondary', 'Higher Secondary', 'Undergraduate', 'Other'],
      socialCategories: ['Any'],
      gender: 'Any',
    },
  },
  {
    id: 'sample-rural-housing-scheme',
    category: 'Housing',
    title: {
      en: 'Rural Housing Assistance (Sample Guide)',
      te: 'గ్రామీణ గృహ నిర్మాణ సహాయం (నమూనా గైడ్)',
    },
    shortDescription: {
      en: 'Sample guide describing how eligible rural households can review pucca house construction assistance rules.',
      te: 'పక్కా ఇల్లు నిర్మించుకోవాలనుకునే గ్రామీణ కుటుంబాల కోసం నమూనా గృహ సహాయ గైడ్.',
    },
    description: {
      en: 'This sample entry shows the document checklist and application flow for housing assistance programs. Check beneficiary lists directly with your Gram Panchayat or official housing portal.',
      te: 'గృహ నిర్మాణ సహాయ పథకాలకు అవసరమైన పత్రాలు మరియు దరఖాస్తు విధానాన్ని ఈ నమూనా చూపుతుంది. గ్రామ పంచాయతీ లేదా అధికారిక పోర్టల్‌లో జాబితాను తనిఖీ చేయండి.',
    },
    purpose: {
      en: 'Support houseless families and families living in kutcha dwellings to build safe, durable homes.',
      te: 'ఇల్లు లేని లేదా కచ్చా ఇళ్లలో నివసిస్తున్న కుటుంబాలకు సురక్షిత పక్కా ఇల్లు నిర్మించుకోవడానికి సహాయం చేయడం.',
    },
    eligibleCategoriesLabel: {
      en: 'Economically Weaker Rural Families',
      te: 'ఆర్థికంగా బలహీనమైన గ్రామీణ కుటుంబాలు',
    },
    eligibilityRequirements: {
      en: [
        'Household does not already own a pucca house.',
        'Included in eligible priority list verified by Gram Sabha / local authority.',
        'Annual family income below the official limit (sample check: up to ₹2,00,000).',
      ],
      te: [
        'కుటుంబానికి ఇప్పటికే పక్కా ఇల్లు ఉండకూడదు.',
        'గ్రామ సభ / స్థానిక అధికారులు ధృవీకరించిన అర్హుల జాబితాలో పేరు ఉండాలి.',
        'వార్షిక కుటుంబ ఆదాయం పరిమితి లోపు ఉండాలి (నమూనా: ₹2,00,000 వరకు).',
      ],
    },
    requiredDocuments: {
      en: [
        'Identity proof (Aadhaar card)',
        'House site / land possession proof',
        'Bank account passbook',
        'Income / category certificate (if applicable)',
        'MGNREGA job card (if applicable)',
      ],
      te: [
        'గుర్తింపు కార్డు (ఆధార్ కార్డ్)',
        'ఇంటి స్థలం / భూమి పత్రాలు',
        'బ్యాంక్ ఖాతా పాస్‌బుక్',
        'ఆదాయ / కుల ధృవీకరణ పత్రం',
        'ఉపాధి హామీ జాబ్ కార్డు (అవసరమైతే)',
      ],
    },
    benefits: {
      en: [
        'Sample outline of stage-wise financial assistance for construction.',
        'Information about basic water, electricity, and sanitation convergence.',
      ],
      te: [
        'నిర్మాణ దశల వారీ ఆర్థిక సహాయం వివరాలు (నమూనా).',
        'నీరు, విద్యుత్ మరియు పారిశుధ్య సదుపాయాల సమన్వయ సమాచారం.',
      ],
    },
    applicationSteps: {
      en: [
        'Check your household listing at the Gram Panchayat office or official housing portal.',
        'Submit verified land and bank details through the local housing assistant.',
        'Follow stage-wise geo-tagged inspection requirements during construction.',
      ],
      te: [
        'గ్రామ పంచాయతీ లేదా అధికారిక పోర్టల్‌లో మీ పేరును తనిఖీ చేయండి.',
        'స్థానిక అధికారికి స్థలం మరియు బ్యాంక్ వివరాలను సమర్పించండి.',
        'నిర్మాణ సమయంలో దశలవారీ తనిఖీలను పూర్తి చేయండి.',
      ],
    },
    officialWebsite: 'https://pmayg.nic.in/',
    officialPortalName: 'PMAY-Gramin Official Portal (pmayg.nic.in)',
    lastUpdated: 'Sample Record',
    sampleRules: {
      minAge: 18,
      maxAge: 85,
      occupations: ['Farmer', 'Daily Wage Worker', 'Self-Employed', 'Homemaker', 'Unemployed'],
      maxIncome: 200000,
      educationLevels: ['Any'],
      socialCategories: ['Any'],
      gender: 'Any',
    },
  },
  {
    id: 'sample-micro-business-finance',
    category: 'Financial Assistance',
    title: {
      en: 'Small Business & Self-Help Microfinance (Sample Guide)',
      te: 'చిన్న వ్యాపార & స్వయం సహాయక ఆర్థిక సహాయం (నమూనా గైడ్)',
    },
    shortDescription: {
      en: 'Sample guide for small shopkeepers, artisans, and self-employed workers exploring low-collateral credit guidance.',
      te: 'చిన్న వ్యాపారులు, చేతివృత్తులవారు మరియు స్వయం ఉపాధి పొందుతున్న వారికి రుణ మార్గదర్శనం (నమూనా).',
    },
    description: {
      en: 'This sample listing illustrates financial assistance programs aimed at rural micro-enterprises and self-help groups. Interest rates and repayment terms must be confirmed directly with participating banks.',
      te: 'గ్రామీణ చిన్న వ్యాపారాలు మరియు స్వయం సహాయక సంఘాల కోసం ఆర్థిక సహాయ పథకాల నమూనా వివరాలు. వడ్డీ రేట్లు మరియు నియమాలను బ్యాంకులో నిర్ధారించుకోండి.',
    },
    purpose: {
      en: 'Help small entrepreneurs start or expand local shops, dairy units, tailoring, or repair services.',
      te: 'చిన్న దుకాణాలు, డెయిరీ, టైలరింగ్ లేదా రిపేర్ సేవలను ప్రారంభించడానికి సహాయం చేయడం.',
    },
    eligibleCategoriesLabel: {
      en: 'Self-Employed, Artisans & Micro-Entrepreneurs',
      te: 'స్వయం ఉపాధి, చేతివృత్తులవారు & చిన్న వ్యాపారులు',
    },
    eligibilityRequirements: {
      en: [
        'Indian citizen aged 18 or above with a viable small business plan.',
        'Non-defaulter with any bank or financial institution.',
      ],
      te: [
        'చిన్న వ్యాపార ప్రణాళిక కలిగిన 18 సంవత్సరాలు పైబడిన పౌరులు.',
        'ఏ బ్యాంకులోనూ బకాయిదారు కాకూడదు.',
      ],
    },
    requiredDocuments: {
      en: [
        'Identity and address proof',
        'Simple business plan or shop quotation',
        'Recent bank statement (6 months, if available)',
        'Category certificate (if claiming special priority)',
      ],
      te: [
        'గుర్తింపు మరియు చిరునామా పత్రం',
        'చిన్న వ్యాపార ప్రణాళిక లేదా కొటేషన్',
        'ఇటీవలి బ్యాంక్ స్టేట్‌మెంట్ (అందుబాటులో ఉంటే)',
        'వర్గ ధృవీకరణ పత్రం (అవసరమైతే)',
      ],
    },
    benefits: {
      en: [
        'Guidance on formal bank credit tiers for small businesses.',
        'Clear checklist to prepare before visiting a bank branch.',
      ],
      te: [
        'చిన్న వ్యాపారాలకు బ్యాంక్ రుణ వివరాల మార్గదర్శనం.',
        'బ్యాంకుకు వెళ్ళే ముందు సిద్ధం చేసుకోవాల్సిన పత్రాల జాబితా.',
      ],
    },
    applicationSteps: {
      en: [
        'Prepare a short cost estimate for tools, stock, or setup.',
        'Compare official scheme options on myscheme.gov.in or at your bank.',
        'Submit the loan application form with KYC documents at the branch or official portal.',
      ],
      te: [
        'పరికరాలు లేదా స్టాక్ కోసం అంచనా వ్యయాన్ని సిద్ధం చేయండి.',
        'myscheme.gov.in లేదా మీ బ్యాంకులో అధికారిక పథకాలను పోల్చండి.',
        'KYC పత్రాలతో బ్యాంకు లేదా పోర్టల్‌లో దరఖాస్తు చేయండి.',
      ],
    },
    officialWebsite: 'https://www.myscheme.gov.in/',
    officialPortalName: 'myScheme National Portal (myscheme.gov.in)',
    lastUpdated: 'Sample Record',
    sampleRules: {
      minAge: 18,
      maxAge: 65,
      occupations: ['Self-Employed', 'Farmer', 'Unemployed', 'Homemaker'],
      maxIncome: 500000,
      educationLevels: ['Any'],
      socialCategories: ['Any'],
      gender: 'Any',
    },
  },
];

export const RESOURCE_CATEGORIES = [
  'School Learning',
  'Competitive Exams',
  'Programming',
  'Study Notes',
];

export const SAMPLE_RESOURCES = [
  {
    id: 'res-class10-maths-formulas',
    category: 'School Learning',
    language: 'English',
    title: {
      en: 'Class 10 Mathematics Formula Sheet',
      te: '10వ తరగతి గణిత సూత్రాల షీట్',
    },
    description: {
      en: 'Quick revision sheet covering algebra, geometry, trigonometry, and statistics formulas for high school students.',
      te: 'బీజగణితం, జ్యామితి, త్రికోణమితి మరియు సాంఖ్యక శాస్త్ర సూత్రాల త్వరిత రివిజన్ నోట్స్.',
    },
    fileUrl: '/resources/class10-maths-formulas.pdf',
    fileName: 'class10-maths-formulas.pdf',
    fileSize: '2 KB',
    pages: 1,
    updatedAt: 'Sample Resource',
  },
  {
    id: 'res-rural-digital-literacy',
    category: 'Study Notes',
    language: 'English / Telugu',
    title: {
      en: 'Digital Literacy & Safe Online Services Guide',
      te: 'డిజిటల్ అక్షరాస్యత & సురక్షిత ఆన్‌లైన్ సేవల గైడ్',
    },
    description: {
      en: 'Beginner guide on safe UPI usage, avoiding OTP scams, downloading PDFs, and checking official .gov.in websites.',
      te: 'సురక్షిత UPI, OTP మోసాల నుండి రక్షణ మరియు అధికారిక .gov.in వెబ్‌సైట్ల తనిఖీ గైడ్.',
    },
    fileUrl: '/resources/digital-literacy-safety-guide.pdf',
    fileName: 'digital-literacy-safety-guide.pdf',
    fileSize: '2 KB',
    pages: 1,
    updatedAt: 'Sample Resource',
  },
  {
    id: 'res-competitive-exam-aptitude',
    category: 'Competitive Exams',
    language: 'English',
    title: {
      en: 'Competitive Exams: Quantitative Aptitude Basics',
      te: 'పోటీ పరీక్షలు: క్వాంటిటేటివ్ ఆప్టిట్యూడ్ ప్రాథమికాలు',
    },
    description: {
      en: 'Percentages, ratios, simple interest, time & work shortcuts with practice tips for SSC, RRB, and state exams.',
      te: 'SSC, RRB మరియు రాష్ట్ర పరీక్షల కోసం శాతాలు, నిష్పత్తులు మరియు వడ్డీ షార్ట్‌కట్ నోట్స్.',
    },
    fileUrl: '/resources/competitive-aptitude-basics.pdf',
    fileName: 'competitive-aptitude-basics.pdf',
    fileSize: '2 KB',
    pages: 1,
    updatedAt: 'Sample Resource',
  },
  {
    id: 'res-programming-python-basics',
    category: 'Programming',
    language: 'English',
    title: {
      en: 'Introduction to Python Programming',
      te: 'పైథాన్ ప్రోగ్రామింగ్ పరిచయం',
    },
    description: {
      en: 'Beginner-friendly notes on variables, conditions, loops, functions, and simple practice exercises.',
      te: 'వేరియబుల్స్, షరతులు, లూప్స్ మరియు ఫంక్షన్లపై కొత్తవారి కోసం సులభమైన నోట్స్.',
    },
    fileUrl: '/resources/python-programming-basics.pdf',
    fileName: 'python-programming-basics.pdf',
    fileSize: '2 KB',
    pages: 1,
    updatedAt: 'Sample Resource',
  },
  {
    id: 'res-web-html-css-starter',
    category: 'Programming',
    language: 'English',
    title: {
      en: 'HTML & CSS Starter Notes for Students',
      te: 'విద్యార్థుల కోసం HTML & CSS ప్రారంభ నోట్స్',
    },
    description: {
      en: 'Learn basic page structure, tags, links, forms, and responsive layout concepts for building simple websites.',
      te: 'సాధారణ వెబ్‌సైట్‌లను రూపొందించడానికి HTML ట్యాగ్‌లు, ఫారమ్‌లు మరియు CSS లేఅవుట్ నోట్స్.',
    },
    fileUrl: '/resources/html-css-starter-notes.pdf',
    fileName: 'html-css-starter-notes.pdf',
    fileSize: '2 KB',
    pages: 1,
    updatedAt: 'Sample Resource',
  },
  {
    id: 'res-science-revision-notes',
    category: 'School Learning',
    language: 'English / Telugu',
    title: {
      en: 'High School General Science Revision Notes',
      te: 'ఉన్నత పాఠశాల జనరల్ సైన్స్ రివిజన్ నోట్స్',
    },
    description: {
      en: 'Concise summary of physics units, chemical reactions, human nutrition, and basic agriculture science topics.',
      te: 'భౌతిక శాస్త్రం, రసాయన శాస్త్రం, పోషకాహారం మరియు ప్రాథమిక వ్యవసాయ సైన్స్ సారాంశం.',
    },
    fileUrl: '/resources/general-science-revision.pdf',
    fileName: 'general-science-revision.pdf',
    fileSize: '2 KB',
    pages: 1,
    updatedAt: 'Sample Resource',
  },
];

export const COMMUNITY_CATEGORIES = [
  'Local Announcements',
  'Public Information',
  'Educational Announcements',
  'Community Updates',
  'Public Services',
];

export const SAMPLE_ANNOUNCEMENTS = [
  {
    id: 'ann-health-camp',
    category: 'Local Announcements',
    title: {
      en: 'Sample Notice: Weekend Primary Health Checkup Camp',
      te: 'నమూనా ప్రకటన: వారాంతపు ప్రాథమిక ఆరోగ్య పరీక్ష శిబిరం',
    },
    summary: {
      en: 'Illustration of a local health camp notice including free blood pressure checks, general consultation, and maternal wellness counseling at the community hall.',
      te: 'సాముదాయిక భవనంలో ఉచిత బీపీ పరీక్షలు, సాధారణ వైద్య సలహా మరియు తల్లుల ఆరోగ్య శిబిరం నమూనా ప్రకటన.',
    },
    publishedOn: 'Sample • 2026',
    area: { en: 'Village Community Hall (Demo)', te: 'గ్రామ సాముదాయిక భవనం (డెమో)' },
    source: { en: 'Local Health Desk (Sample)', te: 'స్థానిక ఆరోగ్య విభాగం (నమూనా)' },
    priority: 'normal',
  },
  {
    id: 'ann-scholarship-reminder',
    category: 'Educational Announcements',
    title: {
      en: 'Sample Notice: Check Scholarship Renewal Documents Early',
      te: 'నమూనా ప్రకటన: స్కాలర్‌షిప్ పునరుద్ధరణ పత్రాలను ముందుగా సిద్ధం చేయండి',
    },
    summary: {
      en: 'Students are advised to keep updated income certificates, bonafide letters, and bank passbook copies ready before official portal windows open.',
      te: 'అధికారిక పోర్టల్ ప్రారంభమయ్యే ముందే ఆదాయ ధృవీకరణ, బోనఫైడ్ మరియు బ్యాంక్ పాస్‌బుక్ కాపీలను సిద్ధంగా ఉంచుకోవాలని సూచన.',
    },
    publishedOn: 'Sample • 2026',
    area: { en: 'District Education Office (Demo)', te: 'జిల్లా విద్యా కార్యాలయం (డెమో)' },
    source: { en: 'Education Updates (Sample)', te: 'విద్యా నవీకరణలు (నమూనా)' },
    priority: 'high',
  },
  {
    id: 'ann-digital-seva-hours',
    category: 'Public Services',
    title: {
      en: 'Sample Notice: Village Service Centre Timings & Document Help',
      te: 'నమూనా ప్రకటన: గ్రామ సేవా కేంద్రం సమయాలు & పత్రాల సహాయం',
    },
    summary: {
      en: 'Demonstrates how citizens can check local service centre hours, e-KYC support desks, and printed acknowledgement help before traveling.',
      te: 'స్థానిక సేవా కేంద్రం సమయాలు, e-KYC సహాయం మరియు రసీదు సేవల సమాచారం ప్రయాణానికి ముందే చూసే నమూనా.',
    },
    publishedOn: 'Sample • 2026',
    area: { en: 'Mandal Headquarters (Demo)', te: 'మండల కార్యాలయం (డెమో)' },
    source: { en: 'Public Service Desk (Sample)', te: 'ప్రజా సేవా విభాగం (డెమో)' },
    priority: 'normal',
  },
  {
    id: 'ann-cybersafety-alert',
    category: 'Public Information',
    title: {
      en: 'Safety Advisory: Never Share OTPs or Bank PINs',
      te: 'భద్రతా సూచన: OTP లేదా బ్యాంక్ PIN ఎవరికీ చెప్పకండి',
    },
    summary: {
      en: 'No government officer or scheme portal will call to ask for your OTP, ATM PIN, or password to release welfare benefits. Always check .gov.in websites.',
      te: 'ఏ ప్రభుత్వ అధికారి కూడా పథకం డబ్బు కోసం OTP, ATM PIN లేదా పాస్‌వర్డ్ అడగరు. ఎప్పుడూ .gov.in వెబ్‌సైట్లను మాత్రమే వాడండి.',
    },
    publishedOn: 'Public Awareness • Sample',
    area: { en: 'All Districts', te: 'అన్ని జిల్లాలు' },
    source: { en: 'RuralReach Safety Guide', te: 'RuralReach భద్రతా గైడ్' },
    priority: 'high',
  },
  {
    id: 'ann-soil-testing-drive',
    category: 'Community Updates',
    title: {
      en: 'Sample Notice: Soil Health Testing Guidance for Farmers',
      te: 'నమూనా ప్రకటన: రైతులకు భూసార పరీక్షల మార్గదర్శనం',
    },
    summary: {
      en: 'Farmers preparing for the upcoming sowing season can ask the local agriculture extension worker how to submit soil samples for fertilizer guidance.',
      te: 'రాబోయే పంట సీజన్‌కు ముందు ఎరువుల సలహా కోసం మట్టి నమూనాలను ఎలా పరీక్షించుకోవాలో స్థానిక వ్యవసాయ అధికారిని సంప్రదించవచ్చు.',
    },
    publishedOn: 'Sample • 2026',
    area: { en: 'Rythu Kendra (Demo)', te: 'రైతు కేంద్రం (డెమో)' },
    source: { en: 'Agriculture Extension (Sample)', te: 'వ్యవసాయ విభాగం (నమూనా)' },
    priority: 'normal',
  },
];
