import { createActor } from "@/backend";
import type {
  Appointment,
  AppointmentBooking,
  ClinicInfo,
  Doctor,
  HealthTip,
} from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

// ─── Sample / fallback data ────────────────────────────────────────────────

const SAMPLE_DOCTORS: Doctor[] = [
  {
    id: "1",
    name: "Dr. Amelia Chen",
    specialization: "Cardiologist",
    bio: "Board-certified cardiologist with 15+ years specializing in preventive cardiology and heart disease management.",
    imageUrl: "/assets/generated/doctor-portrait-1.dim_400x400.jpg",
    email: "amelia.chen@healthportal.io",
    phone: "+1 (555) 234-5678",
    experience: 15,
    education: "MD, Johns Hopkins University",
    languages: ["English", "Mandarin"],
    availableDays: ["Monday", "Tuesday", "Thursday"],
  },
  {
    id: "2",
    name: "Dr. Marcus Rivera",
    specialization: "Neurologist",
    bio: "Fellowship-trained neurologist focused on migraine management, epilepsy, and cognitive health.",
    imageUrl: "/assets/generated/doctor-portrait-2.dim_400x400.jpg",
    email: "marcus.rivera@healthportal.io",
    phone: "+1 (555) 345-6789",
    experience: 12,
    education: "MD, Stanford University",
    languages: ["English", "Spanish"],
    availableDays: ["Monday", "Wednesday", "Friday"],
  },
  {
    id: "3",
    name: "Dr. Priya Sharma",
    specialization: "Pediatrician",
    bio: "Compassionate pediatrician dedicated to child health and family wellness through every stage of development.",
    imageUrl: "/assets/generated/doctor-portrait-1.dim_400x400.jpg",
    email: "priya.sharma@healthportal.io",
    phone: "+1 (555) 456-7890",
    experience: 9,
    education: "MD, Harvard Medical School",
    languages: ["English", "Hindi"],
    availableDays: ["Tuesday", "Thursday", "Saturday"],
  },
  {
    id: "4",
    name: "Dr. James Okafor",
    specialization: "General Practitioner",
    bio: "Family physician providing comprehensive primary care for patients of all ages with a holistic approach.",
    imageUrl: "/assets/generated/doctor-portrait-2.dim_400x400.jpg",
    email: "james.okafor@healthportal.io",
    phone: "+1 (555) 567-8901",
    experience: 18,
    education: "MD, University of Lagos / Mayo Clinic Fellowship",
    languages: ["English", "Yoruba"],
    availableDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  },
];

