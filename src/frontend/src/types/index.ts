export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  bio: string;
  imageUrl: string;
  email: string;
  phone: string;
  experience: number;
  education: string;
  languages: string[];
  availableDays: string[];
}

export interface Appointment {
  id: string;
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  doctorId: string;
  doctorName: string;
  date: string;
  time: string;
  service: string;
  notes: string;
  status: "pending" | "confirmed" | "cancelled";
  createdAt: string;
}

export interface AppointmentBooking {
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  doctorId: string;
  date: string;
  time: string;
  service: string;
  notes: string;
}

export interface HealthTip {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: string;
  imageUrl: string;
  author: string;
  publishedAt: string;
  readingTime: number;
  tags: string[];
}

export interface ClinicInfo {
  name: string;
  tagline: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  hours: Record<string, string>;
  about: string;
  services: string[];
  socialLinks: { platform: string; url: string }[];
}
