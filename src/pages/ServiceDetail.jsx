import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ArrowRight } from 'lucide-react';
import usePageMeta from '../hooks/usePageMeta';

const serviceData = {
  'cam-audit': {
    title: 'Common Area Maintenance (CAM) Audit',
    ctaName: 'your CAM audit',
    metaTitle: 'CAM Audit Services for Business Centres, Malls & RWAs',
    metaDescription:
      'Common Area Maintenance (CAM) audit by Chartered Accountants: cost verification, apportionment, reconciliation and reporting for corporate business centres, retail malls and RWAs.',
    tagline: 'Independent verification of common area costs, apportionment and recoveries.',
    overview:
      'A CAM audit checks whether the common area maintenance charges billed to occupants match the costs actually incurred and the terms of the lease or maintenance agreement. We work with corporate business centres, retail malls and resident welfare associations (RWAs) to verify costs, test how they are shared, and report the result clearly. We are leading CAM experts, and our team brings hands-on experience of CAM costs, area statements and occupant-wise recoveries.',
    link: { to: '/services/cam-charges-gst-tds', label: 'Read our guide to GST, TDS and SAC code on CAM charges' },
    sections: [
      { heading: 'Cost Verification', items: ['Vouching of CAM expenses to invoices and contracts', 'Review of housekeeping, security and facility management costs', 'Electricity, diesel generator and HVAC cost checks', 'Identification of capital or excluded items charged to CAM'] },
      { heading: 'Apportionment Review', items: ['Verification of leasable and occupied area', 'Recalculation of each occupant’s share', 'Treatment of vacant units', 'Review of caps, exclusions and management fees'] },
      { heading: 'Reconciliation', items: ['Budgeted against actual CAM cost', 'Advance collections against final charge', 'Year-end surplus or shortfall per occupant', 'GST treatment and input tax credit review'] },
      { heading: 'Vendor & Contract Review', items: ['Contract rates against amounts billed', 'Manpower deployment against attendance records', 'Service-level and penalty clauses', 'Procurement and approval controls'] },
      { heading: 'Reporting', items: ['Statement of CAM expenditure', 'Apportionment statements by occupant', 'Independent accountant’s report', 'Observations and recommended corrections'] },
      { heading: 'Who We Work With', items: ['Corporate business centres', 'Retail malls', 'Resident welfare associations (RWAs)'] },
    ],
    faqs: [
      { q: 'What is a CAM audit?', a: 'It is an independent review of common area maintenance charges. It checks that the costs are genuine, allowed by the agreement, and shared correctly between occupants.' },
      { q: 'Is a CAM audit mandatory?', a: 'The requirement generally comes from the lease or maintenance agreement rather than from a specific law. Many agreements give occupants a right to audited CAM statements, so the wording of yours should be checked first. An RWA may separately need its annual accounts audited under its registration law or bye-laws, which is different from a CAM audit.' },
      { q: 'What documents are needed?', a: 'Usually the lease or maintenance agreements, area statement, CAM ledger, vendor contracts and invoices, utility bills, and the CAM invoices raised on occupants.' },
      { q: 'Who do you carry out CAM audits for?', a: 'Corporate business centres, retail malls and resident welfare associations (RWAs). We do not take up CAM audits for individual landlords.' },
    ],
  },
  'cam-charges-gst-tds': {
    title: 'CAM Charges: GST, TDS, SAC Code & Calculation',
    ctaName: 'a review of your CAM charges',
    metaTitle: 'CAM Charges: GST Rate, TDS, SAC Code & Calculation',
    metaDescription:
      'How common area maintenance (CAM) charges are calculated and taxed in India: 18% GST, TDS at 1% or 2%, SAC code and the Rs 7,500 limit for RWAs.',
    tagline: 'How CAM charges are worked out, and which taxes apply to them.',
    overview:
      'Common area maintenance (CAM) charges are what occupants pay towards shared costs such as housekeeping, security, lifts and power back-up. They are usually billed separately from rent, and that matters: GST generally applies at 18%, while TDS (tax the payer deducts before paying) is normally at the lower contractor rate and not the rent rate. This guide explains the calculation and the tax treatment for business centres, retail malls and resident welfare associations (RWAs).',
    link: { to: '/services/cam-audit', label: 'See what a CAM audit covers' },
    sections: [
      { heading: 'How CAM Is Calculated', items: ['Add up the common area costs the agreement allows', 'Remove excluded items, such as capital work, if the agreement says so', 'Divide by the total area to get a rate per square foot', 'Multiply by the area of each occupant', 'At year end, compare the advance collected with the actual cost'] },
      { heading: 'Worked Example', items: ['Yearly CAM cost Rs 12,00,000 for 20,000 sq ft, which is Rs 60 per sq ft', 'An occupant with 2,000 sq ft pays Rs 1,20,000 a year, or Rs 10,000 a month', 'GST at 18% on Rs 10,000 is Rs 1,800, so the monthly bill is Rs 11,800', 'A company deducting TDS at 2% on Rs 10,000 deducts Rs 200 and pays Rs 11,600'] },
      { heading: 'GST on CAM', items: ['Generally 18% on commercial CAM charges', 'Electricity billed with maintenance is normally taxed at the same rate as the maintenance', 'Electricity recovered at the exact amount charged by the supply company can be left out of the taxable value', 'RWAs have a separate Rs 7,500 exemption, explained below'] },
      { heading: 'SAC Code', items: ['SAC is the service code shown on a GST invoice. HSN codes are for goods', '9995 was accepted in a 2025 West Bengal advance ruling on maintenance charges collected from occupants', '9972, the code for renting property, may fit where maintenance is part of a single rental supply', 'The right code depends on who provides the service and what the agreement says'] },
      { heading: 'TDS on CAM', items: ['Normally treated as a contractor payment under section 393(1) of the Income-tax Act, 2025 (earlier section 194C)', '1% if the payee is an individual or HUF (Hindu undivided family), 2% for others', 'No TDS if a single payment is up to Rs 30,000 and the total for the year is up to Rs 1,00,000', 'If maintenance is built into one rent figure, the 10% rent rate may apply'] },
      { heading: 'What to Check on a CAM Bill', items: ['The area used matches the agreement', 'Rent and CAM are shown separately', 'Electricity is billed at actual cost or taxed correctly', 'The SAC code and GST rate are shown', 'The year-end adjustment has been given'] },
    ],
    faqs: [
      { q: 'What is the GST rate on CAM charges?', a: 'Generally 18% for commercial property. For an RWA, charges to its own members are exempt up to Rs 7,500 per member per month.' },
      { q: 'What is the TDS rate on common area maintenance charges?', a: 'Normally 2% where the payee is a company or firm, and 1% where it is an individual or HUF. The Delhi High Court has held that CAM charges paid separately from rent are payments for a service and not rent (CIT (TDS) v. Liberty Retail Revolutions Ltd., 2025). In February 2026 the Supreme Court declined to interfere in a similar case.' },
      { q: 'When does an RWA have to charge GST on maintenance?', a: 'When its yearly turnover is above Rs 20 lakh and the charge is above Rs 7,500 per member per month. The government’s 2019 circular says GST then applies to the full amount and not only the excess. A person who owns two flats gets the limit for each flat.' },
      { q: 'Is GST charged on electricity recovered from occupants?', a: 'If electricity is supplied along with renting or maintenance, it is normally taxed like the main service, even if billed separately. If the owner or RWA recovers only what the electricity company charged, it can be treated as a pure agent (someone who only passes on a cost) and the amount is left out of the taxable value.' },
      { q: 'Are CAM charges the same as rent?', a: 'No. Rent is paid for using the space. CAM is paid for running and maintaining the shared areas. Keeping the two separate in the agreement and on the invoice helps support the correct tax treatment.' },
    ],
  },
  'fema-rbi-compliance': {
    title: 'FEMA & RBI Compliance',
    ctaName: 'FEMA and RBI compliance',
    metaTitle: 'FEMA & RBI Compliance Services in Delhi: FC-GPR, FLA, ODI',
    metaDescription:
      'FEMA and RBI compliance by Chartered Accountants in Green Park, New Delhi: FC-GPR, FC-TRS, FLA return, ODI and APR reporting, ECB, delayed filings and compounding.',
    tagline: 'Support with foreign investment, overseas investment and RBI reporting.',
    overview:
      'Money that moves into or out of India as investment or borrowing usually brings a reporting duty under the Foreign Exchange Management Act, 1999. We help companies, LLPs, investors and NRIs structure these transactions, complete the filings through their authorised dealer bank, and correct past delays.',
    sections: [
      { heading: 'Foreign Investment into India', items: ['Entry route and sectoral cap review', 'FC-GPR: reporting shares issued to a foreign investor', 'FC-TRS: reporting shares transferred between a resident and a non-resident', 'Pricing and valuation requirements'] },
      { heading: 'Overseas Investment from India', items: ['ODI and OPI classification', 'Form FC: reporting money invested in a foreign company', 'APR: yearly report on how the overseas company performed', 'Step-down subsidiary review'] },
      { heading: 'Annual & Periodic Returns', items: ['FLA return: yearly statement of foreign investment received and held abroad', 'Form DI: reporting investment by a foreign-owned Indian company in another Indian company', 'Compliance calendar for each entity'] },
      { heading: 'Borrowing & Remittances', items: ['ECB forms: registering and reporting loans from foreign lenders', 'Forms 145 and 146 (earlier 15CA and 15CB): tax declaration and CA certificate for payments abroad', 'Liberalised Remittance Scheme advisory', 'Repatriation for NRIs'] },
      { heading: 'Delays & Contraventions', items: ['Review of missed or incorrect filings', 'Late submission fee computation', 'Compounding: settling a FEMA contravention with RBI', 'Replies to AD bank and RBI queries'] },
      { heading: 'Who We Work With', items: ['Indian companies with foreign investors', 'Foreign companies with Indian subsidiaries', 'Startups raising funds from abroad', 'NRIs and resident individuals'] },
    ],
    faqs: [
      { q: 'Our company has a foreign shareholder. Which forms apply to us?', a: 'Usually FC-GPR within 30 days of allotting shares to the investor, FC-TRS within 60 days if shares are later transferred between a resident and a non-resident, and the FLA return by 15 July every year.' },
      { q: 'Is the FLA return needed if there was no new investment this year?', a: 'Yes, if foreign investment or overseas investment was still outstanding on 31 March.' },
      { q: 'We own a company abroad. What must we file in India?', a: 'Form FC when you invest and the Annual Performance Report by 31 December every year. An Indian company or LLP usually files the FLA return as well.' },
      { q: 'What if a filing was missed?', a: 'Many reporting delays can be regularised by filing late with a late submission fee. Other contraventions may need compounding. The right route depends on the facts and the length of the delay.' },
    ],
  },
  'international-business-setup': {
    title: 'International Business Setup',
    ctaName: 'setting up your business abroad',
    metaTitle: 'International Business Setup: UAE, UK, USA, Singapore, Australia',
    metaDescription:
      'Set up a company in the UAE, UK, USA, Singapore or Australia from India, with entity choice, incorporation, ODI and FEMA reporting, tax and annual compliance handled together.',
    tagline: 'Set up abroad with the overseas and Indian compliance planned together.',
    overview:
      'Forming a company overseas is only half the work for an Indian business. The investment must also follow India’s overseas investment rules, and the structure must hold up for tax in both countries. We plan the entity, the funding route and the reporting together before any money leaves India.',
    link: { to: '/international-desk', label: 'Compare company formation in the UK, USA, Dubai and Singapore' },
    sections: [
      { heading: 'Choosing Country & Structure', items: ['Comparison of the UAE, UK, USA, Singapore and Australia', 'Subsidiary, branch or LLC', 'Holding company structure', 'Free zone or mainland in the UAE'] },
      { heading: 'Incorporation', items: ['Name approval and registration', 'Company charter and shareholder documents', 'Coordination with local agents', 'Bank account documentation'] },
      { heading: 'Indian ODI & FEMA Steps', items: ['Check on whether, and how much, you can invest abroad', 'Form FC: reporting the investment to RBI through your bank', 'UIN: the RBI number needed before money is sent', 'APR: yearly report on how the overseas company performed'] },
      { heading: 'Cross-Border Tax', items: ['Tax treaty (DTAA) review: avoiding tax on the same income twice', 'Place of management review: whether the overseas company could be taxed in India', 'Transfer pricing: fair pricing between your Indian and overseas companies', 'Reporting foreign assets in your Indian tax return'] },
      { heading: 'Ongoing Compliance', items: ['Bookkeeping and annual accounts', 'Local tax and VAT or GST returns', 'Annual filings with the local registry', 'Group reporting to the Indian parent'] },
      { heading: 'Foreign Companies Entering India', items: ['Indian subsidiary incorporation', 'Branch, liaison or project office', 'FDI route and reporting', 'Tax and GST registrations'] },
    ],
    faqs: [
      { q: 'Can an Indian company open a subsidiary abroad?', a: 'Yes, under the Foreign Exchange Management (Overseas Investment) Rules, 2022, subject to limits, permitted activities and reporting through an authorised dealer bank.' },
      { q: 'Can a resident individual own a foreign company?', a: 'Yes, within the Liberalised Remittance Scheme limit and subject to the overseas investment rules. Extra restrictions apply to financial services and step-down subsidiaries.' },
      { q: 'What should be done before sending money abroad?', a: 'Confirm that the activity and structure are permitted, then file Form FC with your bank and obtain the UIN, the RBI number for that investment, before the money is sent.' },
      { q: 'Is there yearly reporting in India?', a: 'Usually yes. This includes the Annual Performance Report by 31 December, the FLA return by 15 July where applicable, and foreign asset disclosure in the income tax return.' },
    ],
  },
  'business-setup-advisory': {
    title: 'Business Setup Advisory',
    tagline: 'Expert guidance for company formation and regulatory approvals across India.',
    overview:
      'SGNG & Associates (I) provides comprehensive business setup advisory services to help entrepreneurs and businesses establish their presence in India. From entry strategy to regulatory approvals, we handle every aspect of business formation.',
    sections: [
      {
        heading: 'Entry Strategy',
        items: [
          'Market analysis and feasibility studies',
          'Business structure recommendations',
          'Joint venture and partnership advisory',
          'Foreign investment structuring',
        ],
      },
      {
        heading: 'Location Study & Incentives',
        items: [
          'State-wise incentive analysis',
          'SEZ and industrial park advisory',
          'Land and infrastructure assessment',
          'Government subsidy identification',
        ],
      },
      {
        heading: 'Project Management',
        items: [
          'End-to-end project coordination',
          'Timeline and milestone management',
          'Vendor and contractor liaison',
          'Budget planning and monitoring',
        ],
      },
      {
        heading: 'Regulatory Approvals',
        items: [
          'Company incorporation (Private/Public/LLP)',
          'Industry-specific licenses and permits',
          'Environmental clearances',
          'FEMA and RBI approvals',
        ],
      },
      {
        heading: 'Startup Support',
        items: [
          'Startup India registration',
          'DPIIT recognition',
          'Tax exemption applications',
          'Seed funding facilitation',
        ],
      },
      {
        heading: 'Secretarial Support',
        items: [
          'Board meeting compliance',
          'Annual filing management',
          'Statutory register maintenance',
          'Director and shareholder services',
        ],
      },
    ],
  },
  'transaction-advisory': {
    title: 'Transaction Advisory',
    tagline: 'M&A advisory, due diligence, valuations and financial modeling.',
    overview:
      'Our Transaction Advisory practice supports clients through the entire deal lifecycle — from identifying targets and structuring transactions to performing rigorous due diligence and post-merger integration.',
    sections: [
      {
        heading: 'Mergers & Acquisitions',
        items: [
          'Target identification and screening',
          'Deal structuring and negotiation',
          'Regulatory and antitrust advisory',
          'Post-merger integration support',
        ],
      },
      {
        heading: 'Buy-Side Advisory',
        items: [
          'Acquisition strategy development',
          'Target valuation and pricing',
          'Synergy assessment',
          'Transaction execution support',
        ],
      },
      {
        heading: 'Sell-Side Advisory',
        items: [
          'Business valuation for exit',
          'Information memorandum preparation',
          'Buyer identification and outreach',
          'Deal negotiation and closure',
        ],
      },
      {
        heading: 'Valuation Services',
        items: [
          'Business valuation (DCF, comparable analysis)',
          'Intangible asset valuation',
          'Purchase price allocation',
          'Fairness opinions',
        ],
      },
      {
        heading: 'Due Diligence',
        items: [
          'Financial due diligence',
          'Tax due diligence',
          'Commercial due diligence',
          'Operational due diligence',
        ],
      },
      {
        heading: 'Corporate Debt Restructuring',
        items: [
          'Debt advisory and restructuring',
          'Lender negotiation support',
          'Working capital optimization',
          'Financial modeling and projections',
        ],
      },
    ],
  },
  'taxation-regulatory-services': {
    title: 'Taxation & Regulatory Services',
    tagline: 'Tax planning, international taxation, transfer pricing and compliance.',
    overview:
      'We provide end-to-end taxation and regulatory services that help businesses optimize their tax positions while maintaining full compliance with Indian and international tax laws.',
    sections: [
      {
        heading: 'Tax Planning & Advisory',
        items: [
          'Corporate tax planning and optimization',
          'Personal tax planning',
          'Tax-efficient structuring',
          'Capital gains advisory',
        ],
      },
      {
        heading: 'International Taxation',
        items: [
          'Double taxation avoidance agreements (DTAA)',
          'Cross-border transaction structuring',
          'Expatriate taxation',
          'Permanent establishment advisory',
        ],
      },
      {
        heading: 'Transfer Pricing',
        items: [
          'Transfer pricing documentation',
          'Benchmarking studies',
          'Advance pricing agreements',
          'Transfer pricing audit defense',
        ],
      },
      {
        heading: 'Indirect Tax Advisory',
        items: [
          'GST planning and optimization',
          'Customs duty advisory',
          'Anti-dumping duty matters',
          'Indirect tax litigation support',
        ],
      },
      {
        heading: 'Dispute Resolution',
        items: [
          'Tax litigation management',
          'Appeals before CIT(A) and ITAT',
          'Advance ruling applications',
          'Settlement commission representations',
        ],
      },
    ],
  },
  'audit-assurance-services': {
    title: 'Audit & Assurance Services',
    tagline: 'Cost reduction, management, mystery, and revenue audits.',
    overview:
      'Our audit and assurance practice delivers comprehensive audit solutions that go beyond compliance to provide meaningful business insights. We combine deep industry knowledge with rigorous methodologies.',
    sections: [
      {
        heading: 'Cost Reduction Audit',
        items: [
          'Process cost analysis',
          'Operational efficiency review',
          'Vendor cost optimization',
          'Overhead rationalization',
        ],
      },
      {
        heading: 'Management Audit',
        items: [
          'Organizational effectiveness review',
          'Strategic alignment assessment',
          'Performance benchmarking',
          'Governance framework evaluation',
        ],
      },
      {
        heading: 'Mystery Audit',
        items: [
          'Customer experience assessment',
          'Service quality evaluation',
          'Compliance verification visits',
          'Brand standard adherence checks',
        ],
      },
      {
        heading: 'Revenue Audit',
        items: [
          'Revenue leakage identification',
          'Billing accuracy review',
          'Contract compliance verification',
          'Revenue recognition assessment',
        ],
      },
      {
        heading: 'Statutory Audit',
        items: [
          'Companies Act audit',
          'Tax audit under Section 44AB',
          'Bank audit',
          'Co-operative society audit',
        ],
      },
      {
        heading: 'IPO Advisory',
        items: [
          'IPO readiness assessment',
          'DRHP preparation support',
          'Financial restructuring for listing',
          'Post-listing compliance advisory',
        ],
      },
    ],
  },
  'non-core-process-outsourcing': {
    title: 'Non-Core Process Outsourcing',
    tagline: 'Virtual CFO, payroll, compliance diagnostics and reconciliation.',
    overview:
      'We help businesses focus on their core competencies by managing their non-core financial and administrative processes. Our outsourcing solutions reduce costs while improving accuracy and compliance.',
    sections: [
      {
        heading: 'Virtual CFO Services',
        items: [
          'Financial strategy and planning',
          'Cash flow management',
          'Investor and board reporting',
          'Budgeting and forecasting',
        ],
      },
      {
        heading: 'Payroll Management',
        items: [
          'Monthly payroll processing',
          'PF, ESI and PT compliance',
          'Form 16 generation',
          'Payroll tax optimization',
        ],
      },
      {
        heading: 'Compliance Diagnostics',
        items: [
          'Regulatory compliance health check',
          'Gap analysis and remediation',
          'Compliance calendar management',
          'Penalty risk assessment',
        ],
      },
      {
        heading: 'Reconciliation Services',
        items: [
          'Bank reconciliation',
          'Intercompany reconciliation',
          'Vendor and customer ledger reconciliation',
          'GST reconciliation (GSTR-2A/2B)',
        ],
      },
      {
        heading: 'MIS Reporting',
        items: [
          'Customized management reports',
          'Dashboard creation',
          'KPI tracking and analysis',
          'Variance analysis',
        ],
      },
      {
        heading: 'Secretarial Compliance',
        items: [
          'Annual return filing',
          'Board meeting management',
          'Statutory register maintenance',
          'ROC compliance',
        ],
      },
      {
        heading: 'Back Office Support',
        items: [
          'Data entry and processing',
          'Invoice management',
          'Document digitization',
          'Administrative support',
        ],
      },
    ],
  },
  'forensic-accounting': {
    title: 'Forensic Accounting and Fraud Detection',
    tagline: 'Prevention, detection and investigation of financial fraud.',
    overview:
      'Our forensic accounting team combines financial expertise with investigative skills to help organizations prevent, detect, and respond to fraud and financial irregularities.',
    sections: [
      {
        heading: 'Fraud Prevention',
        items: [
          'Anti-fraud framework design',
          'Internal control strengthening',
          'Fraud risk assessment',
          'Employee awareness training',
          'Whistleblower mechanism setup',
        ],
      },
      {
        heading: 'Fraud Detection',
        items: [
          'Data analytics and pattern recognition',
          'Transaction monitoring',
          'Anomaly detection',
          'Forensic data mining',
          'Digital forensics',
        ],
      },
      {
        heading: 'Fraud Investigation',
        items: [
          'Evidence collection and preservation',
          'Witness interviews and statements',
          'Asset tracing',
          'Quantification of losses',
          'Expert witness services',
        ],
      },
      {
        heading: 'Coverage Areas',
        items: [
          'Financial statement fraud',
          'Asset misappropriation',
          'Corruption and bribery',
          'Cyber fraud and identity theft',
          'Insurance claims fraud',
          'Vendor and procurement fraud',
        ],
      },
    ],
  },
  'gst-related-services': {
    title: 'GST Related Services',
    tagline: 'Registration, compliance, certifications, annual returns and GST audit.',
    overview:
      "We provide comprehensive GST services from registration to audit, helping businesses navigate the complexities of India's goods and services tax regime with confidence.",
    sections: [
      {
        heading: 'GST Registration',
        items: [
          'New GST registration',
          'Amendment of registration',
          'Cancellation and revocation',
          'Registration for e-commerce operators',
        ],
      },
      {
        heading: 'GST Compliance',
        items: [
          'Monthly/quarterly return filing (GSTR-1, GSTR-3B)',
          'Input tax credit reconciliation',
          'GSTR-2A/2B matching',
          'E-way bill compliance',
        ],
      },
      {
        heading: 'GST Certifications',
        items: [
          'Reconciliation certificates',
          'Refund certifications',
          'Export documentation',
          'Special category certifications',
        ],
      },
      {
        heading: 'Annual Returns & Audit',
        items: [
          'GSTR-9 annual return preparation',
          'GSTR-9C reconciliation statement',
          'GST audit under Section 65',
          'Department audit representation',
        ],
      },
      {
        heading: 'GST Advisory',
        items: [
          'GST impact analysis',
          'Rate classification advisory',
          'Place of supply determination',
          'Anti-profiteering compliance',
        ],
      },
    ],
  },
  'business-automation-ai-advisory': {
    title: 'Business Automation & AI Advisory',
    tagline: 'AI-powered automation solutions for accounting, compliance, and business processes.',
    overview:
      'We help businesses harness the power of Artificial Intelligence and automation to streamline financial operations, reduce manual effort, and gain real-time insights. Our AI advisory practice combines deep domain expertise in accounting and compliance with cutting-edge technology solutions.',
    sections: [
      {
        heading: 'AI Strategy & Consulting',
        items: [
          'AI readiness assessment for your business',
          'Custom AI roadmap and implementation plan',
          'ROI analysis for automation initiatives',
          'Technology stack evaluation and recommendation',
          'Change management and adoption strategy',
        ],
      },
      {
        heading: 'Accounting & Finance Automation',
        items: [
          'Automated bookkeeping and transaction categorization',
          'AI-powered invoice processing and matching',
          'Automated bank reconciliation',
          'Smart expense management and approval workflows',
          'Automated financial report generation',
        ],
      },
      {
        heading: 'Tax & Compliance Automation',
        items: [
          'Automated GST return preparation and filing',
          'AI-driven tax computation and optimization',
          'Compliance calendar automation with alerts',
          'Automated TDS computation and return filing',
          'Regulatory change monitoring and impact analysis',
        ],
      },
      {
        heading: 'Process Automation (RPA)',
        items: [
          'Robotic Process Automation for repetitive tasks',
          'Data extraction and migration automation',
          'Automated data validation and quality checks',
          'Workflow automation for approvals and escalations',
          'Integration between legacy and modern systems',
        ],
      },
      {
        heading: 'AI-Powered Analytics & Reporting',
        items: [
          'Real-time financial dashboards and KPI tracking',
          'Predictive analytics for cash flow forecasting',
          'Anomaly detection for fraud prevention',
          'Customer and vendor analytics',
          'Business intelligence and trend analysis',
        ],
      },
      {
        heading: 'Document Intelligence',
        items: [
          'AI-powered document processing and OCR',
          'Smart contract analysis and extraction',
          'Automated audit evidence collection',
          'Digital document management and archival',
          'Intelligent search across financial documents',
        ],
      },
    ],
  },
  'internal-financial-controls': {
    title: 'Internal Financial Controls (IFC)',
    tagline: 'Design and implementation of ICFR frameworks.',
    overview:
      'We help companies design, implement, and test Internal Controls over Financial Reporting (ICFR) as mandated by the Companies Act, 2013, ensuring robust governance and accurate financial reporting.',
    sections: [
      {
        heading: 'Legal Requirements',
        items: [
          'Section 134(5)(e) compliance',
          'Section 143(3)(i) auditor reporting',
          'CARO 2020 requirements',
          'Board and audit committee responsibilities',
        ],
      },
      {
        heading: 'ICFR Framework Design',
        items: [
          'Risk assessment and control mapping',
          'Process documentation and flowcharts',
          'Control design and implementation',
          'Policy and procedure development',
        ],
      },
      {
        heading: 'Control Testing',
        items: [
          'Test of design effectiveness',
          'Test of operating effectiveness',
          'Deficiency identification and classification',
          'Remediation support',
        ],
      },
      {
        heading: 'Ongoing Monitoring',
        items: [
          'Continuous monitoring framework',
          'Control self-assessment programs',
          'Periodic review and updates',
          'Management reporting on IFC status',
        ],
      },
    ],
  },
  'internal-audit': {
    title: 'Internal Audit',
    tagline: 'Risk-based internal audit and fraud risk management.',
    overview:
      'Our risk-based internal audit approach helps organizations strengthen governance, improve operational efficiency, and manage risks effectively. We align our audit methodology with global standards (IIA).',
    sections: [
      {
        heading: 'Section 138 Compliance',
        items: [
          'Applicability assessment',
          'Internal audit function setup',
          'Audit committee reporting',
          'Regulatory compliance verification',
        ],
      },
      {
        heading: 'Audit Methodology',
        items: [
          'Risk-based audit planning',
          'Process and transaction testing',
          'Data analytics-driven auditing',
          'Continuous auditing techniques',
        ],
      },
      {
        heading: 'Audit Areas',
        items: [
          'Financial controls and reporting',
          'Procurement and vendor management',
          'Revenue and receivables',
          'Human resource processes',
          'IT general and application controls',
        ],
      },
      {
        heading: 'Fraud Risk Management',
        items: [
          'Fraud risk assessment',
          'Red flag identification',
          'Forensic audit integration',
          'Anti-fraud program development',
        ],
      },
    ],
  },
  'book-keeping-accounting': {
    title: 'Book Keeping & Accounting Services',
    tagline: 'Complete bookkeeping, financial statements and MIS reporting.',
    overview:
      'We provide comprehensive bookkeeping and accounting services that give businesses accurate, timely financial information. Our team is proficient across all major accounting software platforms.',
    sections: [
      {
        heading: 'Bookkeeping Services',
        items: [
          'Day-to-day transaction recording',
          'Accounts payable and receivable management',
          'Bank and credit card reconciliation',
          'Expense categorization and tracking',
        ],
      },
      {
        heading: 'Financial Statements',
        items: [
          'Balance sheet preparation',
          'Profit and loss statement',
          'Cash flow statement',
          'Notes to accounts',
        ],
      },
      {
        heading: 'MIS Reporting',
        items: [
          'Customized management reports',
          'Budget vs. actual analysis',
          'Department-wise profitability',
          'Cash flow forecasting',
        ],
      },
      {
        heading: 'Software Expertise',
        items: [
          'Tally Prime / Tally ERP 9',
          'QuickBooks',
          'Zoho Books',
          'SAP and Oracle Financials',
          'Microsoft Dynamics',
        ],
      },
      {
        heading: 'Specialized Services',
        items: [
          'Fixed asset accounting',
          'Inventory accounting',
          'Intercompany accounting',
          'Multi-currency accounting',
        ],
      },
    ],
  },
  'physical-verification': {
    title: 'Physical Verification',
    tagline: 'Inventory verification and fixed asset management.',
    overview:
      'Our physical verification services help organizations maintain accurate records of their inventory and fixed assets, ensuring compliance with accounting standards and internal control requirements.',
    sections: [
      {
        heading: 'Inventory Verification',
        items: [
          'Complete stock taking and counting',
          'Sample-based verification',
          'Obsolete and slow-moving stock identification',
          'Inventory valuation review',
          'Warehouse and storage audit',
        ],
      },
      {
        heading: 'Fixed Asset Management',
        items: [
          'Physical verification of fixed assets',
          'Asset tagging and labeling',
          'Asset register reconciliation',
          'Impairment assessment',
          'Disposal and write-off verification',
        ],
      },
      {
        heading: 'Reporting',
        items: [
          'Verification reports with observations',
          'Discrepancy analysis',
          'Recommendations for improvement',
          'Management action tracking',
        ],
      },
    ],
  },
  'startup-services': {
    title: 'Startup Services',
    tagline: 'End-to-end support from incorporation to funding advisory.',
    overview:
      'We are passionate about supporting startups at every stage of their journey. From incorporation to fundraising, our comprehensive suite of services is designed to help startups build strong financial foundations.',
    sections: [
      {
        heading: 'Company Incorporation',
        items: [
          'Private limited company registration',
          'LLP formation',
          'One Person Company (OPC) setup',
          'Section 8 company (NGO) registration',
        ],
      },
      {
        heading: 'Startup India Registration',
        items: [
          'DPIIT recognition application',
          'Tax exemption under Section 80-IAC',
          'Self-certification compliance',
          'Intellectual property fast-tracking',
        ],
      },
      {
        heading: 'Funding Advisory',
        items: [
          'Pitch deck and financial model preparation',
          'Investor connect and introductions',
          'Term sheet negotiation support',
          'Due diligence preparation',
        ],
      },
      {
        heading: 'Compliance & Accounting',
        items: [
          'Monthly bookkeeping',
          'GST and TDS compliance',
          'Annual filings (ROC, IT, GST)',
          'Statutory audit',
        ],
      },
      {
        heading: 'Virtual CFO for Startups',
        items: [
          'Financial planning and budgeting',
          'Burn rate monitoring',
          'Runway analysis',
          'Board and investor reporting',
        ],
      },
    ],
  },
};