const SAMPLE_HEALTH_TIPS: HealthTip[] = [
  {
    id: "1",
    title: "5 Daily Habits for Heart Health",
    summary:
      "Simple lifestyle changes that significantly reduce cardiovascular disease risk and improve heart function.",
    content:
      "Maintaining a healthy heart is one of the most important investments you can make in your long-term wellbeing. Start with 30 minutes of moderate exercise daily, prioritize a diet rich in leafy greens and omega-3 fatty acids, and reduce sodium intake. Quality sleep — 7 to 9 hours — allows your heart to repair and recharge. Managing stress through mindfulness or breathwork is equally critical, as chronic stress elevates cortisol and blood pressure.",
    category: "Nutrition",
    imageUrl: "/assets/generated/hero-healthcare-team.dim_1200x600.jpg",
    author: "Dr. Amelia Chen",
    publishedAt: "2026-03-15",
    readingTime: 4,
    tags: ["heart health", "cardiology", "diet"],
  },
  {
    id: "2",
    title: "Understanding Mental Wellness",
    summary:
      "A practical guide to recognizing and managing common mental health challenges in everyday life.",
    content:
      "Mental wellness is foundational to overall health. Recognize early signs of anxiety and depression, including changes in sleep, appetite, and concentration. Building a supportive social network and practicing mindfulness meditation can prevent many stress-related conditions. Don't hesitate to seek professional guidance — therapy and counseling are powerful tools available to everyone.",
    category: "Mental Health",
    imageUrl: "/assets/generated/hero-healthcare-team.dim_1200x600.jpg",
    author: "Dr. Marcus Rivera",
    publishedAt: "2026-03-08",
    readingTime: 5,
    tags: ["mental health", "wellness", "stress"],
  },
  {
    id: "3",
    title: "Nutrition Basics for a Stronger Immune System",
    summary:
      "Evidence-based dietary strategies to fortify your immune defenses year-round.",
    content:
      "Your immune system thrives on key nutrients: Vitamin C from citrus and bell peppers, Vitamin D from sunlight and fortified foods, and zinc from seeds and legumes. Fermented foods like yogurt and kefir support gut microbiome diversity, which is directly linked to immune resilience. Hydration and limiting ultra-processed foods round out the foundation of immune-boosting nutrition.",
    category: "Nutrition",
    imageUrl: "/assets/generated/hero-healthcare-team.dim_1200x600.jpg",
    author: "Dr. Priya Sharma",
    publishedAt: "2026-02-20",
    readingTime: 3,
    tags: ["nutrition", "immune system", "diet"],
  },
  {
    id: "4",
    title: "Exercise and Longevity: What Science Says",
    summary:
      "How consistent physical activity adds years to your life and life to your years.",
    content:
      "Longitudinal studies consistently show that individuals who engage in 150 minutes of moderate aerobic exercise weekly live 3-7 years longer than sedentary counterparts. Resistance training preserves muscle mass and bone density as we age, while flexibility and balance work reduce fall risk. The key is consistency over intensity — find movement you enjoy and make it a lifelong practice.",
    category: "Fitness",
    imageUrl: "/assets/generated/hero-healthcare-team.dim_1200x600.jpg",
    author: "Dr. James Okafor",
    publishedAt: "2026-02-10",
    readingTime: 6,
    tags: ["fitness", "longevity", "exercise"],
  },
  {
    id: "5",
    title: "Children's Health: Building Healthy Habits Early",
    summary:
      "Age-appropriate strategies to instill lifelong health behaviors in children.",
    content:
      "Childhood is the ideal window to establish habits that persist into adulthood. Encourage variety in diet with colorful fruits and vegetables, limit screen time to under 2 hours daily, and ensure at least 60 minutes of active play. Regular well-child visits allow doctors to track development and provide vaccinations on schedule. Prioritize sleep — children need 9-12 hours depending on age.",
    category: "Wellness",
    imageUrl: "/assets/generated/hero-healthcare-team.dim_1200x600.jpg",
    author: "Dr. Priya Sharma",
    publishedAt: "2026-01-28",
    readingTime: 4,
    tags: ["pediatrics", "children", "wellness"],
  },
  {
    id: "6",
    title: "Managing Chronic Pain Without Over-Medication",
    summary:
      "Integrative approaches to pain management that reduce reliance on pharmaceuticals.",
    content:
      "Chronic pain affects millions and often leads to over-reliance on opioids. Physical therapy remains one of the most effective long-term treatments, addressing root causes rather than symptoms. Acupuncture, cognitive behavioral therapy, and mindfulness-based stress reduction have strong clinical evidence. Work with a multidisciplinary pain team to build a personalized, medication-minimizing plan.",
    category: "Wellness",
    imageUrl: "/assets/generated/hero-healthcare-team.dim_1200x600.jpg",
    author: "Dr. James Okafor",
    publishedAt: "2026-01-15",
    readingTime: 5,
    tags: ["pain management", "wellness", "therapy"],
  },
];

const SAMPLE_CLINIC_INFO: ClinicInfo = {
  name: "HealthPortal Clinic",
  tagline: "Your Path to Better Health Starts Here",
  address: "123 Wellness Drive, Suite 400, San Francisco, CA 94105",
  phone: "+1 (555) 123-4567",
  email: "contact@healthportal.io",
  website: "https://healthportal.io",
  hours: {
    "Monday–Friday": "8:00 AM – 6:00 PM",
    Saturday: "9:00 AM – 2:00 PM",
    Sunday: "Closed",
  },
  about:
    "HealthPortal Clinic provides personalized, evidence-based healthcare with a compassionate team of specialists committed to your long-term wellbeing.",
  services: [
    "General Practice",
    "Cardiology",
    "Neurology",
    "Pediatrics",
    "Preventive Care",
    "Mental Health",
    "Nutrition Counseling",
  ],
  socialLinks: [
    { platform: "Twitter", url: "https://twitter.com" },
    { platform: "LinkedIn", url: "https://linkedin.com" },
  ],
};

// ─── Hooks ─────────────────────────────────────────────────────────────────

export function useListDoctors() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Doctor[]>({
    queryKey: ["doctors"],
    queryFn: async () => {
      if (!actor) return SAMPLE_DOCTORS;
      try {
        const result = await (
          actor as unknown as { listDoctors: () => Promise<Doctor[]> }
        ).listDoctors();
        return result.length ? result : SAMPLE_DOCTORS;
      } catch {
        return SAMPLE_DOCTORS;
      }
    },
    enabled: !isFetching,
    placeholderData: SAMPLE_DOCTORS,
  });
}

