export type FileItem = {
  id: number;
  name: string;
  type: "pdf" | "docx" | "pptx" | "xlsx" | "txt";
  size: number; // 0–100
  useCase: boolean;
  uploadDate: string; // ISO date
  createdBy: string; // email
  description: string;
  lastUpdated: string; // ISO date
};

export const fileTypeLabels: Record<FileItem["type"], string> = {
  pdf: "PDF Document",
  docx: "Word Document",
  pptx: "Powerpoint Slides",
  xlsx: "Excel Worksheet",
  txt: "Text Document",
};
export const files: FileItem[] = [
  {
    id: 1,
    name: "Project Proposal",
    type: "pdf",
    size: 45,
    useCase: true,
    uploadDate: "2025-01-12T10:30:00Z",
    createdBy: "alice@example.com",
    description:
      "Initial proposal for the upcoming project.\nIncludes objectives and timeline details.",
    lastUpdated: "2025-01-20T09:00:00Z",
  },
  {
    id: 2,
    name: "Financial Report Q1",
    type: "xlsx",
    size: 88,
    useCase: false,
    uploadDate: "2025-02-05T14:10:00Z",
    createdBy: "bob@example.com",
    description:
      "Quarter 1 financial summary and analysis.\nContains revenue, expenses, and projections.",
    lastUpdated: "2025-02-10T16:30:00Z",
  },
  {
    id: 3,
    name: "AI Research Notes",
    type: "docx",
    size: 34,
    useCase: true,
    uploadDate: "2025-03-01T09:15:00Z",
    createdBy: "carol@example.com",
    description:
      "Notes from the latest AI research meeting.\nHighlights key findings and next steps.",
    lastUpdated: "2025-03-05T11:45:00Z",
  },
  {
    id: 4,
    name: "Marketing Slides",
    type: "pptx",
    size: 72,
    useCase: false,
    uploadDate: "2025-03-10T16:20:00Z",
    createdBy: "david@example.com",
    description:
      "Slides for the Q2 marketing campaign.\nIncludes strategies and target audience data.",
    lastUpdated: "2025-03-12T13:00:00Z",
  },
  {
    id: 5,
    name: "Team Meeting Notes",
    type: "txt",
    size: 12,
    useCase: true,
    uploadDate: "2025-03-15T11:45:00Z",
    createdBy: "eve@example.com",
    description:
      "Summary of weekly team meeting discussions.\nAction items and deadlines are listed.",
    lastUpdated: "2025-03-16T10:30:00Z",
  },
  {
    id: 6,
    name: "Customer Feedback",
    type: "xlsx",
    size: 58,
    useCase: false,
    uploadDate: "2025-04-02T13:00:00Z",
    createdBy: "frank@example.com",
    description:
      "Collected feedback from customers in Q1.\nIncludes ratings and comments for each product.",
    lastUpdated: "2025-04-05T09:15:00Z",
  },
  {
    id: 7,
    name: "Legal Agreement",
    type: "pdf",
    size: 67,
    useCase: true,
    uploadDate: "2025-04-18T09:40:00Z",
    createdBy: "grace@example.com",
    description:
      "Signed legal agreement for new partnership.\nTerms and conditions are outlined in detail.",
    lastUpdated: "2025-04-20T14:00:00Z",
  },
  {
    id: 8,
    name: "Research Draft",
    type: "docx",
    size: 39,
    useCase: false,
    uploadDate: "2025-04-25T15:30:00Z",
    createdBy: "henry@example.com",
    description:
      "Draft version of ongoing research paper.\nSections on methodology and results included.",
    lastUpdated: "2025-04-28T12:10:00Z",
  },
  {
    id: 9,
    name: "Workshop Slides",
    type: "pptx",
    size: 81,
    useCase: true,
    uploadDate: "2025-05-04T08:55:00Z",
    createdBy: "irene@example.com",
    description:
      "Slides for the technical workshop event.\nCovers agenda and key learning outcomes.",
    lastUpdated: "2025-05-06T17:20:00Z",
  },
  {
    id: 10,
    name: "Tech Specs",
    type: "pdf",
    size: 54,
    useCase: false,
    uploadDate: "2025-05-19T10:20:00Z",
    createdBy: "jack@example.com",
    description:
      "Technical specifications for new product.\nIncludes hardware and software requirements.",
    lastUpdated: "2025-05-21T08:40:00Z",
  },
  {
    id: 11,
    name: "Budget Plan",
    type: "xlsx",
    size: 76,
    useCase: true,
    uploadDate: "2025-06-02T14:15:00Z",
    createdBy: "kate@example.com",
    description:
      "Budget allocation for upcoming fiscal year.\nDetailed breakdown of expenses and savings.",
    lastUpdated: "2025-06-05T10:00:00Z",
  },
  {
    id: 12,
    name: "Research Review",
    type: "docx",
    size: 22,
    useCase: false,
    uploadDate: "2025-06-15T09:10:00Z",
    createdBy: "liam@example.com",
    description:
      "Review of recent research publications.\nSummarizes findings and future directions.",
    lastUpdated: "2025-06-18T13:30:00Z",
  },
  {
    id: 13,
    name: "Product Roadmap",
    type: "pptx",
    size: 90,
    useCase: true,
    uploadDate: "2025-07-01T11:25:00Z",
    createdBy: "mia@example.com",
    description:
      "Roadmap for product development phases.\nMilestones and release dates are specified.",
    lastUpdated: "2025-07-03T15:45:00Z",
  },
  {
    id: 14,
    name: "Company Handbook",
    type: "pdf",
    size: 64,
    useCase: false,
    uploadDate: "2025-07-12T17:45:00Z",
    createdBy: "nick@example.com",
    description:
      "Handbook for company policies and procedures.\nIncludes employee guidelines and benefits.",
    lastUpdated: "2025-07-15T09:20:00Z",
  },
  {
    id: 15,
    name: "Experiment Data",
    type: "xlsx",
    size: 41,
    useCase: true,
    uploadDate: "2025-08-03T12:00:00Z",
    createdBy: "olivia@example.com",
    description:
      "Raw data from recent experiments.\nCharts and analysis are provided for review.",
    lastUpdated: "2025-08-05T11:10:00Z",
  },
  {
    id: 16,
    name: "Meeting Agenda",
    type: "txt",
    size: 8,
    useCase: false,
    uploadDate: "2025-08-10T08:20:00Z",
    createdBy: "paul@example.com",
    description:
      "Agenda for the upcoming team meeting.\nTopics and presenters are listed.",
    lastUpdated: "2025-08-11T09:00:00Z",
  },
  {
    id: 17,
    name: "Design Guidelines",
    type: "pdf",
    size: 50,
    useCase: true,
    uploadDate: "2025-08-19T15:55:00Z",
    createdBy: "quinn@example.com",
    description:
      "Guidelines for UI/UX design standards.\nBest practices and examples are included.",
    lastUpdated: "2025-08-21T14:30:00Z",
  },
  {
    id: 18,
    name: "Conference Slides",
    type: "pptx",
    size: 77,
    useCase: false,
    uploadDate: "2025-09-01T09:30:00Z",
    createdBy: "rose@example.com",
    description:
      "Slides presented at the annual conference.\nContains speaker notes and session details.",
    lastUpdated: "2025-09-03T10:50:00Z",
  },
  {
    id: 19,
    name: "Feature Spec",
    type: "docx",
    size: 29,
    useCase: true,
    uploadDate: "2025-09-10T13:10:00Z",
    createdBy: "sam@example.com",
    description:
      "Specification for new software feature.\nRequirements and user stories are described.",
    lastUpdated: "2025-09-12T12:40:00Z",
  },
  {
    id: 20,
    name: "Risk Assessment",
    type: "pdf",
    size: 63,
    useCase: false,
    uploadDate: "2025-09-15T18:00:00Z",
    createdBy: "tina@example.com",
    description:
      "Assessment of project risks and mitigation.\nProbability and impact analysis included.",
    lastUpdated: "2025-09-17T16:00:00Z",
  },
];

export function getFileById(id: number): FileItem | undefined {
  return files.find((file) => file.id === id);
}
