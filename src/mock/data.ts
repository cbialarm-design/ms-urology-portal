import type {
  CareTeam,
  Patient,
  Thread,
  Appointment,
  Medication,
  Visit,
  SessionActivity,
} from './types';

// ─── Care Teams (7 teams) ───────────────────────────────────────────────────

export const careTeams: CareTeam[] = [
  {
    id: 'team-1',
    name: 'Team Richardson',
    physician: { id: 'dr-richardson', name: 'Dr. James Richardson', role: 'physician', title: 'MD, FACS', teamId: 'team-1' },
    physicianExtender: { id: 'pe-carter', name: 'Sarah Carter', role: 'physician_extender', title: 'NP', teamId: 'team-1' },
    nurse: { id: 'rn-bell', name: 'Patricia Bell', role: 'nurse', title: 'RN', teamId: 'team-1' },
    scheduler: { id: 'sc-young', name: 'Michelle Young', role: 'scheduler', title: 'Scheduling Coordinator', teamId: 'team-1' },
  },
  {
    id: 'team-2',
    name: 'Team Whitfield',
    physician: { id: 'dr-whitfield', name: 'Dr. Robert Whitfield', role: 'physician', title: 'MD', teamId: 'team-2' },
    physicianExtender: { id: 'pe-johnson', name: 'Linda Johnson', role: 'physician_extender', title: 'PA-C', teamId: 'team-2' },
    nurse: { id: 'rn-davis', name: 'Karen Davis', role: 'nurse', title: 'RN', teamId: 'team-2' },
    scheduler: { id: 'sc-harris', name: 'Donna Harris', role: 'scheduler', title: 'Scheduling Coordinator', teamId: 'team-2' },
  },
  {
    id: 'team-3',
    name: 'Team Okafor',
    physician: { id: 'dr-okafor', name: 'Dr. Chinedu Okafor', role: 'physician', title: 'MD, PhD', teamId: 'team-3' },
    physicianExtender: { id: 'pe-mills', name: 'Angela Mills', role: 'physician_extender', title: 'NP', teamId: 'team-3' },
    nurse: { id: 'rn-brown', name: 'Teresa Brown', role: 'nurse', title: 'RN, BSN', teamId: 'team-3' },
    scheduler: { id: 'sc-patel', name: 'Priya Patel', role: 'scheduler', title: 'Scheduling Coordinator', teamId: 'team-3' },
  },
  {
    id: 'team-4',
    name: 'Team Sandoval',
    physician: { id: 'dr-sandoval', name: 'Dr. Maria Sandoval', role: 'physician', title: 'MD, FACS', teamId: 'team-4' },
    physicianExtender: { id: 'pe-green', name: 'Thomas Green', role: 'physician_extender', title: 'PA-C', teamId: 'team-4' },
    nurse: { id: 'rn-wilson', name: 'Betty Wilson', role: 'nurse', title: 'RN', teamId: 'team-4' },
    scheduler: { id: 'sc-lee', name: 'Jennifer Lee', role: 'scheduler', title: 'Scheduling Coordinator', teamId: 'team-4' },
  },
  {
    id: 'team-5',
    name: 'Team Nguyen',
    physician: { id: 'dr-nguyen', name: 'Dr. Thanh Nguyen', role: 'physician', title: 'MD', teamId: 'team-5' },
    physicianExtender: { id: 'pe-clark', name: 'Rachel Clark', role: 'physician_extender', title: 'NP', teamId: 'team-5' },
    nurse: { id: 'rn-moore', name: 'Cynthia Moore', role: 'nurse', title: 'RN, BSN', teamId: 'team-5' },
    scheduler: { id: 'sc-adams', name: 'Laura Adams', role: 'scheduler', title: 'Scheduling Coordinator', teamId: 'team-5' },
  },
  {
    id: 'team-6',
    name: 'Team Harmon',
    physician: { id: 'dr-harmon', name: 'Dr. William Harmon', role: 'physician', title: 'MD', teamId: 'team-6' },
    physicianExtender: { id: 'pe-ross', name: 'Diane Ross', role: 'physician_extender', title: 'PA-C', teamId: 'team-6' },
    nurse: { id: 'rn-jackson', name: 'Gloria Jackson', role: 'nurse', title: 'RN', teamId: 'team-6' },
    scheduler: { id: 'sc-wright', name: 'Pamela Wright', role: 'scheduler', title: 'Scheduling Coordinator', teamId: 'team-6' },
  },
  {
    id: 'team-7',
    name: 'Team Blackwell',
    physician: { id: 'dr-blackwell', name: 'Dr. Catherine Blackwell', role: 'physician', title: 'MD, FACS', teamId: 'team-7' },
    physicianExtender: { id: 'pe-turner', name: 'Marcus Turner', role: 'physician_extender', title: 'NP', teamId: 'team-7' },
    nurse: { id: 'rn-thomas', name: 'Sandra Thomas', role: 'nurse', title: 'RN, BSN', teamId: 'team-7' },
    scheduler: { id: 'sc-king', name: 'Nancy King', role: 'scheduler', title: 'Scheduling Coordinator', teamId: 'team-7' },
  },
];

