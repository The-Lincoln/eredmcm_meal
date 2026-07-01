import { Indicator, LogframeEntry, ActivityBudget } from "./types";

export const initialIndicators: Indicator[] = [
  {
    id: "IND_1",
    result_code: "Global objective",
    activity_code: "G1",
    indicator_number: 1,
    indicator_name: "All children attend school (SDG 4).",
    means_of_verification: "• National development reports.",
    baseline: "Pending national audits",
    data_source: "Govt records",
    total_target_3yr: "100% attendance rate in targeted wards",
    year2_expect: "Maintain primary net enrollment > 95%",
    actual_number: "98% in targeted locations",
    actual_pct: 98,
    progress_assessment: "Highly successful on SDG 4 integration",
    variance: "None",
    variance_justification: "On track due to strong cooperation with SMCs"
  },
  {
    id: "IND_2",
    result_code: "Global objective",
    activity_code: "G2",
    indicator_number: 2,
    indicator_name: "Resources are distributed fairly.",
    means_of_verification: "• Health and education surveys.",
    baseline: "High disparity in ethnic pockets",
    data_source: "Social audits",
    total_target_3yr: "Gini coefficient reduction in project wards",
    year2_expect: "Targeted support reached to 100% of poorest households",
    actual_number: "92% of targeted funding delivered fairly",
    actual_pct: 92,
    progress_assessment: "Progressive improvement in ethnic wards",
    variance: "-8%",
    variance_justification: "Logistical delays in remote areas"
  },
  {
    id: "IND_3",
    result_code: "Project objective",
    activity_code: "P1",
    indicator_number: 3,
    indicator_name: "90% of the students (80% of students with disabilities) finish the academic year successfully.",
    means_of_verification: "• Exam result sheets. \n• Enrollment/attendance registers.",
    baseline: "72% enrollment, 55% CWD graduation",
    data_source: "School records",
    total_target_3yr: "90% general / 80% CWD success",
    year2_expect: "85% general / 75% CWD",
    actual_number: "88% general / 74% CWD success",
    actual_pct: 92, // 88/90 relative progress
    progress_assessment: "Strong support with inclusive materials and homework clubs.",
    variance: "-2% general / -6% CWD",
    variance_justification: "CWD graduation is slowly picking up following physical center upgrades."
  },
  {
    id: "IND_4",
    result_code: "Project objective",
    activity_code: "P2",
    indicator_number: 4,
    indicator_name: "70% of the students enrolled in year 1 continue their education until the completion of the project.",
    means_of_verification: "• Survey and interview reports. \n• Attendance registers.",
    baseline: "45% historical drop-out rate",
    data_source: "Annual project audits",
    total_target_3yr: "70% retention",
    year2_expect: "65% retention rate in school registries",
    actual_number: "68% retention",
    actual_pct: 97, // 68/70
    progress_assessment: "High retention following degressive budgeting counseling sessions.",
    variance: "-2%",
    variance_justification: "Minor dropouts due to parent seasonal migration."
  },
  {
    id: "IND_5",
    result_code: "Project objective",
    activity_code: "P3",
    indicator_number: 5,
    indicator_name: "Bolashpur School accepts 3% children with disabilities and provides them with an appropriate education.",
    means_of_verification: "• School enrollment registry.",
    baseline: "0.5% CWD enrollment",
    data_source: "Enrollment books",
    total_target_3yr: "3.0% CWD enrollment in school",
    year2_expect: "2.5% CWD",
    actual_number: "3.2% CWD enrolled",
    actual_pct: 100, // exceeded
    progress_assessment: "Target exceeded! Exceptional leadership from school head teacher.",
    variance: "+0.2%",
    variance_justification: "Strong inclusive classroom setup attracted parents from neighboring villages."
  },
  {
    id: "IND_6",
    result_code: "Project objective",
    activity_code: "P4",
    indicator_number: 6,
    indicator_name: "302 people from marginalized communities gain access to essential public services (e.g., healthcare, social safety net services).",
    means_of_verification: "• Public registry verification.",
    baseline: "42 people with basic IDs",
    data_source: "Govt offices registry",
    total_target_3yr: "302 people verified with services",
    year2_expect: "200 people",
    actual_number: "245 people accessed services",
    actual_pct: 81, // 245/302
    progress_assessment: "Excellent progress leading up to Year 2. Citizen desks help people apply.",
    variance: "-57 people from final target",
    variance_justification: "On track for final 3-year targets, ahead of Year 2 curve."
  },
  {
    id: "IND_7",
    result_code: "R1",
    activity_code: "R1.1",
    indicator_number: 7,
    indicator_name: "908 children and 46 youth from marginalized backgrounds have access to education.",
    means_of_verification: "• Enrollment register.",
    baseline: "650 children, 10 youth",
    data_source: "School registries",
    total_target_3yr: "954 students (908 children + 46 youth)",
    year2_expect: "954 students enrolled",
    actual_number: "954 students actively attending",
    actual_pct: 100,
    progress_assessment: "Access fully maintained; Beenpara school remains operational.",
    variance: "0",
    variance_justification: "Perfect alignment. Strong community outreach keeps enrollment stable."
  },
  {
    id: "IND_8",
    result_code: "R1",
    activity_code: "R1.2",
    indicator_number: 8,
    indicator_name: "Parents of primary and high school students contribute 100% of education materials, 100% of exam fees, and 100% of stipends for 15 high school students.",
    means_of_verification: "• Schools’ financial registers.",
    baseline: "0% parental contribution (full subsidy)",
    data_source: "SMC account books",
    total_target_3yr: "100% degressive budget target",
    year2_expect: "Parents start paying 50% stipend/fees",
    actual_number: "10 stipends paid by parents directly",
    actual_pct: 66,
    progress_assessment: "Degressive budget model in effect; parents actively increasing fee portions.",
    variance: "-5 stipends fully covered",
    variance_justification: "Some parents face crop-yield delays; transition plans extended by 2 months."
  },
  {
    id: "IND_9",
    result_code: "R2",
    activity_code: "R2.1",
    indicator_number: 9,
    indicator_name: "80 youth have access to educational institutions.",
    means_of_verification: "• Enrollment registries.",
    baseline: "12 minority youth in high education",
    data_source: "College enrollment books",
    total_target_3yr: "80 youth in colleges/universities",
    year2_expect: "80 youth",
    actual_number: "80 minority youth enrolled",
    actual_pct: 100,
    progress_assessment: "Target met! Minority youth successfully enrolled in regional college programs.",
    variance: "0",
    variance_justification: "Advocacy and application assistance led to massive college onboarding."
  },
  {
    id: "IND_10",
    result_code: "R2",
    activity_code: "R2.2",
    indicator_number: 10,
    indicator_name: "30% of the parents of 80 students contribute 50% to their child’s monthly stipend.",
    means_of_verification: "• School financial registers.",
    baseline: "0% contribution",
    data_source: "SMC cash ledger",
    total_target_3yr: "30% of parents contributing 50%",
    year2_expect: "15% parents contribute 50%",
    actual_number: "15% parents paying full 50% share",
    actual_pct: 50, // 15% out of 30% target
    progress_assessment: "Parents sensitized; partial payments started as IGA incomes emerge.",
    variance: "-15% parents lagging",
    variance_justification: "Income growth is staggered. SHG members just launched Year 1 crop rotations."
  },
  {
    id: "IND_11",
    result_code: "R2",
    activity_code: "R2.3",
    indicator_number: 11,
    indicator_name: "60% of the targeted people have knowledge about their rights and entitlements.",
    means_of_verification: "• Survey/interview reports.",
    baseline: "15% baseline rights awareness",
    data_source: "M&E Survey pre/post-tests",
    total_target_3yr: "60% rights awareness",
    year2_expect: "60% awareness in monthly sessions",
    actual_number: "62% average score on post-tests",
    actual_pct: 103, // exceeded
    progress_assessment: "Pre-tests and post-tests show high retention from workshops.",
    variance: "+2%",
    variance_justification: "Excellent participation from women forum members in monthly workshops."
  },
  {
    id: "IND_12",
    result_code: "R3",
    activity_code: "R3.1",
    indicator_number: 12,
    indicator_name: "300 CWD are enrolled in mainstream schools.",
    means_of_verification: "• Enrollment registries.",
    baseline: "35 CWD historically mainstreamed",
    data_source: "Mainstream school registers",
    total_target_3yr: "300 CWD in mainstream schools",
    year2_expect: "300 CWD",
    actual_number: "300 CWD actively enrolled",
    actual_pct: 100,
    progress_assessment: "Infrastructure modifications (ramps/toilets) fully completed at mainstream sites.",
    variance: "0",
    variance_justification: "Perfect matching. School accessibility audits were highly successful."
  },
  {
    id: "IND_13",
    result_code: "R3",
    activity_code: "R3.2",
    indicator_number: 13,
    indicator_name: "60% of the 60 CWD receiving PRT and ADL services improve their physical condition.",
    means_of_verification: "• Interviews with mothers/therapists.",
    baseline: "No local physical therapy available",
    data_source: "PRTC clinic registers",
    total_target_3yr: "60% physical improvement among 60 CWD",
    year2_expect: "60% improvement",
    actual_number: "65% showing documented mobility growth",
    actual_pct: 108,
    progress_assessment: "Weekly therapy provided; 5 children/year successfully graduate center aid.",
    variance: "+5%",
    variance_justification: "PRTC centers run highly consistent weekly clinical hours."
  },
  {
    id: "IND_14",
    result_code: "R3",
    activity_code: "R3.3",
    indicator_number: 14,
    indicator_name: "50% of the 60 stipends and 50% of the educational materials for 316 CWD are paid for through parental contributions.",
    means_of_verification: "• School fee registries.",
    baseline: "0% parental contribution",
    data_source: "Center financial ledgers",
    total_target_3yr: "50% contribution level for CWD",
    year2_expect: "Parents pay 25% contribution",
    actual_number: "Parents contributing 25% on average",
    actual_pct: 100, // met the Year 2 expectation
    progress_assessment: "Parents actively using SHG/IGA dividends to support their child's education.",
    variance: "0",
    variance_justification: "Aligned with degressive plan budget transition curves."
  },
  {
    id: "IND_15",
    result_code: "R4",
    activity_code: "R4.1",
    indicator_number: 15,
    indicator_name: "40 SHGs are formed and active.",
    means_of_verification: "• Cooperative registers.",
    baseline: "0 active cooperatives",
    data_source: "SHG records / District offices",
    total_target_3yr: "40 SHGs active",
    year2_expect: "40 SHGs fully formed",
    actual_number: "40 SHGs actively meeting weekly",
    actual_pct: 100,
    progress_assessment: "Groups meeting weekly; training on cooperative management completed.",
    variance: "0",
    variance_justification: "On schedule. Community mobilizers established excellent relationships early."
  },
  {
    id: "IND_16",
    result_code: "R4",
    activity_code: "R4.2",
    indicator_number: 16,
    indicator_name: "90% of the SHG members deposit weekly savings.",
    means_of_verification: "• SHG deposit registers.",
    baseline: "0% savings culture",
    data_source: "Passbook audit logs",
    total_target_3yr: "90% saving regularly",
    year2_expect: "90% saving discipline",
    actual_number: "92% saving rate registered",
    actual_pct: 102,
    progress_assessment: "Passbook audits show outstanding, highly consistent savings discipline.",
    variance: "+2%",
    variance_justification: "Weekly circle meetings foster peer encouragement to save."
  },
  {
    id: "IND_17",
    result_code: "R4",
    activity_code: "R4.3",
    indicator_number: 17,
    indicator_name: "100% of the 1,020 SHG members are trained and 80% (816) are engaged in IGA.",
    means_of_verification: "• Training attendance lists.",
    baseline: "0 trained members",
    data_source: "Project IGA tracking ledger",
    total_target_3yr: "816 members active in IGAs",
    year2_expect: "500 members in IGA",
    actual_number: "500 members actively launched IGA",
    actual_pct: 61, // 500/816 overall, but 100% of Year 2 target
    progress_assessment: "Vocational training (tailoring, livestock, small trade) complete. 500 IGAs operational.",
    variance: "-316 against final target",
    variance_justification: "Perfect progress for Year 2 curve. Remainder scheduled for Q5-Q7."
  },
  {
    id: "IND_18",
    result_code: "R4",
    activity_code: "R4.4",
    indicator_number: 18,
    indicator_name: "50% of the 816 SHG members engaged in IGA increase their income by at least 20%.",
    means_of_verification: "• Business plans / Household surveys.",
    baseline: "Average income €35/month",
    data_source: "Household surveys",
    total_target_3yr: "408 members with 20%+ income growth",
    year2_expect: "200 members reached",
    actual_number: "220 members report >20% rise",
    actual_pct: 54, // 220/408
    progress_assessment: "Staging of business launches successfully translating to household profit margins.",
    variance: "-188 against final target",
    variance_justification: "Ahead of Year 2 target. Income tracking surveys are conducted bi-annually."
  },
  {
    id: "IND_19",
    result_code: "R5",
    activity_code: "R5.1",
    indicator_number: 19,
    indicator_name: "2 primary schools receive education material/infrastructure support from GO/NGO.",
    means_of_verification: "• Confirmation letters from GO/NGO.",
    baseline: "No active linkages",
    data_source: "SMC correspondence logs",
    total_target_3yr: "2 primary schools",
    year2_expect: "1 school",
    actual_number: "1 school received full support",
    actual_pct: 50,
    progress_assessment: "Successful advocacy for desks and government textbooks at first site.",
    variance: "-1 school",
    variance_justification: "Linkage processing with the education department takes substantial bureaucratic time."
  },
  {
    id: "IND_20",
    result_code: "R5",
    activity_code: "R5.2",
    indicator_number: 20,
    indicator_name: "72 minority youth, 60 youth with disabilities and 20 mothers of youth with disabilities receive trainer fees & training materials for vocational training from GO/NGO.",
    means_of_verification: "• Bank statements / Pictures.",
    baseline: "0 linkages to vocational centers",
    data_source: "Vocational logs",
    total_target_3yr: "152 people supported through linkage",
    year2_expect: "50 people",
    actual_number: "50 people fully certified",
    actual_pct: 33, // 50/152
    progress_assessment: "Linkage bridge with Ministry of Women/Youth Affairs successfully established.",
    variance: "-102 against final",
    variance_justification: "On track for Year 2 milestone. Next batch of 50 scheduled for Q5."
  },
  {
    id: "IND_21",
    result_code: "R5",
    activity_code: "R5.3",
    indicator_number: 21,
    indicator_name: "120 minority people receive social safety services from GO.",
    means_of_verification: "• Govt ID registers.",
    baseline: "14 people verified",
    data_source: "Social registry books",
    total_target_3yr: "120 minority safety net receipts",
    year2_expect: "80 people",
    actual_number: "80 safety net registrants approved",
    actual_pct: 66,
    progress_assessment: "High advocate focus. Secured safety cards and specialized disability allowances.",
    variance: "-40 from final target",
    variance_justification: "Perfectly matches our Year 2 expectation; remaining 40 on track for Year 3."
  },
  {
    id: "IND_22",
    result_code: "R5",
    activity_code: "R5.4",
    indicator_number: 22,
    indicator_name: "30 CWD receive assistive devices from GO/NGO in year 2 and 3.",
    means_of_verification: "• Recipient audit lists.",
    baseline: "2 CWD with assistive chairs",
    data_source: "Distribution logs / Pictures",
    total_target_3yr: "30 CWD equipped",
    year2_expect: "15 CWD in Year 2",
    actual_number: "15 state-funded wheelchairs/crutches delivered",
    actual_pct: 50,
    progress_assessment: "Exceptional clinical linkage. Device distribution aligned with PRTC center audits.",
    variance: "-15 from final target",
    variance_justification: "Year 2 milestone of 15 fully met. Year 3 batch on track."
  }
];

