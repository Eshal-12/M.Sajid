export interface TeachingExperience {
  id: string;
  institution: string;
  position: string;
  period: string;
  location?: string;
  responsibilities: string[];
  subjects: string[];
  type: 'University' | 'College' | 'Institute' | 'Academy';
}

export interface LeadershipRole {
  id: string;
  title: string;
  scope: string;
  description: string;
  highlights: string[];
  iconName: string;
}

export interface Award {
  id: string;
  title: string;
  organization: string;
  year: string;
  description: string;
  image: string;
  category: 'Teaching' | 'Leadership' | 'Academic Excellence' | 'Service';
}

export interface ResearchInterest {
  id: string;
  title: string;
  summary: string;
  iconName: string;
  keyTopics: string[];
  description: string;
}

export interface Publication {
  id: string;
  title: string;
  type: 'Research Paper' | 'Article' | 'Conference Presentation' | 'Book Chapter' | 'Journal Contribution';
  journalOrVenue: string;
  year: string;
  abstract: string;
  doiOrUrl?: string;
  citations?: number;
  authors: string[];
}

export interface GalleryImage {
  id: string;
  title: string;
  category: 'Seminars & Conferences' | 'Award Ceremonies' | 'Classroom & Teaching' | 'Campus Life' | 'Portraits';
  imageUrl: string;
  caption: string;
  date?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  organization: string;
  quote: string;
  category: 'Student' | 'Colleague' | 'Academic Leader';
  avatarUrl?: string;
}

export interface AppointmentFormData {
  name: string;
  email: string;
  phone: string;
  affiliation: string;
  purpose: 'Academic Consultation' | 'Research Collaboration' | 'Guest Lecture / Keynote' | 'Student Advisory';
  preferredDate: string;
  preferredTime: string;
  notes: string;
}