// ─── Current Patient ────────────────────────────────────────────────────────

export const currentPatient: Patient = {
  id: 'patient-1',
  firstName: 'Harold',
  lastName: 'Tremaine',
  honorific: 'Mr.',
  dateOfBirth: '1958-03-14',
  phone: '(601) 555-0142',
  email: 'h.tremaine@email.com',
  address: '1847 Oakwood Drive, Jackson, MS 39211',
  primaryTeamId: 'team-1',
  insuranceProvider: 'Blue Cross Blue Shield of Mississippi',
  memberId: 'BCBS-4471829',
  preferredContact: 'sms',
  teamTransferHistory: [
    {
      fromTeamId: 'team-3',
      toTeamId: 'team-1',
      date: '2025-08-15',
      reason: 'Reassigned following Dr. Richardson joining practice',
    },
  ],
};

// ─── Message Threads ────────────────────────────────────────────────────────

export const threads: Thread[] = [
  {
    id: 'thread-1',
    subject: 'Follow-up on recent lab results',
    teamId: 'team-1',
    recipientRole: 'physician',
    recipientName: 'Dr. James Richardson',
    lastMessageAt: '2026-05-06T09:15:00',
    unread: true,
    messages: [
      {
        id: 'msg-1a',
        threadId: 'thread-1',
        senderId: 'patient-1',
        senderName: 'Harold Tremaine',
        senderRole: 'patient',
        content: 'Dr. Richardson, I received a notification that my lab results are available. Would you be able to review them with me at my next appointment, or is there anything I should be aware of beforehand?',
        timestamp: '2026-05-05T14:30:00',
        read: true,
      },
      {
        id: 'msg-1b',
        threadId: 'thread-1',
        senderId: 'dr-richardson',
        senderName: 'Dr. James Richardson',
        senderRole: 'physician',
        content: 'Mr. Tremaine, thank you for reaching out. I have reviewed your recent PSA and metabolic panel. Your results are within the expected range and show a favorable trend compared to your last draw in February. We will review everything in detail at your upcoming appointment on May 20th. In the meantime, please continue your current medication regimen as prescribed. Do not hesitate to reach out if you have any concerns before then.',
        timestamp: '2026-05-06T09:15:00',
        read: false,
      },
    ],
  },
  {
    id: 'thread-2',
    subject: 'Prescription refill request — Tamsulosin',
    teamId: 'team-1',
    recipientRole: 'nurse',
    recipientName: 'Patricia Bell',
    lastMessageAt: '2026-05-04T16:45:00',
    unread: false,
    messages: [
      {
        id: 'msg-2a',
        threadId: 'thread-2',
        senderId: 'patient-1',
        senderName: 'Harold Tremaine',
        senderRole: 'patient',
        content: 'Good afternoon. I am running low on my Tamsulosin prescription and would like to request a refill. My pharmacy is the Kroger on Lakeland Drive. Thank you.',
        timestamp: '2026-05-03T10:20:00',
        read: true,
      },
      {
        id: 'msg-2b',
        threadId: 'thread-2',
        senderId: 'rn-bell',
        senderName: 'Patricia Bell',
        senderRole: 'nurse',
        content: 'Mr. Tremaine, I have submitted the refill request to the Kroger pharmacy on Lakeland Drive. You should be able to pick it up within 24–48 hours. Please let us know if there are any issues with the pharmacy.',
        timestamp: '2026-05-03T14:10:00',
        read: true,
      },
      {
        id: 'msg-2c',
        threadId: 'thread-2',
        senderId: 'patient-1',
        senderName: 'Harold Tremaine',
        senderRole: 'patient',
        content: 'Picked up the prescription this morning. Thank you for the prompt response, Ms. Bell.',
        timestamp: '2026-05-04T16:45:00',
        read: true,
      },
    ],
  },
  {
    id: 'thread-3',
    subject: 'Appointment rescheduling — May visit',
    teamId: 'team-1',
    recipientRole: 'scheduler',
    recipientName: 'Michelle Young',
    lastMessageAt: '2026-05-02T11:30:00',
    unread: false,
    messages: [
      {
        id: 'msg-3a',
        threadId: 'thread-3',
        senderId: 'patient-1',
        senderName: 'Harold Tremaine',
        senderRole: 'patient',
        content: 'Ms. Young, I need to reschedule my May 12th appointment. Would the week of May 19th work? I am available any morning that week.',
        timestamp: '2026-05-01T09:00:00',
        read: true,
      },
      {
        id: 'msg-3b',
        threadId: 'thread-3',
        senderId: 'sc-young',
        senderName: 'Michelle Young',
        senderRole: 'scheduler',
        content: 'Mr. Tremaine, I have rescheduled your appointment to Tuesday, May 20th at 9:30 AM with Dr. Richardson. You will receive a confirmation via your preferred contact method. Please let me know if this time does not work for you.',
        timestamp: '2026-05-01T13:45:00',
        read: true,
      },
      {
        id: 'msg-3c',
        threadId: 'thread-3',
        senderId: 'patient-1',
        senderName: 'Harold Tremaine',
        senderRole: 'patient',
        content: 'That works well. Thank you for accommodating the change.',
        timestamp: '2026-05-02T11:30:00',
        read: true,
      },
    ],
  },
  {
    id: 'thread-4',
    subject: 'Post-procedure care instructions',
    teamId: 'team-1',
    recipientRole: 'physician_extender',
    recipientName: 'Sarah Carter',
    lastMessageAt: '2026-04-22T10:00:00',
    unread: false,
    messages: [
      {
        id: 'msg-4a',
        threadId: 'thread-4',
        senderId: 'pe-carter',
        senderName: 'Sarah Carter',
        senderRole: 'physician_extender',
        content: 'Mr. Tremaine, following your cystoscopy on April 18th, I wanted to check in on your recovery. It is normal to experience mild burning with urination for the first few days. Please ensure you are drinking plenty of fluids. If you experience fever, significant bleeding, or inability to urinate, please contact the clinic immediately or go to the nearest emergency department.',
        timestamp: '2026-04-20T08:30:00',
        read: true,
      },
      {
        id: 'msg-4b',
        threadId: 'thread-4',
        senderId: 'patient-1',
        senderName: 'Harold Tremaine',
        senderRole: 'patient',
        content: 'Thank you, Ms. Carter. I had some mild discomfort for the first two days but it has resolved. I have been drinking water as recommended. No fever or other issues to report.',
        timestamp: '2026-04-22T10:00:00',
        read: true,
      },
    ],
  },
  {
    id: 'thread-5',
    subject: 'Question about medication interaction',
    teamId: 'team-1',
    recipientRole: 'physician',
    recipientName: 'Dr. James Richardson',
    lastMessageAt: '2026-04-15T15:20:00',
    unread: true,
    messages: [
      {
        id: 'msg-5a',
        threadId: 'thread-5',
        senderId: 'patient-1',
        senderName: 'Harold Tremaine',
        senderRole: 'patient',
        content: 'Dr. Richardson, my primary care physician recently started me on lisinopril for blood pressure management. I wanted to confirm that this does not interact with the Tamsulosin or Finasteride I am currently taking for your care.',
        timestamp: '2026-04-14T11:00:00',
        read: true,
      },
      {
        id: 'msg-5b',
        threadId: 'thread-5',
        senderId: 'dr-richardson',
        senderName: 'Dr. James Richardson',
        senderRole: 'physician',
        content: 'Mr. Tremaine, that is an excellent question and I am glad you brought it to my attention. Lisinopril is generally safe to take with both Tamsulosin and Finasteride. However, both lisinopril and Tamsulosin can lower blood pressure, so I would recommend monitoring for any dizziness, particularly when standing up quickly. If you experience lightheadedness, please let us know so we can adjust your regimen. I will also note this in your chart for our records.',
        timestamp: '2026-04-15T15:20:00',
        read: false,
      },
    ],
  },
];