export const initialLogframe: LogframeEntry[] = [
  {
    id: "LOG_1",
    level: "Global objective",
    logic: "The rights of all people are recognized and upheld equally.",
    ovi: "• All children attend school (SDG 4).\n• Resources are distributed fairly.",
    sources: "National development reports, Regional education surveys.",
    risks: "Macroeconomic inflation, regional political shifts."
  },
  {
    id: "LOG_2",
    level: "Specific objective",
    logic: "Equal access to quality, sustainable education, increased income, human rights, and essential public services is secured for vulnerable communities in the Mymensingh region.",
    ovi: "• 90% of students (80% of CWD) finish the academic year successfully.\n• 70% of Year 1 students continue education until project completion.\n• Bolashpur School accepts 3% CWD and provides appropriate education.\n• 302 marginalized people gain access to essential public services.",
    sources: "Exam result sheets, school attendance registers, public safety net receipts, annual project audits.",
    risks: "Severe seasonal flooding in Mymensingh; high teacher turnover; political resistance to CWD mainstreaming."
  },
  {
    id: "LOG_3",
    level: "Result 1",
    logic: "Marginalized children and youth continue to have access to improved learning environments.",
    ovi: "• 908 children and 46 youth have access to education.\n• Parents contribute 100% of educational materials and exam fees, and stipends for 15 high schoolers.",
    sources: "SMC enrollment books, school financial cash ledgers.",
    risks: "Degressive budget model causes financial stress on poorest parent circles."
  },
  {
    id: "LOG_4",
    level: "Result 2",
    logic: "People from 3 ethnic minorities exercise their right to equitable, sustainable education and become aware of government and non-government services, free from discrimination.",
    ovi: "• 80 youth have access to educational institutions.\n• 30% of parents of 80 students contribute 50% monthly stipend.\n• 60% of targeted people have knowledge about their rights.",
    sources: "Minority college registries, workshop post-tests, SMC financial records.",
    risks: "Language barriers in classrooms, high drop-out pressure for seasonal farming."
  },
  {
    id: "LOG_5",
    level: "Result 3",
    logic: "Children and youth with disabilities have access to education and relevant therapy services.",
    ovi: "• 300 CWD are enrolled in mainstream schools.\n• 60% of 60 CWD receiving therapy improve physical condition.\n• Parents contribute 50% of 60 stipends and materials for 316 CWD.",
    sources: "Mainstream school registers, clinical therapist files, home visit sheets.",
    risks: "Stigma in surrounding communities, transport constraints for CWD travel to centers."
  },
  {
    id: "LOG_6",
    level: "Result 4",
    logic: "Cooperatives established to increase financial self-sufficiency of the targeted youth and community people through promotion of income-generating activities.",
    ovi: "• 40 SHGs are formed and active.\n• 90% of SHG members deposit weekly savings.\n• 100% of 1020 members are trained and 80% (816) are engaged in IGA.\n• 50% of the 816 members increase income by 20%.",
    sources: "Cooperative registers, weekly SHG logs, business plans, household income surveys.",
    risks: "Unfavorable local market rates for micro-trade, disease outbreaks in poultry/goats, fund delivery delays."
  },
  {
    id: "LOG_7",
    level: "Result 5",
    logic: "Linkage and networking established with GO/NGO and other service providers through advocacy.",
    ovi: "• 2 primary schools receive structural support.\n• 152 youth, CWD, and mothers receive vocational support linkage.\n• 120 minority people receive safety nets.\n• 30 CWD receive state assistive devices.",
    sources: "Govt sanction letters, vocational certificates, distribution logs.",
    risks: "Slow administrative processing times in safety net departments."
  }
];