const allSlugs = Object.keys(serviceData);

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = serviceData[slug];
  usePageMeta(service?.metaTitle ?? service?.title ?? "Service Not Found", service?.metaDescription ?? service?.tagline, { noindex: !service });

  if (!service) {
    return (
      <main className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
        <h1 className="font-serif text-4xl font-bold text-primary-900">Service Not Found</h1>
        <p className="mt-4 text-primary-700/70">The service you are looking for does not exist.</p>
        <Link
          to="/services"
          className="mt-8 inline-flex items-center gap-2 rounded-lg bg-accent-500 px-6 py-3 font-semibold text-primary-900 transition-all duration-300 hover:bg-accent-600"
        >
          <ArrowLeft className="h-4 w-4" />
          View All Services
        </Link>
      </main>
    );
  }

  const currentIndex = allSlugs.indexOf(slug);
  const prevSlug = currentIndex > 0 ? allSlugs[currentIndex - 1] : null;
  const nextSlug = currentIndex < allSlugs.length - 1 ? allSlugs[currentIndex + 1] : null;

  return (
    <main>
      {/* Hero */}
      <section className="hero-gradient py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/services"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-primary-100/70 transition-colors duration-200 hover:text-accent-500"
          >
            <ArrowLeft className="h-4 w-4" />
            All Services
          </Link>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-accent-500">
            Our Services
          </p>
          <h1 className="font-serif text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {service.title}
          </h1>
          <div className="mt-4 flex items-center gap-3">
            <span className="h-px w-10 bg-accent-500/40" />
            <span className="h-1.5 w-1.5 rotate-45 bg-accent-500" />
            <span className="h-px w-10 bg-accent-500/40" />
          </div>
          <p className="mt-6 max-w-2xl text-lg text-primary-100/80">{service.tagline}</p>
        </div>
      </section>

      {/* Overview */}
      <section className="bg-white py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-serif text-3xl font-bold text-primary-900 sm:text-4xl">Overview</h2>
            <div className="mt-2 h-1 w-16 rounded bg-accent-500" />
            <p className="mt-6 text-lg leading-relaxed text-primary-700/80">{service.overview}</p>
            {service.link && (
              <Link
                to={service.link.to}
                className="mt-6 inline-flex items-center gap-2 font-semibold text-accent-600 hover:underline"
              >
                {service.link.label}
                <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Service Sections */}
      <section className="section-gradient py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {service.sections.map((section) => (
              <div
                key={section.heading}
                className="rounded-xl border border-primary-200/30 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent-500/40 hover:shadow-lg hover:shadow-primary-500/10"
              >
                <h3 className="text-lg font-bold text-primary-900">{section.heading}</h3>
                <div className="mt-1 h-0.5 w-10 rounded bg-accent-500/60" />
                <ul className="mt-5 space-y-3">
                  {section.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-primary-700/80">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      {service.faqs && (
        <section className="bg-white py-12 sm:py-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl font-bold text-primary-900 sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <div className="mt-2 h-1 w-16 rounded bg-accent-500" />
            <dl className="mt-8 space-y-8">
              {service.faqs.map(({ q, a }) => (
                <div key={q}>
                  <dt className="text-lg font-bold text-primary-900">{q}</dt>
                  <dd className="mt-2 leading-relaxed text-primary-700/80">{a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      {/* Navigation */}
      <section className="border-t border-primary-200/30 bg-white py-10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {prevSlug ? (
            <Link
              to={`/services/${prevSlug}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary-700 transition-colors duration-200 hover:text-accent-600"
            >
              <ArrowLeft className="h-4 w-4" />
              {serviceData[prevSlug].title}
            </Link>
          ) : (
            <span />
          )}
          {nextSlug ? (
            <Link
              to={`/services/${nextSlug}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary-700 transition-colors duration-200 hover:text-accent-600"
            >
              {serviceData[nextSlug].title}
              <ArrowRight className="h-4 w-4" />
            </Link>
          ) : (
            <span />
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="hero-gradient py-16">
        <div className="mx-auto max-w-4xl px-8 text-center">
          <h2 className="font-serif text-3xl font-bold text-white sm:text-4xl">
            Ready to Get Started?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-primary-100/70">
            Let our experts help you with {service.ctaName ?? service.title.toLowerCase()}. Reach out today for a
            consultation.
          </p>
          <Link
            to="/contact"
            className="mt-10 inline-block bg-accent-500 px-10 py-4 text-sm font-bold uppercase tracking-widest text-primary-900 shadow-lg transition-all duration-300 hover:bg-accent-600 hover:shadow-xl"
          >
            Contact Our Experts
          </Link>
        </div>
      </section>
    </main>
  );
}
