export interface CommercialItem {
  label: string;
  amount: number;
}

export interface TimelineItem {
  label: string;
  days: number;
}

export interface SecurityGap {
  label: string;
  severity: 'critical' | 'moderate' | 'low';
}

export interface ProposalData {
  customerName: string;
  designation: string;
  company: string;
  subject: string;
  commercials: CommercialItem[];
  timelines: TimelineItem[];
  securityGaps: SecurityGap[];
  date: string;
  logo?: string;
  scopeOfWork: string[];
  notInScope: string[];
  signOffConditions: string[];
  requirements: string[];
  confidentiality: string;
  paymentTerms: string;
}
