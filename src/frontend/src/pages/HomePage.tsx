import { Badge } from "@/components/HealthBadge";
import { Button } from "@/components/HealthButton";
import {
  Card,
  CardContent,
  CardFooter,
  CardImage,
} from "@/components/HealthCard";
import { LoadingSection } from "@/components/Spinner";
import {
  useGetClinicInfo,
  useListDoctors,
  useListHealthTips,
} from "@/hooks/useBackend";
import { Link } from "@tanstack/react-router";
import {
  ActivitySquare,
  ArrowRight,
  Brain,
  CalendarCheck,
  ChevronRight,
  Heart,
  Shield,
  Stethoscope,
  Users,
} from "lucide-react";
import { motion } from "motion/react";

// ─── Data ───────────────────────────────────────────────────────────────────

const SERVICES = [
  {
    icon: Heart,
    title: "Cardiology",
    description:
      "Advanced heart care — from preventive screenings to complex cardiac interventions guided by expert specialists.",
    colorClass: "text-primary",
    bgClass: "bg-primary/10",
  },
  {
    icon: Brain,
    title: "Neurology",
    description:
      "Comprehensive brain and nervous system care for conditions ranging from migraines to epilepsy and cognitive health.",
    colorClass: "text-accent",
    bgClass: "bg-accent/10",
  },
  {
    icon: ActivitySquare,
    title: "Preventive Care",
    description:
      "Proactive health screenings and wellness programs designed to catch issues early and keep you thriving longer.",
    colorClass: "text-primary",
    bgClass: "bg-primary/10",
  },
  {
    icon: Users,
    title: "Family Medicine",
    description:
      "Holistic primary care for every stage of life — from pediatric check-ups to senior wellness management.",
    colorClass: "text-accent",
    bgClass: "bg-accent/10",
  },
];

const STATS = [
  { value: "12,000+", label: "Patients Served" },
  { value: "40+", label: "Specialist Doctors" },
  { value: "98%", label: "Patient Satisfaction" },
  { value: "15+", label: "Years of Care" },
];

// ─── Hero ────────────────────────────────────────────────────────────────────

