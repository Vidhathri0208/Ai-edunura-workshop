export interface CurriculumPhase {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  tools: string[];
  duration: string;
}

export interface WorkshopFeature {
  id: string;
  title: string;
  category: string;
  description: string;
  iconName: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface BookingFormData {
  fullName: string;
  email: string;
  phone: string;
  experienceLevel: 'beginner' | 'intermediate' | 'advanced' | 'agency_owner';
  profession: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatarUrl: string;
}

export interface TicketPass {
  passId: string;
  attendeeName: string;
  email: string;
  workshopDate: string;
  sessionTime: string;
  pricePaid: string;
  qrCodeSeed: string;
}