export function useGetDoctor(id: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Doctor | null>({
    queryKey: ["doctor", id],
    queryFn: async () => {
      if (!actor) return SAMPLE_DOCTORS.find((d) => d.id === id) ?? null;
      try {
        return await (
          actor as unknown as {
            getDoctor: (id: string) => Promise<Doctor | null>;
          }
        ).getDoctor(id);
      } catch {
        return SAMPLE_DOCTORS.find((d) => d.id === id) ?? null;
      }
    },
    enabled: !!id && !isFetching,
  });
}

export function useListHealthTips() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<HealthTip[]>({
    queryKey: ["healthTips"],
    queryFn: async () => {
      if (!actor) return SAMPLE_HEALTH_TIPS;
      try {
        const result = await (
          actor as unknown as { listHealthTips: () => Promise<HealthTip[]> }
        ).listHealthTips();
        return result.length ? result : SAMPLE_HEALTH_TIPS;
      } catch {
        return SAMPLE_HEALTH_TIPS;
      }
    },
    enabled: !isFetching,
    placeholderData: SAMPLE_HEALTH_TIPS,
  });
}

export function useGetClinicInfo() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<ClinicInfo>({
    queryKey: ["clinicInfo"],
    queryFn: async () => {
      if (!actor) return SAMPLE_CLINIC_INFO;
      try {
        const result = await (
          actor as unknown as { getClinicInfo: () => Promise<ClinicInfo> }
        ).getClinicInfo();
        return result ?? SAMPLE_CLINIC_INFO;
      } catch {
        return SAMPLE_CLINIC_INFO;
      }
    },
    enabled: !isFetching,
    placeholderData: SAMPLE_CLINIC_INFO,
  });
}

export function useListAppointments() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Appointment[]>({
    queryKey: ["appointments"],
    queryFn: async () => {
      if (!actor) return [];
      try {
        return await (
          actor as unknown as { listAppointments: () => Promise<Appointment[]> }
        ).listAppointments();
      } catch {
        return [];
      }
    },
    enabled: !isFetching,
  });
}

export function useBookAppointment() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<Appointment, Error, AppointmentBooking>({
    mutationFn: async (booking: AppointmentBooking) => {
      if (!actor) throw new Error("Backend not connected");
      return await (
        actor as unknown as {
          bookAppointment: (b: AppointmentBooking) => Promise<Appointment>;
        }
      ).bookAppointment(booking);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["appointments"] });
    },
  });
}

export function useGetAvailableSlots(doctorId: string, date: string) {
  const { actor, isFetching } = useActor(createActor);
  const enabled = !!doctorId && !!date && !isFetching;
  return useQuery<string[]>({
    queryKey: ["availableSlots", doctorId, date],
    queryFn: async () => {
      if (!actor) {
        // Fallback slots for demo
        return [
          "9:00 AM",
          "9:30 AM",
          "10:00 AM",
          "10:30 AM",
          "11:00 AM",
          "2:00 PM",
          "2:30 PM",
          "3:00 PM",
          "4:00 PM",
        ];
      }
      try {
        const id =
          typeof doctorId === "number"
            ? BigInt(doctorId)
            : BigInt(Number.parseInt(doctorId, 10));
        return await actor.getAvailableSlots(id, date);
      } catch {
        return [
          "9:00 AM",
          "9:30 AM",
          "10:00 AM",
          "10:30 AM",
          "11:00 AM",
          "2:00 PM",
          "2:30 PM",
          "3:00 PM",
          "4:00 PM",
        ];
      }
    },
    enabled,
    staleTime: 60_000,
  });
}

export function useCancelAppointment() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<void, Error, string>({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Backend not connected");
      await (
        actor as unknown as { cancelAppointment: (id: string) => Promise<void> }
      ).cancelAppointment(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["appointments"] });
    },
  });
}

export function useHealthTipsByCategory(category: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<HealthTip[]>({
    queryKey: ["healthTips", "category", category],
    queryFn: async () => {
      if (!actor || !category)
        return SAMPLE_HEALTH_TIPS.filter((t) => t.category === category);
      try {
        return await (
          actor as unknown as {
            getHealthTipsByCategory: (c: string) => Promise<HealthTip[]>;
          }
        ).getHealthTipsByCategory(category);
      } catch {
        return SAMPLE_HEALTH_TIPS.filter((t) => t.category === category);
      }
    },
    enabled: !!category && !isFetching,
  });
}