function HeroSection() {
  const { data: clinicInfo } = useGetClinicInfo();

  return (
    <section
      className="relative min-h-[92vh] flex items-center overflow-hidden bg-gradient-to-br from-secondary/50 via-background to-background"
      data-ocid="hero-section"
    >
      {/* Decorative blobs */}
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-primary/8 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-accent/10 blur-3xl" />
      </div>

      <div className="container mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Copy */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex flex-col gap-6"
        >
          <Badge variant="primary" className="w-fit gap-1.5 py-1 px-3 text-sm">
            <Shield className="w-3.5 h-3.5" />
            Trusted Healthcare Since 2008
          </Badge>

          <h1 className="font-display text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.08] text-balance text-foreground">
            {clinicInfo?.tagline ?? "Your Path to Better Health Starts Here"}
          </h1>

          <p className="text-lg text-muted-foreground leading-relaxed max-w-md">
            Personalized, evidence-based care from a compassionate team of
            specialists — designed around you, your family, and your long-term
            wellbeing.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/appointments"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold text-base hover:opacity-90 hover:-translate-y-0.5 active:scale-[0.98] transition-smooth shadow-lg"
              data-ocid="hero-book-cta"
            >
              <CalendarCheck className="w-5 h-5" />
              Book an Appointment
            </Link>
            <Link
              to="/doctors"
              className="inline-flex items-center gap-2 px-6 py-3 border border-border bg-transparent text-foreground rounded-lg font-semibold text-base hover:bg-muted transition-smooth"
              data-ocid="hero-doctors-cta"
            >
              Meet Our Doctors
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Stats row */}
          <div className="flex flex-wrap gap-6 pt-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col min-w-[80px]">
                <span className="font-display text-2xl font-bold text-primary">
                  {stat.value}
                </span>
                <span className="text-xs text-muted-foreground">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Hero image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="relative hidden lg:block"
        >
          <div className="rounded-2xl overflow-hidden shadow-2xl border border-border/30">
            <img
              src="/assets/generated/hero-healthcare-team.dim_1200x600.jpg"
              alt="HealthPortal Clinic healthcare team"
              className="w-full h-[480px] object-cover object-center"
            />
          </div>
          {/* Floating badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.5 }}
            className="absolute -bottom-5 -left-6 bg-card border border-border rounded-xl px-5 py-3.5 shadow-md flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Stethoscope className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Available today</p>
              <p className="text-sm font-semibold text-foreground">
                Expert consultations
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Mission ─────────────────────────────────────────────────────────────────

function MissionSection() {
  const { data: clinicInfo } = useGetClinicInfo();

  return (
    <section
      className="bg-card border-y border-border py-20"
      data-ocid="mission-section"
    >
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <Badge variant="success" className="mb-4">
            Our Mission
          </Badge>
          <h2 className="font-display text-4xl font-bold text-foreground mb-5 leading-snug">
            Healthcare Built Around{" "}
            <em className="not-italic text-primary">You</em>
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed">
            {clinicInfo?.about ??
              "HealthPortal Clinic provides personalized, evidence-based healthcare with a compassionate team of specialists committed to your long-term wellbeing."}
          </p>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Services ────────────────────────────────────────────────────────────────

function ServicesSection() {
  return (
    <section className="bg-background py-20" data-ocid="services-section">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <Badge variant="primary" className="mb-4">
            Our Services
          </Badge>
          <h2 className="font-display text-4xl font-bold text-foreground mb-3">
            Specialized Care for Every Need
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            From preventive wellness to complex specialist care — all under one
            roof.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <Card variant="elevated" className="h-full group">
                <CardContent className="flex flex-col gap-4 h-full">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center ${service.bgClass} transition-smooth group-hover:scale-110`}
                  >
                    <service.icon className={`w-6 h-6 ${service.colorClass}`} />
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="font-display text-lg font-bold text-foreground">
                      {service.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Featured Doctors ─────────────────────────────────────────────────────────

function FeaturedDoctorsSection() {
  const { data: doctors, isLoading } = useListDoctors();
  const featured = doctors?.slice(0, 3) ?? [];

  return (
    <section
      className="bg-muted/30 border-y border-border py-20"
      data-ocid="featured-doctors-section"
    >
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-12"
        >
          <div>
            <Badge variant="success" className="mb-3">
              Our Doctors
            </Badge>
            <h2 className="font-display text-4xl font-bold text-foreground">
              Meet Our Specialists
            </h2>
            <p className="text-muted-foreground mt-2">
              Board-certified doctors dedicated to your health.
            </p>
          </div>
          <Link
            to="/doctors"
            className="inline-flex items-center gap-2 px-4 py-2 border border-border rounded-lg text-sm font-semibold text-foreground hover:bg-muted transition-smooth shrink-0"
            data-ocid="view-all-doctors-btn"
          >
            View All Doctors
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        {isLoading ? (
          <LoadingSection message="Loading doctors..." />
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((doctor, i) => (
              <motion.div
                key={doctor.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Card
                  variant="elevated"
                  className="h-full group"
                  data-ocid={`doctor-card-${doctor.id}`}
                >
                  <CardImage
                    src={doctor.imageUrl}
                    alt={`Photo of ${doctor.name}`}
                    aspectRatio="square"
                    className="max-h-64"
                  />
                  <CardContent className="flex flex-col gap-2">
                    <Badge variant="primary">{doctor.specialization}</Badge>
                    <h3 className="font-display text-xl font-bold text-foreground">
                      {doctor.name}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {doctor.bio}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {doctor.experience} yrs experience · {doctor.education}
                    </p>
                  </CardContent>
                  <CardFooter>
                    <Link
                      to="/appointments"
                      className="inline-flex items-center gap-2 px-3 py-1.5 border border-border rounded-lg text-xs font-semibold text-foreground hover:bg-muted transition-smooth"
                      data-ocid={`book-with-${doctor.id}`}
                    >
                      Book Appointment
                    </Link>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

// ─── Health Tips Preview ──────────────────────────────────────────────────────

function HealthTipsPreview() {
  const { data: tips, isLoading } = useListHealthTips();
  const preview = tips?.slice(0, 3) ?? [];

  return (
    <section className="bg-background py-20" data-ocid="health-tips-section">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-12"
        >
          <div>
            <Badge variant="primary" className="mb-3">
              Health Tips
            </Badge>
            <h2 className="font-display text-4xl font-bold text-foreground">
              Expert Wellness Advice
            </h2>
            <p className="text-muted-foreground mt-2">
              Evidence-based insights from our physicians.
            </p>
          </div>
          <Link
            to="/health-tips"
            className="inline-flex items-center gap-2 px-4 py-2 border border-border rounded-lg text-sm font-semibold text-foreground hover:bg-muted transition-smooth shrink-0"
            data-ocid="view-all-tips-btn"
          >
            All Health Tips
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        {isLoading ? (
          <LoadingSection message="Loading health tips..." />
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {preview.map((tip, i) => (
              <motion.div
                key={tip.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Card
                  variant="elevated"
                  className="h-full group"
                  data-ocid={`tip-card-${tip.id}`}
                >
                  <CardImage
                    src={tip.imageUrl}
                    alt={tip.title}
                    aspectRatio="video"
                  />
                  <CardContent className="flex flex-col gap-3">
                    <div className="flex items-center gap-2">
                      <Badge variant="default">{tip.category}</Badge>
                      <span className="text-xs text-muted-foreground">
                        {tip.readingTime} min read
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-foreground line-clamp-2 leading-snug">
                      {tip.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {tip.summary}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      By {tip.author}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

// ─── Appointment CTA ──────────────────────────────────────────────────────────

function AppointmentCTASection() {
  return (
    <section
      className="bg-primary py-20 relative overflow-hidden"
      data-ocid="appointment-cta-section"
    >
      {/* Decorative rings */}
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full border border-primary-foreground/10" />
        <div className="absolute -bottom-32 -left-10 w-96 h-96 rounded-full border border-primary-foreground/10" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto"
        >
          <div className="w-16 h-16 rounded-full bg-primary-foreground/15 flex items-center justify-center mx-auto mb-6">
            <CalendarCheck className="w-8 h-8 text-primary-foreground" />
          </div>
          <h2 className="font-display text-4xl font-bold text-primary-foreground mb-4">
            Ready to Take Control of Your Health?
          </h2>
          <p className="text-primary-foreground/80 text-lg mb-8 leading-relaxed">
            Book a consultation today with one of our specialists. Same-week
            appointments available.
          </p>
          <Link
            to="/appointments"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-card text-foreground rounded-lg font-semibold hover:opacity-90 hover:-translate-y-0.5 transition-smooth shadow-lg"
            data-ocid="cta-book-appointment-btn"
          >
            <CalendarCheck className="w-5 h-5" />
            Book Your Appointment
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <MissionSection />
      <ServicesSection />
      <FeaturedDoctorsSection />
      <HealthTipsPreview />
      <AppointmentCTASection />
    </main>
  );
}
