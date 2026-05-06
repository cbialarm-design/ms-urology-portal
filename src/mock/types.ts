export type TeamRole = 'physician' | 'physician_extender' | 'nurse' | 'scheduler';

export interface StaffMember {
  id: string;
  name: string;
  role: TeamRole;
  title: string;
  teamId: string;
}

export interface CareTeam {
  id: string;
  name: string;
  physician: StaffMember;
  physicianExtender: StaffMember;
  nurse: StaffMember;
  scheduler: StaffMember;
}

export interface Patient {
  id: string;
  firstName: string;
  lastName: string;
  honorific: string;
  dateOfBirth: string;
  phone: string;
  email: string;
  address: string;
  primaryTeamId: string;
  insuranceProvider: string;
  memberId: string;
  preferredContact: 'sms' | 'email';
  teamTransferHistory: TeamTransfer[];
}

export interface TeamTransfer {
  fromTeamId: string;
  toTeamId: string;
  date: string;
  reason: string;
}

export interface Message {
  id: string;
  threadId: string;
  senderId: string;
  senderName: string;
  senderRole: TeamRole | 'patient';
  content: string;
  timestamp: string;
  attachments?: Attachment[];
  read: boolean;
}

export interface Attachment {
  id: string;
  name: string;
  type: string;
  size: number;
}

export interface Thread {
  id: string;
  subject: string;
  teamId: string;
  recipientRole: TeamRole;
  recipientName: string;
  messages: Message[];
  lastMessageAt: string;
  unread: boolean;
}

export interface Appointment {
  id: string;
  date: string;
  time: string;
  provider: string;
  type: string;
  location: string;
}

export interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  prescriber: string;
  refillDate: string;
}

export interface Visit {
  id: string;
  date: string;
  provider: string;
  type: string;
  summary: string;
}

export interface SessionActivity {
  id: string;
  action: string;
  timestamp: string;
  ip: string;
}