export const initialActivities: ActivityBudget[] = [
  // R1 Activities
  {
    id: "ACT_1",
    result_code: "R1",
    activity_name: "Provide financial support for the education of vulnerable children and youth (Stipends, materials, exam fees).",
    sources: "Project financial ledger, SMC stipend logs",
    budget_eur: 66536.03,
    outcome: "954 students maintained in secure educational environments."
  },
  {
    id: "ACT_2",
    result_code: "R1",
    activity_name: "Arrange teachers' training on national curriculum (annual) and training on inclusive education (Year 1 & 2) & monthly meetings.",
    sources: "Training attendance books, materials, photographs",
    budget_eur: 4886.35,
    outcome: "Teachers skilled in modern inclusive pedagogies."
  },
  {
    id: "ACT_3",
    result_code: "R1",
    activity_name: "Arrange meetings with parents (4/yr) and child rights workshops with class 4 and 5 students (8/yr) in each of the 3 schools.",
    sources: "Facilitator reports, attendance, photographs",
    budget_eur: 3843.60,
    outcome: "Parents and students sensitized to child protection, gender, and rights."
  },
  {
    id: "ACT_4",
    result_code: "R1",
    activity_name: "Arrange SMC trainings (2/yr) & SMC meetings (4/yr) & CP committee meetings (3/yr) on sustainability and resource mapping.",
    sources: "SMC training books, SMC minutes book",
    budget_eur: 1617.74,
    outcome: "SMC members capable of managing degressive plans."
  },

  // R2 Activities
  {
    id: "ACT_5",
    result_code: "R2",
    activity_name: "Provide access to higher education for 80 youth from 3 ethnic minorities (stipends, books).",
    sources: "Tuition receipts, college student registers",
    budget_eur: 16327.99,
    outcome: "80 minority youth stabilized in college/university programs."
  },
  {
    id: "ACT_6",
    result_code: "R2",
    activity_name: "Provide monthly workshop to 100 minority children (9-13 yrs) and 3 workshops/month to 80 youth on reproductive health and rights.",
    sources: "Center rent ledgers, session logs",
    budget_eur: 6973.95,
    outcome: "Minority youth highly aware of health, hygiene, and rights."
  },
  {
    id: "ACT_7",
    result_code: "R2",
    activity_name: "Create and train 3 Youth Clubs and 3 Child Clubs (2 training sessions/yr).",
    sources: "Club training rosters, trainer invoices",
    budget_eur: 4280.26,
    outcome: "Club leaders mobilized for community human rights advocacy."
  },
  {
    id: "ACT_8",
    result_code: "R2",
    activity_name: "Arrange 1 educational exposure visit for 80 minority students annually.",
    sources: "Transport bills, student reports",
    budget_eur: 1267.67,
    outcome: "Empowered minority youth with expanded cultural exposure."
  },
  {
    id: "ACT_9",
    result_code: "R2",
    activity_name: "Creative awareness programs on human rights arranged by youth for general population (1/yr).",
    sources: "Session photographs, scripts, attendee logs",
    budget_eur: 890.97,
    outcome: "Strengthened harmony and reduced discrimination locally."
  },
  {
    id: "ACT_10",
    result_code: "R2",
    activity_name: "Publish newsletter on human rights situation in Mymensingh (1/yr).",
    sources: "Newsletter hardcopies, distribution records",
    budget_eur: 611.29,
    outcome: "Advocacy material widely read by public and authorities."
  },
  {
    id: "ACT_11",
    result_code: "R2",
    activity_name: "Raise awareness among 80 parents, 60 community members, 100 mainstream students, and 30 alumni per year.",
    sources: "Meeting lists, facilitator sheets",
    budget_eur: 3048.28,
    outcome: "Sustained community support for inclusive minority rights."
  },
  {
    id: "ACT_12",
    result_code: "R2",
    activity_name: "Arrange meetings (3/yr) and trainings (1/yr) for HRAF (Human Rights Forum) members.",
    sources: "Trainer schedules, HRAF registers",
    budget_eur: 3231.76,
    outcome: "HRAF and CHRF forums fully capable of local rights monitoring."
  },
  {
    id: "ACT_13",
    result_code: "R2",
    activity_name: "Forums and Youth Clubs arrange advocacy initiatives against child marriage and labor.",
    sources: "Banners, session attendance",
    budget_eur: 1707.22,
    outcome: "Substantial reduction in local child marriage cases."
  },

  // R3 Activities
  {
    id: "ACT_14",
    result_code: "R3",
    activity_name: "Create conducive learning environments for 300 CWD (infrastructure adjustments like ramps, toilets, stipends, materials).",
    sources: "SMC ramp logs, CWD stipend receipts",
    budget_eur: 39216.04,
    outcome: "300 CWD attending physical barrier-free classrooms."
  },
  {
    id: "ACT_15",
    result_code: "R3",
    activity_name: "Raise awareness in the community about disability, CWD rights, child protection, and inclusiveness.",
    sources: "SMC campaign rosters, banners",
    budget_eur: 4299.47,
    outcome: "Reduced social stigma for disabled families in Mymensingh."
  },
  {
    id: "ACT_16",
    result_code: "R3",
    activity_name: "Create and strengthen 6 Community Youth Groups (CYGs) (1 per union, 10 members each).",
    sources: "CYG logs, facilitator reports",
    budget_eur: 3098.79,
    outcome: "Locally driven CWD safeguarding network."
  },
  {
    id: "ACT_17",
    result_code: "R3",
    activity_name: "Provide assistive devices to 30 CWD (Year 1) and PRT and ADL therapy (Years 1-3).",
    sources: "Physiotherapist registers, device handover audit",
    budget_eur: 14613.64,
    outcome: "Significantly improved physical condition of 60 disabled children."
  },

  // R4 Activities
  {
    id: "ACT_18",
    result_code: "R4",
    activity_name: "Train PCC management and project staff on savings and cooperative structures.",
    sources: "Staff certificate records",
    budget_eur: 1243.53,
    outcome: "Staff equipped with robust savings audit capacity."
  },
  {
    id: "ACT_19",
    result_code: "R4",
    activity_name: "Establish 40 active self-help groups (SHGs) in target communities with savings books.",
    sources: "Cooperative ledgers, SHG savings logs",
    budget_eur: 3951.23,
    outcome: "40 SHGs maintaining weekly savings with audited passbooks."
  },
  {
    id: "ACT_20",
    result_code: "R4",
    activity_name: "Provide structural vocational training to 1,020 SHG members.",
    sources: "Vocational registers, trainer handouts",
    budget_eur: 15093.70,
    outcome: "1,020 members certified in livestock, tailoring, and micro-trade."
  },
  {
    id: "ACT_21",
    result_code: "R4",
    activity_name: "Provide input support (seed money, sewing machines, goats, poultry) to SHG members launching IGA.",
    sources: "Input logs, signed inventory handover",
    budget_eur: 66484.31,
    outcome: "816 sustainable micro-businesses successfully launched."
  },

  // R5 Activities
  {
    id: "ACT_22",
    result_code: "R5",
    activity_name: "Arrange 36 advocacy campaigns and linkage forums bringing together beneficiaries, local leaders, and safety net officers.",
    sources: "Advocacy correspondence, safety net approval records",
    budget_eur: 9537.04,
    outcome: "Strong linkage with safety net allowances, vocational allocations, and schools."
  }
];