// ─── Upcoming Appointment ───────────────────────────────────────────────────

export const nextAppointment: Appointment = {
  id: 'appt-1',
  date: '2026-05-20',
  time: '9:30 AM',
  provider: 'Dr. James Richardson',
  type: 'Follow-up visit',
  location: 'MS Urology Clinic, Suite 200',
};

// ─── Active Medications ─────────────────────────────────────────────────────

export const medications: Medication[] = [
  {
    id: 'med-1',
    name: 'Tamsulosin',
    dosage: '0.4 mg',
    frequency: 'Once daily',
    prescriber: 'Dr. James Richardson',
    refillDate: '2026-06-03',
  },
  {
    id: 'med-2',
    name: 'Finasteride',
    dosage: '5 mg',
    frequency: 'Once daily',
    prescriber: 'Dr. James Richardson',
    refillDate: '2026-07-15',
  },
];

// ─── Recent Visits ──────────────────────────────────────────────────────────

export const recentVisits: Visit[] = [
  {
    id: 'visit-1',
    date: '2026-04-18',
    provider: 'Dr. James Richardson',
    type: 'Cystoscopy',
    summary: 'Diagnostic cystoscopy — no abnormal findings',
  },
  {
    id: 'visit-2',
    date: '2026-02-10',
    provider: 'Dr. James Richardson',
    type: 'Follow-up visit',
    summary: 'PSA review and medication adjustment',
  },
];

// ─── Session Activity ───────────────────────────────────────────────────────

export const sessionActivity: SessionActivity[] = [
  {
    id: 'sa-1',
    action: 'Signed in',
    timestamp: '2026-05-06T08:45:00',
    ip: '172.16.xx.xx',
  },
  {
    id: 'sa-2',
    action: 'Signed in',
    timestamp: '2026-05-04T16:30:00',
    ip: '172.16.xx.xx',
  },
  {
    id: 'sa-3',
    action: 'Signed in',
    timestamp: '2026-05-01T09:00:00',
    ip: '172.16.xx.xx',
  },
  {
    id: 'sa-4',
    action: 'Signed in',
    timestamp: '2026-04-22T10:15:00',
    ip: '192.168.xx.xx',
  },
];
