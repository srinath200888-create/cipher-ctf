export type Category = {
  id: string;
  title: string;
  description: string;
  icon: string;
  difficulty: string;
};

export type TimelineEvent = {
  id: string;
  title: string;
  date: string;
  description: string;
  status: "done" | "upcoming" | "active";
};

export type Rule = {
  id: string;
  text: string;
};

export type FAQItem = {
  question: string;
  answer: string;
};

export type Coordinator = {
  id: string;
  name: string;
  role: string;
  department: string;
  year?: string;
  phone: string;
  email: string;
};

export type RegistrationFormData = {
  fullName: string;
  email: string;
  phone: string;
  college: string;
  department: string;
  year: string;
  section?: string;
  participationType: "solo" | "team";
  teamName?: string;
  members?: {
    name: string;
    email: string;
    phone: string;
  }[];
  experienceLevel: "beginner" | "intermediate" | "advanced";
  areasOfInterest: string[];
  agreeToTerms: boolean;
};

export type RegistrationResponse = {
  success: boolean;
  registrationId: string;
  message: string;
  eventDate: string;
  venue: string;
};