// Helper to initialize tables in alasql
export function setupAlasqlSchema(alasqlInstance: any, indicators: Indicator[], logframe: LogframeEntry[], activities: ActivityBudget[]) {
  try {
    // Clear any previous tables to avoid conflicts
    alasqlInstance.exec("DROP TABLE IF EXISTS indicators");
    alasqlInstance.exec("DROP TABLE IF EXISTS logframe");
    alasqlInstance.exec("DROP TABLE IF EXISTS activities");
    alasqlInstance.exec("DROP TABLE IF EXISTS project_meta");

    // Create Tables
    alasqlInstance.exec(`
      CREATE TABLE indicators (
        id STRING,
        result_code STRING,
        activity_code STRING,
        indicator_number INT,
        indicator_name STRING,
        means_of_verification STRING,
        baseline STRING,
        data_source STRING,
        total_target_3yr STRING,
        year2_expect STRING,
        actual_number STRING,
        actual_pct INT,
        progress_assessment STRING,
        variance STRING,
        variance_justification STRING
      )
    `);

    alasqlInstance.exec(`
      CREATE TABLE logframe (
        id STRING,
        level STRING,
        logic STRING,
        ovi STRING,
        sources STRING,
        risks STRING
      )
    `);

    alasqlInstance.exec(`
      CREATE TABLE activities (
        id STRING,
        result_code STRING,
        activity_name STRING,
        sources STRING,
        budget_eur NUMERIC,
        outcome STRING
      )
    `);

    alasqlInstance.exec(`
      CREATE TABLE project_meta (
        name STRING,
        sponsor STRING,
        budget_eur NUMERIC,
        duration STRING,
        region STRING
      )
    `);

    // Insert data
    alasqlInstance.tables.indicators.data = indicators.map(ind => ({ ...ind }));
    alasqlInstance.tables.logframe.data = logframe.map(lf => ({ ...lf }));
    alasqlInstance.tables.activities.data = activities.map(act => ({ ...act }));
    
    alasqlInstance.exec(`
      INSERT INTO project_meta VALUES 
      ('EREDMCM Project', 'DGD Belgium / NGO partners', 256000.00, 'July 2025 - June 2028', 'Mymensingh, Bangladesh')
    `);

    console.log("[SQLite/Alasql] Schema and data bootstrapped successfully!");
  } catch (err) {
    console.error("[SQLite/Alasql] Bootstrapping failed:", err);
  }
}
