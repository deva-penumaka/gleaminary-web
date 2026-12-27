export type YearMonth = `${number}-${number}`;

export type Position = {
  company: string;
  title: string;
  location: string;
  start: YearMonth;
  end: YearMonth | null;
  responsibilities: string[];
  tags: string[];
};

export type Degree = {
  title: string;
  institution: string;
  awarded: YearMonth;
  gpa?: string;
};

export type Certification = {
  title: string;
  issuer: string;
  issued: YearMonth;
  validThrough: YearMonth;
};

// Newest first. A null end date denotes a current position.
export const positions: Position[] = [
  {
    company: "Infinity Tube Inc.",
    title: "Operations Coordinator",
    location: "Pickering, Ontario, Canada",
    start: "2026-12",
    end: null,
    responsibilities: [
      "Reconcile shipments with invoices and investigate inventory discrepancies.",
      "Maintain data integrity in Odoo ERP and check inventory accuracy.",
      "Support production reporting, material planning and operational reporting.",
      "Contribute to process improvements.",
    ],
    tags: ["Odoo", "Excel", "ERP", "Inventory Management", "Data Quality"],
  },
  {
    company: "Gleaminary Inc.",
    title: "Founder — Business Operations & Performance Analysis",
    location: "Toronto, Ontario, Canada",
    start: "2024-04",
    end: "2025-05",
    responsibilities: [
      "Managed business operations and analyzed customer and marketing campaign performance.",
      "Used Python and Excel to evaluate conversion rates and return on investment.",
      "Investigated data quality issues to support business decisions.",
    ],
    tags: ["Python", "Excel", "Business Analytics", "Entrepreneurship"],
  },
  {
    company: "Mondelēz International",
    title: "Customer Supply Chain Specialist",
    location: "Toronto, Ontario, Canada",
    start: "2022-02",
    end: "2024-04",
    responsibilities: [
      "Managed sales orders for national accounts in SAP ECC.",
      "Coordinated inventory availability and order fulfilment.",
      "Investigated pricing, inventory and delivery discrepancies.",
      "Supported process improvements across teams.",
    ],
    tags: ["SAP ECC SD", "Excel", "Supply Chain", "Order Management"],
  },
  {
    company: "Mondelēz International",
    title: "Line Leader / Production Supervisor",
    location: "Scarborough, Ontario, Canada",
    start: "2019-06",
    end: "2022-02",
    responsibilities: [
      "Led industrial cookie manufacturing operations and monitored throughput, downtime and waste.",
      "Supported root cause analysis and corrective actions.",
      "Participated in continuous improvement and maintenance activities.",
      "Supported new product trials and launches.",
    ],
    tags: [
      "Manufacturing",
      "Production Analytics",
      "Continuous Improvement",
      "Root Cause Analysis",
    ],
  },
];

export const degrees: Degree[] = [
  {
    title: "Master of Science in Data Analytics Engineering",
    institution: "Northeastern University",
    awarded: "2026-08",
    gpa: "3.917/4.0",
  },
  {
    title: "Bachelor of Applied Science (Honours) in Mechanical Engineering",
    institution: "University of Windsor",
    awarded: "2017-10",
  },
];

export const certifications: Certification[] = [
  {
    title: "Certified in Logistics, Transportation and Distribution (CLTD)",
    issuer: "ASCM / APICS",
    issued: "2022-08",
    validThrough: "2027-08",
  },
];
