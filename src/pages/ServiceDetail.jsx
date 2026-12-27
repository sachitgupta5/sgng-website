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
      { heading: 'Foreign Investment into India', items: ['Entry route and sectoral cap review', 'FC-GPR for issue of shares', 'FC-TRS for transfer of shares', 'Pricing and valuation requirements'] },
      { heading: 'Overseas Investment from India', items: ['ODI and OPI classification', 'Form FC and UIN through the AD bank', 'Annual Performance Report (APR)', 'Step-down subsidiary review'] },
      { heading: 'Annual & Periodic Returns', items: ['FLA return', 'APR for overseas entities', 'Compliance calendar for each entity', 'Downstream investment reporting (Form DI)'] },
      { heading: 'Borrowing & Remittances', items: ['External commercial borrowing (ECB) reporting', 'Forms 145 and 146 (earlier 15CA and 15CB)', 'Liberalised Remittance Scheme advisory', 'Repatriation for NRIs'] },
      { heading: 'Delays & Contraventions', items: ['Review of missed or incorrect filings', 'Late submission fee computation', 'Compounding applications', 'Replies to AD bank and RBI queries'] },
      { heading: 'Who We Work With', items: ['Indian companies with foreign investors', 'Foreign companies with Indian subsidiaries', 'Startups raising funds from abroad', 'NRIs and resident individuals'] },
    ],
    formGuide: {
      heading: 'What Each Form Is For',
      intro: 'A plain guide to the forms you are most likely to hear about.',
      forms: [
        { name: 'FC-GPR', full: 'Foreign Currency – Gross Provisional Return', purpose: 'Tells RBI that an Indian company has issued shares to a foreign investor.', due: 'Within 30 days of allotting the shares' },
        { name: 'FC-TRS', full: 'Foreign Currency – Transfer of Shares', purpose: 'Reports the sale or transfer of an Indian company’s shares between a resident and a non-resident.', due: 'Within 60 days of the transfer or the payment, whichever is earlier' },
        { name: 'FLA Return', full: 'Foreign Liabilities and Assets', purpose: 'A yearly statement of the foreign investment an Indian entity has received and the investments it holds abroad.', due: '15 July every year' },
        { name: 'Form FC', full: 'Overseas investment form', purpose: 'Reports an investment from India into a foreign company and obtains its Unique Identification Number (UIN).', due: 'Before or at the time of sending the investment' },
        { name: 'APR', full: 'Annual Performance Report', purpose: 'Tells RBI each year how your overseas company has performed.', due: '31 December every year' },
        { name: 'Form DI', full: 'Downstream Investment', purpose: 'Reports an investment made in another Indian company by an Indian company that is itself foreign owned or controlled.', due: 'Within 30 days of allotment' },
        { name: 'Form ECB 1 & ECB 2', full: 'External Commercial Borrowing', purpose: 'ECB 1 registers a loan from a foreign lender and obtains its loan registration number. ECB 2 reports the money drawn and repaid.', due: 'ECB 1 before drawing the loan; ECB 2 within 7 days of the month-end' },
        { name: 'Form 145 & 146', full: 'Earlier Form 15CA & 15CB', purpose: 'Form 145 is the sender’s tax declaration for a payment abroad. Form 146 is the Chartered Accountant’s certificate supporting it, where required.', due: 'Before the bank sends the payment' },
      ],
    },
    faqs: [
      { q: 'Our company has a foreign shareholder. Which forms apply to us?', a: 'Usually FC-GPR when shares are issued to the investor, FC-TRS if shares are later transferred between a resident and a non-resident, and the FLA return every year.' },
      { q: 'Is the FLA return needed if there was no new investment this year?', a: 'Yes, if foreign investment or overseas investment was still outstanding on 31 March.' },
      { q: 'We own a company abroad. What must we file in India?', a: 'Form FC when you invest and the Annual Performance Report every year. An Indian company or LLP usually files the FLA return as well.' },
      { q: 'What if a filing was missed?', a: 'Many reporting delays can be regularised by filing late with a late submission fee. Other contraventions may need compounding. The right route depends on the facts and the length of the delay.' },
    ],
  },
  'international-business-setup': {
    title: 'International Business Setup',
    ctaName: 'setting up your business abroad',
    metaTitle: 'International Business Setup from India: UAE, UK, USA, Singapore',
    metaDescription:
      'Set up a company in the UAE, UK, USA or Singapore from India, with entity choice, incorporation, ODI and FEMA reporting, tax and annual compliance handled together.',
    tagline: 'Set up abroad with the overseas and Indian compliance planned together.',
    overview:
      'Forming a company overseas is only half the work for an Indian business. The investment must also follow India’s overseas investment rules, and the structure must hold up for tax in both countries. We plan the entity, the funding route and the reporting together before any money leaves India.',
    link: { to: '/international-desk', label: 'Compare company formation in the UK, USA, Dubai and Singapore' },
    sections: [
      { heading: 'Choosing Country & Structure', items: ['Comparison of suitable jurisdictions', 'Subsidiary, branch or LLC', 'Holding company structure', 'Free zone or mainland in the UAE'] },
      { heading: 'Incorporation', items: ['Name approval and registration', 'Constitutional documents', 'Coordination with local agents', 'Bank account documentation'] },
      { heading: 'Indian ODI & FEMA Steps', items: ['Eligibility and limit review', 'Form FC through the AD bank', 'UIN before remittance', 'Share certificate and APR follow-up'] },
      { heading: 'Cross-Border Tax', items: ['DTAA review', 'Place of effective management risk', 'Transfer pricing between group entities', 'Foreign asset disclosure in Indian returns'] },
      { heading: 'Ongoing Compliance', items: ['Bookkeeping and annual accounts', 'Local tax and VAT or GST returns', 'Annual filings with the local registry', 'Group reporting to the Indian parent'] },
      { heading: 'Foreign Companies Entering India', items: ['Indian subsidiary incorporation', 'Branch, liaison or project office', 'FDI route and reporting', 'Tax and GST registrations'] },
    ],
    faqs: [
      { q: 'Can an Indian company open a subsidiary abroad?', a: 'Yes, under the Foreign Exchange Management (Overseas Investment) Rules, 2022, subject to limits, permitted activities and reporting through an authorised dealer bank.' },
      { q: 'Can a resident individual own a foreign company?', a: 'Yes, within the Liberalised Remittance Scheme limit and subject to the overseas investment rules. Extra restrictions apply to financial services and step-down subsidiaries.' },
      { q: 'What should be done before sending money abroad?', a: 'Confirm that the activity and structure are permitted, then complete Form FC with the bank and obtain the UIN before the investment is remitted.' },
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

      {/* Form guide */}
      {service.formGuide && (
        <section className="bg-white pt-12 sm:pt-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl font-bold text-primary-900 sm:text-4xl">
              {service.formGuide.heading}
            </h2>
            <div className="mt-2 h-1 w-16 rounded bg-accent-500" />
            <p className="mt-6 text-lg text-primary-700/80">{service.formGuide.intro}</p>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {service.formGuide.forms.map((form) => (
                <div key={form.name} className="rounded-xl border border-primary-200/40 p-6">
                  <h3 className="text-lg font-bold text-primary-900">{form.name}</h3>
                  <p className="text-sm text-primary-700/70">{form.full}</p>
                  <p className="mt-3 leading-relaxed text-primary-700/80">{form.purpose}</p>
                  <p className="mt-3 text-sm font-semibold text-primary-900">When: {form.due}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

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
