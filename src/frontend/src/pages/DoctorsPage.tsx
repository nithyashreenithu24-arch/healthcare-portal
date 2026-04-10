import { Badge } from "@/components/HealthBadge";
import { Button } from "@/components/HealthButton";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/HealthCard";
import { useListDoctors } from "@/hooks/useBackend";
import type { Doctor } from "@/types";
import { useNavigate } from "@tanstack/react-router";
import {
  Award,
  BookOpen,
  Calendar,
  ChevronRight,
  Globe,
  MailOpen,
  Phone,
  Search,
  Stethoscope,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";

const SKELETON_KEYS = [
  "sk-a",
  "sk-b",
  "sk-c",
  "sk-d",
  "sk-e",
  "sk-f",
  "sk-g",
  "sk-h",
];
const ALL = "All Specialties";
const WEEKDAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

// ─── Doctor Avatar ────────────────────────────────────────────────────────

function DoctorAvatar({
  src,
  name,
  size = "md",
}: {
  src: string;
  name: string;
  size?: "sm" | "md" | "lg" | "xl";
}) {
  const [error, setError] = useState(false);
  const initials = name
    .split(" ")
    .filter((p) => !p.startsWith("Dr."))
    .slice(0, 2)
    .map((p) => p[0])
    .join("");

  const sizeClasses: Record<string, string> = {
    sm: "w-10 h-10 text-sm",
    md: "w-16 h-16 text-lg",
    lg: "w-24 h-24 text-2xl",
    xl: "w-32 h-32 text-3xl",
  };

  if (error) {
    return (
      <div
        className={`${sizeClasses[size]} rounded-full bg-primary/10 flex items-center justify-center font-display font-semibold text-primary shrink-0`}
      >
        {initials}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      className={`${sizeClasses[size]} rounded-full object-cover shrink-0 ring-2 ring-border`}
      onError={() => setError(true)}
    />
  );
}

// ─── Specialty Filter Bar ─────────────────────────────────────────────────

function SpecialtyFilter({
  specialties,
  active,
  onChange,
}: {
  specialties: string[];
  active: string;
  onChange: (s: string) => void;
}) {
  return (
    <fieldset
      className="flex flex-wrap gap-2 border-none p-0 m-0"
      aria-label="Filter by specialty"
    >
      {[ALL, ...specialties].map((spec) => (
        <button
          key={spec}
          type="button"
          onClick={() => onChange(spec)}
          data-ocid={`filter-${spec.toLowerCase().replace(/\s+/g, "-")}`}
          className={`px-4 py-1.5 rounded-full text-sm font-medium transition-smooth border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
            active === spec
              ? "bg-primary text-primary-foreground border-primary"
              : "bg-card border-border text-foreground hover:bg-muted"
          }`}
        >
          {spec}
        </button>
      ))}
    </fieldset>
  );
}

// ─── Skeleton Card ────────────────────────────────────────────────────────

function SkeletonCard() {
  return (
    <div className="bg-card border border-border rounded-lg p-5 space-y-4 animate-pulse">
      <div className="flex gap-4">
        <div className="w-16 h-16 rounded-full bg-muted shrink-0" />
        <div className="flex-1 space-y-2 pt-1">
          <div className="h-4 bg-muted rounded w-3/4" />
          <div className="h-5 bg-muted rounded-full w-28" />
          <div className="h-3 bg-muted rounded w-20" />
        </div>
      </div>
      <div className="space-y-2">
        <div className="h-3 bg-muted rounded w-full" />
        <div className="h-3 bg-muted rounded w-5/6" />
        <div className="h-3 bg-muted rounded w-4/6" />
      </div>
      <div className="h-8 bg-muted rounded-lg w-full" />
    </div>
  );
}

// ─── Doctor Card ──────────────────────────────────────────────────────────

function DoctorCard({
  doctor,
  index,
  onViewProfile,
}: {
  doctor: Doctor;
  index: number;
  onViewProfile: (d: Doctor) => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.3, delay: index * 0.06 }}
      layout
    >
      <Card
        variant="elevated"
        className="h-full flex flex-col hover:shadow-lg hover:-translate-y-1 transition-smooth group"
      >
        <CardHeader className="pb-4">
          <div className="flex items-start gap-4">
            <DoctorAvatar src={doctor.imageUrl} name={doctor.name} size="md" />
            <div className="min-w-0 flex-1">
              <h3 className="font-display font-semibold text-foreground text-base leading-tight truncate">
                {doctor.name}
              </h3>
              <Badge variant="primary" className="mt-1">
                <Stethoscope className="w-3 h-3" />
                {doctor.specialization}
              </Badge>
              <p className="text-xs text-muted-foreground mt-1.5 flex items-center gap-1">
                <Award className="w-3 h-3 shrink-0 text-primary" />
                {doctor.experience} yrs experience
              </p>
            </div>
          </div>
        </CardHeader>

        <CardContent className="flex-1 pt-0">
          <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
            {doctor.bio}
          </p>

          <div className="mt-3 pt-3 border-t border-border/60">
            <p className="text-xs font-medium text-foreground mb-1 flex items-center gap-1">
              <BookOpen className="w-3 h-3 text-primary" />
              Education
            </p>
            <p className="text-xs text-muted-foreground truncate">
              {doctor.education}
            </p>
          </div>

          {doctor.languages.length > 0 && (
            <div className="mt-2.5 flex items-center gap-1 flex-wrap">
              <Globe className="w-3 h-3 text-muted-foreground shrink-0" />
              {doctor.languages.map((lang) => (
                <Badge
                  key={lang}
                  variant="outline"
                  className="text-xs py-0 px-1.5"
                >
                  {lang}
                </Badge>
              ))}
            </div>
          )}
        </CardContent>

        <CardFooter className="pt-0 border-t border-border/60">
          <Button
            variant="primary"
            size="sm"
            className="flex-1"
            onClick={() => onViewProfile(doctor)}
            data-ocid={`view-doctor-${doctor.id}`}
          >
            View Profile
            <ChevronRight className="w-4 h-4" />
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}

// ─── Doctor Detail Modal ──────────────────────────────────────────────────

function DoctorModal({
  doctor,
  onClose,
}: {
  doctor: Doctor;
  onClose: () => void;
}) {
  const navigate = useNavigate();

  function handleBookAppointment() {
    onClose();
    navigate({ to: "/appointments" });
  }

  return (
    <dialog
      open
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-transparent w-full h-full max-w-none max-h-none m-0"
      aria-label={`Profile of ${doctor.name}`}
      data-ocid="doctor-modal"
    >
      {/* Backdrop */}
      <motion.div
        className="absolute inset-0 bg-foreground/40 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />

      {/* Panel */}
      <motion.div
        className="relative bg-card rounded-xl border border-border shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
        initial={{ opacity: 0, scale: 0.95, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 8 }}
        transition={{ duration: 0.25 }}
      >
        {/* Close */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full bg-muted hover:bg-muted/80 text-foreground transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring z-10"
          aria-label="Close profile"
          data-ocid="close-doctor-modal"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Hero section */}
        <div className="bg-gradient-to-br from-primary/10 to-accent/10 px-6 pt-6 pb-5 rounded-t-xl">
          <div className="flex items-start gap-5">
            <DoctorAvatar src={doctor.imageUrl} name={doctor.name} size="xl" />
            <div className="min-w-0 flex-1 pt-1">
              <h2 className="font-display font-semibold text-xl text-foreground leading-tight">
                {doctor.name}
              </h2>
              <Badge variant="primary" className="mt-2">
                <Stethoscope className="w-3 h-3" />
                {doctor.specialization}
              </Badge>
              <p className="text-sm text-muted-foreground mt-2 flex items-center gap-1">
                <Award className="w-4 h-4 text-primary shrink-0" />
                {doctor.experience} years of experience
              </p>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="px-6 py-5 space-y-5">
          {/* Bio */}
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-2">
              About
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {doctor.bio}
            </p>
          </div>

          {/* Qualifications grid */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-muted/40 rounded-lg p-3">
              <p className="text-xs font-medium text-muted-foreground flex items-center gap-1 mb-1.5">
                <BookOpen className="w-3 h-3" /> Education
              </p>
              <p className="text-sm font-medium text-foreground leading-snug">
                {doctor.education}
              </p>
            </div>
            <div className="bg-muted/40 rounded-lg p-3">
              <p className="text-xs font-medium text-muted-foreground flex items-center gap-1 mb-1.5">
                <Globe className="w-3 h-3" /> Languages
              </p>
              <div className="flex flex-wrap gap-1">
                {doctor.languages.map((lang) => (
                  <Badge key={lang} variant="outline" className="text-xs">
                    {lang}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          {/* Availability */}
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-primary" />
              Availability
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {WEEKDAYS.map((day) => {
                const available = doctor.availableDays.includes(day);
                return (
                  <span
                    key={day}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                      available
                        ? "bg-accent/15 text-accent"
                        : "bg-muted text-muted-foreground/40 line-through"
                    }`}
                  >
                    {day.slice(0, 3)}
                  </span>
                );
              })}
            </div>
          </div>

          {/* Contact */}
          <div className="border-t border-border pt-4 space-y-2.5">
            <h3 className="text-sm font-semibold text-foreground mb-2">
              Contact
            </h3>
            <a
              href={`tel:${doctor.phone}`}
              className="flex items-center gap-2.5 text-sm text-muted-foreground hover:text-primary transition-colors group"
              data-ocid="doctor-phone-link"
            >
              <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                <Phone className="w-3.5 h-3.5 text-primary" />
              </div>
              {doctor.phone}
            </a>
            <a
              href={`mailto:${doctor.email}`}
              className="flex items-center gap-2.5 text-sm text-muted-foreground hover:text-primary transition-colors group"
              data-ocid="doctor-email-link"
            >
              <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                <MailOpen className="w-3.5 h-3.5 text-primary" />
              </div>
              {doctor.email}
            </a>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="px-6 pb-6">
          <Button
            variant="hero"
            size="lg"
            className="w-full"
            onClick={handleBookAppointment}
            data-ocid="book-appointment-cta"
          >
            <Calendar className="w-5 h-5" />
            Book Appointment
          </Button>
        </div>
      </motion.div>
    </dialog>
  );
}

// ─── Empty State ──────────────────────────────────────────────────────────

function EmptyState({
  query,
  specialty,
  onClear,
}: {
  query: string;
  specialty: string;
  onClear: () => void;
}) {
  return (
    <div
      className="flex flex-col items-center justify-center py-24 gap-4 text-center"
      data-ocid="empty-state-doctors"
    >
      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
        <Stethoscope className="w-8 h-8 text-muted-foreground" />
      </div>
      <div>
        <h3 className="font-display font-semibold text-foreground text-lg">
          No doctors found
        </h3>
        <p className="text-sm text-muted-foreground mt-1 max-w-sm">
          {query && specialty !== ALL
            ? `No results for "${query}" in ${specialty}.`
            : query
              ? `No doctors match "${query}".`
              : `No doctors in ${specialty} yet.`}{" "}
          Try adjusting your search or filters.
        </p>
      </div>
      <Button
        variant="outline"
        size="sm"
        onClick={onClear}
        data-ocid="clear-filters-btn"
      >
        Clear Filters
      </Button>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────

export default function DoctorsPage() {
  const { data: doctors = [], isLoading } = useListDoctors();
  const [search, setSearch] = useState("");
  const [activeSpecialty, setActiveSpecialty] = useState(ALL);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);

  const specialties = useMemo(
    () => [...new Set(doctors.map((d) => d.specialization))].sort(),
    [doctors],
  );

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return doctors.filter((d) => {
      const matchesSpecialty =
        activeSpecialty === ALL || d.specialization === activeSpecialty;
      const matchesSearch =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.specialization.toLowerCase().includes(q) ||
        d.bio.toLowerCase().includes(q);
      return matchesSpecialty && matchesSearch;
    });
  }, [doctors, search, activeSpecialty]);

  function handleClearFilters() {
    setSearch("");
    setActiveSpecialty(ALL);
  }

  return (
    <>
      {/* Hero banner */}
      <section className="bg-gradient-to-br from-primary/8 via-secondary/20 to-accent/8 border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-2xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
              <Stethoscope className="w-4 h-4" />
              Meet Our Specialists
            </div>
            <h1 className="font-display font-semibold text-3xl sm:text-4xl text-foreground leading-tight">
              Expert Care From{" "}
              <span className="text-primary">Trusted Physicians</span>
            </h1>
            <p className="text-muted-foreground mt-3 leading-relaxed max-w-lg mx-auto">
              Browse our team of board-certified specialists, review their
              qualifications, and book your appointment — all in one place.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Sticky Filters & Search */}
      <section
        className="bg-card border-b border-border sticky top-16 z-30 shadow-sm"
        data-ocid="doctors-filter-bar"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
          {/* Search */}
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name or specialty…"
              className="w-full pl-9 pr-9 py-2 text-sm rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-smooth"
              aria-label="Search doctors"
              data-ocid="search-doctors-input"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Specialty pills */}
          <SpecialtyFilter
            specialties={specialties}
            active={activeSpecialty}
            onChange={setActiveSpecialty}
          />
        </div>
      </section>

      {/* Results grid */}
      <section className="bg-background min-h-[60vh]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
          {/* Result count */}
          {!isLoading && filtered.length > 0 && (
            <p className="text-sm text-muted-foreground mb-6">
              Showing{" "}
              <span className="font-semibold text-foreground">
                {filtered.length}
              </span>{" "}
              {filtered.length === 1 ? "doctor" : "doctors"}
              {activeSpecialty !== ALL && (
                <>
                  {" "}
                  in{" "}
                  <span className="text-primary font-medium">
                    {activeSpecialty}
                  </span>
                </>
              )}
              {search && (
                <>
                  {" "}
                  matching{" "}
                  <span className="text-primary font-medium">"{search}"</span>
                </>
              )}
            </p>
          )}

          {/* Loading skeletons */}
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {SKELETON_KEYS.map((k) => (
                <SkeletonCard key={k} />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <EmptyState
              query={search}
              specialty={activeSpecialty}
              onClear={handleClearFilters}
            />
          ) : (
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
              data-ocid="doctors-grid"
            >
              <AnimatePresence mode="popLayout">
                {filtered.map((doctor, i) => (
                  <DoctorCard
                    key={doctor.id}
                    doctor={doctor}
                    index={i}
                    onViewProfile={setSelectedDoctor}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>

      {/* Doctor Detail Modal */}
      <AnimatePresence>
        {selectedDoctor && (
          <DoctorModal
            doctor={selectedDoctor}
            onClose={() => setSelectedDoctor(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
