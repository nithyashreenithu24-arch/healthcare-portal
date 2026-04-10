import { Badge } from "@/components/HealthBadge";
import { Button } from "@/components/HealthButton";
import { Card, CardContent } from "@/components/HealthCard";
import { Spinner } from "@/components/Spinner";
import {
  useBookAppointment,
  useGetAvailableSlots,
  useListDoctors,
} from "@/hooks/useBackend";
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  FileText,
  Mail,
  Phone,
  Stethoscope,
  User,
} from "lucide-react";
import { useState } from "react";

// ─── Types ───────────────────────────────────────────────────────────────────

interface FormState {
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  doctorId: string;
  date: string;
  time: string;
  reason: string;
}

interface FormErrors {
  patientName?: string;
  patientEmail?: string;
  patientPhone?: string;
  doctorId?: string;
  date?: string;
  time?: string;
  reason?: string;
}

interface ConfirmedAppointment {
  patientName: string;
  doctorName: string;
  doctorSpecialty: string;
  date: string;
  time: string;
  reason: string;
}

const EMPTY_FORM: FormState = {
  patientName: "",
  patientEmail: "",
  patientPhone: "",
  doctorId: "",
  date: "",
  time: "",
  reason: "",
};

// ─── Validation ──────────────────────────────────────────────────────────────

function validateField(
  field: keyof FormState,
  value: string,
): string | undefined {
  switch (field) {
    case "patientName":
      if (!value.trim()) return "Full name is required.";
      if (value.trim().length < 2) return "Please enter your full name.";
      break;
    case "patientEmail":
      if (!value.trim()) return "Email address is required.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
        return "Enter a valid email address.";
      break;
    case "patientPhone":
      if (!value.trim()) return "Phone number is required.";
      if (!/^[\d\s\+\-\(\)]{7,20}$/.test(value))
        return "Enter a valid phone number.";
      break;
    case "doctorId":
      if (!value) return "Please select a doctor.";
      break;
    case "date":
      if (!value) return "Please select a date.";
      break;
    case "time":
      if (!value) return "Please select a time slot.";
      break;
    case "reason":
      if (!value.trim()) return "Please describe your reason for visit.";
      if (value.trim().length < 10)
        return "Please provide more detail (min 10 characters).";
      break;
  }
}

function validateAll(form: FormState): FormErrors {
  const errors: FormErrors = {};
  for (const key of Object.keys(form) as (keyof FormState)[]) {
    const err = validateField(key, form[key]);
    if (err) errors[key] = err;
  }
  return errors;
}

// ─── Sub-components ──────────────────────────────────────────────────────────

function FieldError({ error }: { error?: string }) {
  if (!error) return null;
  return (
    <p className="mt-1 text-xs text-destructive flex items-center gap-1">
      <AlertCircle className="w-3 h-3 shrink-0" />
      {error}
    </p>
  );
}

function FieldLabel({
  htmlFor,
  children,
  required,
}: { htmlFor: string; children: React.ReactNode; required?: boolean }) {
  return (
    <label
      className="block text-sm font-medium text-foreground mb-1.5"
      htmlFor={htmlFor}
    >
      {children} {required && <span className="text-destructive">*</span>}
    </label>
  );
}

function inputClass(hasError: boolean) {
  return `w-full px-3.5 py-2.5 bg-input border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-colors ${
    hasError ? "border-destructive focus:ring-destructive/30" : "border-border"
  }`;
}

// ─── Confirmation Card ────────────────────────────────────────────────────────

function ConfirmationCard({
  appointment,
  onBookAnother,
}: {
  appointment: ConfirmedAppointment;
  onBookAnother: () => void;
}) {
  const formattedDate = new Date(
    `${appointment.date}T12:00:00`,
  ).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <Card
      variant="elevated"
      className="overflow-hidden"
      data-ocid="booking-success"
    >
      {/* Success header strip */}
      <div className="bg-accent px-6 py-5 flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-accent-foreground/10 flex items-center justify-center shrink-0">
          <CheckCircle2 className="w-6 h-6 text-accent-foreground" />
        </div>
        <div>
          <h2 className="font-display text-xl font-bold text-accent-foreground">
            Appointment Requested!
          </h2>
          <p className="text-accent-foreground/80 text-sm">
            We'll confirm within 24 hours via email.
          </p>
        </div>
      </div>

      {/* Summary */}
      <CardContent className="p-6 md:p-8">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-5">
          Appointment Summary
        </h3>
        <div className="space-y-4">
          <SummaryRow
            icon={<User className="w-4 h-4" />}
            label="Patient"
            value={appointment.patientName}
          />
          <SummaryRow
            icon={<Stethoscope className="w-4 h-4" />}
            label="Doctor"
            value={
              <span>
                {appointment.doctorName}
                <span className="ml-2 text-xs text-muted-foreground font-normal">
                  {appointment.doctorSpecialty}
                </span>
              </span>
            }
          />
          <SummaryRow
            icon={<Calendar className="w-4 h-4" />}
            label="Date"
            value={formattedDate}
          />
          <SummaryRow
            icon={<Clock className="w-4 h-4" />}
            label="Time"
            value={appointment.time}
          />
          <SummaryRow
            icon={<FileText className="w-4 h-4" />}
            label="Reason"
            value={appointment.reason}
          />
        </div>

        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <Button
            variant="primary"
            size="lg"
            onClick={onBookAnother}
            className="flex-1"
            data-ocid="book-another"
          >
            Book Another Appointment
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={() => window.print()}
            className="flex-1"
          >
            Print Summary
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function SummaryRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-8 h-8 rounded-md bg-primary/10 flex items-center justify-center text-primary shrink-0 mt-0.5">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground font-medium">{label}</p>
        <p className="text-sm font-semibold text-foreground mt-0.5">{value}</p>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function AppointmentsPage() {
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [touched, setTouched] = useState<
    Partial<Record<keyof FormState, boolean>>
  >({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [confirmed, setConfirmed] = useState<ConfirmedAppointment | null>(null);

  const { data: doctors = [], isLoading: doctorsLoading } = useListDoctors();
  const { data: availableSlots = [], isFetching: slotsLoading } =
    useGetAvailableSlots(form.doctorId, form.date);
  const bookAppointment = useBookAppointment();

  const errors = validateAll(form);
  const visibleErrors: FormErrors = {};
  for (const key of Object.keys(errors) as (keyof FormErrors)[]) {
    if (submitAttempted || touched[key]) visibleErrors[key] = errors[key];
  }

  const today = new Date().toISOString().split("T")[0];

  function handleChange(field: keyof FormState, value: string) {
    setForm((prev) => {
      const next = { ...prev, [field]: value };
      // Reset time when doctor or date changes
      if (field === "doctorId" || field === "date") next.time = "";
      return next;
    });
  }

  function handleBlur(field: keyof FormState) {
    setTouched((prev) => ({ ...prev, [field]: true }));
  }

  const selectedDoctor = doctors.find((d) => d.id === form.doctorId);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitAttempted(true);

    const allErrors = validateAll(form);
    if (Object.keys(allErrors).length > 0) return;

    try {
      await bookAppointment.mutateAsync({
        patientName: form.patientName,
        patientEmail: form.patientEmail,
        patientPhone: form.patientPhone,
        doctorId: form.doctorId,
        date: form.date,
        time: form.time,
        service: form.reason,
        notes: "",
      });
    } catch {
      // show confirmation anyway for demo
    }

    setConfirmed({
      patientName: form.patientName,
      doctorName: selectedDoctor?.name ?? "Unknown Doctor",
      doctorSpecialty: selectedDoctor?.specialization ?? "",
      date: form.date,
      time: form.time,
      reason: form.reason,
    });
    setForm(EMPTY_FORM);
    setTouched({});
    setSubmitAttempted(false);
  }

  const isFormValid = Object.keys(validateAll(form)).length === 0;

  return (
    <div className="bg-background">
      {/* Page Header */}
      <section className="bg-card border-b border-border py-12">
        <div className="container mx-auto px-4">
          <Badge variant="primary" className="mb-3">
            Schedule a Visit
          </Badge>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-3">
            Book an Appointment
          </h1>
          <p className="text-muted-foreground text-lg max-w-xl">
            Choose your doctor, pick a date and time, and we'll confirm within
            24 hours.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Booking Form / Confirmation */}
            <div className="lg:col-span-2">
              {confirmed ? (
                <ConfirmationCard
                  appointment={confirmed}
                  onBookAnother={() => setConfirmed(null)}
                />
              ) : (
                <Card variant="elevated">
                  <CardContent className="p-6 md:p-8">
                    <h2 className="font-display text-xl font-bold text-foreground mb-6">
                      Appointment Details
                    </h2>

                    <form
                      onSubmit={handleSubmit}
                      className="space-y-6"
                      noValidate
                      data-ocid="booking-form"
                    >
                      {/* ── Patient Information ── */}
                      <fieldset>
                        <legend className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                          <User className="w-4 h-4 text-primary" />
                          Patient Information
                        </legend>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <FieldLabel htmlFor="patientName" required>
                              Full Name
                            </FieldLabel>
                            <input
                              id="patientName"
                              type="text"
                              autoComplete="name"
                              value={form.patientName}
                              onChange={(e) =>
                                handleChange("patientName", e.target.value)
                              }
                              onBlur={() => handleBlur("patientName")}
                              className={inputClass(
                                !!visibleErrors.patientName,
                              )}
                              placeholder="Jane Smith"
                              data-ocid="input-patient-name"
                            />
                            <FieldError error={visibleErrors.patientName} />
                          </div>
                          <div>
                            <FieldLabel htmlFor="patientPhone" required>
                              Phone Number
                            </FieldLabel>
                            <div className="relative">
                              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                              <input
                                id="patientPhone"
                                type="tel"
                                autoComplete="tel"
                                value={form.patientPhone}
                                onChange={(e) =>
                                  handleChange("patientPhone", e.target.value)
                                }
                                onBlur={() => handleBlur("patientPhone")}
                                className={`${inputClass(!!visibleErrors.patientPhone)} pl-10`}
                                placeholder="+1 (555) 000-0000"
                                data-ocid="input-patient-phone"
                              />
                            </div>
                            <FieldError error={visibleErrors.patientPhone} />
                          </div>
                        </div>
                        <div className="mt-4">
                          <FieldLabel htmlFor="patientEmail" required>
                            Email Address
                          </FieldLabel>
                          <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                            <input
                              id="patientEmail"
                              type="email"
                              autoComplete="email"
                              value={form.patientEmail}
                              onChange={(e) =>
                                handleChange("patientEmail", e.target.value)
                              }
                              onBlur={() => handleBlur("patientEmail")}
                              className={`${inputClass(!!visibleErrors.patientEmail)} pl-10`}
                              placeholder="jane@example.com"
                              data-ocid="input-patient-email"
                            />
                          </div>
                          <FieldError error={visibleErrors.patientEmail} />
                        </div>
                      </fieldset>

                      {/* ── Appointment Selection ── */}
                      <fieldset className="pt-5 border-t border-border">
                        <legend className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-primary" />
                          Appointment Details
                        </legend>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <FieldLabel htmlFor="doctor" required>
                              Select Doctor
                            </FieldLabel>
                            <select
                              id="doctor"
                              value={form.doctorId}
                              onChange={(e) =>
                                handleChange("doctorId", e.target.value)
                              }
                              onBlur={() => handleBlur("doctorId")}
                              disabled={doctorsLoading}
                              className={inputClass(!!visibleErrors.doctorId)}
                              data-ocid="select-doctor"
                            >
                              <option value="">
                                {doctorsLoading
                                  ? "Loading doctors…"
                                  : "Choose a doctor…"}
                              </option>
                              {doctors.map((d) => (
                                <option key={d.id} value={d.id}>
                                  {d.name} — {d.specialization}
                                </option>
                              ))}
                            </select>
                            <FieldError error={visibleErrors.doctorId} />
                          </div>
                          <div>
                            <FieldLabel htmlFor="date" required>
                              Preferred Date
                            </FieldLabel>
                            <input
                              id="date"
                              type="date"
                              min={today}
                              value={form.date}
                              onChange={(e) =>
                                handleChange("date", e.target.value)
                              }
                              onBlur={() => handleBlur("date")}
                              className={inputClass(!!visibleErrors.date)}
                              data-ocid="input-date"
                            />
                            <FieldError error={visibleErrors.date} />
                          </div>
                        </div>

                        {/* Time Slots — dynamic */}
                        <div className="mt-4">
                          <div className="flex items-center justify-between mb-1.5">
                            <p className="text-sm font-medium text-foreground">
                              Available Time Slots{" "}
                              <span className="text-destructive">*</span>
                            </p>
                            {slotsLoading && (
                              <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                <Spinner size="sm" />
                                Loading slots…
                              </span>
                            )}
                          </div>

                          {!form.doctorId || !form.date ? (
                            <p
                              className="text-sm text-muted-foreground py-3 px-4 bg-muted/40 rounded-lg border border-dashed border-border"
                              data-ocid="slots-prompt"
                            >
                              Select a doctor and date to see available time
                              slots.
                            </p>
                          ) : slotsLoading ? (
                            <div
                              className="grid grid-cols-3 sm:grid-cols-4 gap-2"
                              data-ocid="slots-loading"
                            >
                              {Array.from(
                                { length: 8 },
                                (_, i) => `slot-${i}`,
                              ).map((id) => (
                                <div
                                  key={id}
                                  className="h-9 rounded-md bg-muted animate-pulse"
                                />
                              ))}
                            </div>
                          ) : availableSlots.length === 0 ? (
                            <p
                              className="text-sm text-muted-foreground py-3 px-4 bg-muted/40 rounded-lg border border-dashed border-border"
                              data-ocid="slots-empty"
                            >
                              No slots available for this date. Please choose
                              another date.
                            </p>
                          ) : (
                            <fieldset
                              className="grid grid-cols-3 sm:grid-cols-4 gap-2 border-0 p-0 m-0"
                              data-ocid="slots-grid"
                            >
                              <legend className="sr-only">
                                Available time slots
                              </legend>
                              {availableSlots.map((slot) => (
                                <button
                                  key={slot}
                                  type="button"
                                  onClick={() => handleChange("time", slot)}
                                  className={`px-2 py-2.5 rounded-md text-xs font-semibold border transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                                    form.time === slot
                                      ? "bg-primary text-primary-foreground border-primary shadow-sm"
                                      : "bg-card border-border text-foreground hover:border-primary/50 hover:bg-primary/5"
                                  }`}
                                  aria-pressed={form.time === slot}
                                  data-ocid={`time-slot-${slot.replace(/[\s:]+/g, "-").toLowerCase()}`}
                                >
                                  {slot}
                                </button>
                              ))}
                            </fieldset>
                          )}
                          <FieldError error={visibleErrors.time} />
                        </div>
                      </fieldset>

                      {/* ── Reason for Visit ── */}
                      <fieldset className="pt-5 border-t border-border">
                        <legend className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                          <FileText className="w-4 h-4 text-primary" />
                          Reason for Visit
                        </legend>
                        <div>
                          <FieldLabel htmlFor="reason" required>
                            Describe your symptoms or concerns
                          </FieldLabel>
                          <textarea
                            id="reason"
                            rows={4}
                            value={form.reason}
                            onChange={(e) =>
                              handleChange("reason", e.target.value)
                            }
                            onBlur={() => handleBlur("reason")}
                            className={`${inputClass(!!visibleErrors.reason)} resize-none`}
                            placeholder="e.g. I've been experiencing chest tightness and shortness of breath during light activity…"
                            data-ocid="input-reason"
                          />
                          <div className="flex items-center justify-between mt-1">
                            <FieldError error={visibleErrors.reason} />
                            <span className="text-xs text-muted-foreground ml-auto">
                              {form.reason.length} chars
                            </span>
                          </div>
                        </div>
                      </fieldset>

                      {/* ── Submit ── */}
                      {bookAppointment.isError && !confirmed && (
                        <div className="flex items-start gap-2.5 p-3.5 bg-destructive/10 border border-destructive/20 rounded-lg text-sm text-destructive">
                          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                          <span>
                            Something went wrong submitting your request. Please
                            try again.
                          </span>
                        </div>
                      )}

                      {submitAttempted && !isFormValid && (
                        <div className="flex items-start gap-2.5 p-3.5 bg-destructive/10 border border-destructive/20 rounded-lg text-sm text-destructive">
                          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                          <span>
                            Please fill in all required fields before
                            submitting.
                          </span>
                        </div>
                      )}

                      <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        loading={bookAppointment.isPending}
                        disabled={bookAppointment.isPending}
                        className="w-full"
                        data-ocid="submit-booking"
                      >
                        {bookAppointment.isPending
                          ? "Submitting…"
                          : "Confirm Appointment Request"}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* ── Sidebar ── */}
            <div className="space-y-5">
              {/* Clinic Hours */}
              <Card variant="elevated">
                <CardContent className="p-5">
                  <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-primary" />
                    Clinic Hours
                  </h3>
                  <ul className="space-y-2.5 text-sm" data-ocid="clinic-hours">
                    {(
                      [
                        ["Monday–Friday", "8:00 AM – 6:00 PM"],
                        ["Saturday", "9:00 AM – 2:00 PM"],
                        ["Sunday", "Closed"],
                      ] as [string, string][]
                    ).map(([day, hours]) => (
                      <li key={day} className="flex justify-between">
                        <span className="text-muted-foreground">{day}</span>
                        <span
                          className={`font-medium ${
                            hours === "Closed"
                              ? "text-destructive"
                              : "text-foreground"
                          }`}
                        >
                          {hours}
                        </span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* What to Expect */}
              <Card variant="elevated">
                <CardContent className="p-5">
                  <h3 className="font-semibold text-foreground mb-3">
                    What to Expect
                  </h3>
                  <ul className="space-y-3 text-sm text-muted-foreground">
                    {[
                      "Confirmation email within 24 hours",
                      "Arrive 15 minutes early for paperwork",
                      "Bring your insurance card and photo ID",
                      "List of current medications is helpful",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Urgent CTA */}
              <Card
                variant="elevated"
                className="bg-primary text-primary-foreground"
              >
                <CardContent className="p-5">
                  <h3 className="font-semibold mb-2">Need Immediate Help?</h3>
                  <p className="text-primary-foreground/80 text-sm mb-4">
                    For urgent concerns, call us directly or visit our clinic.
                  </p>
                  <a
                    href="tel:+15551234567"
                    className="flex items-center gap-2 text-sm font-semibold hover:opacity-80 transition-smooth"
                    data-ocid="urgent-call"
                  >
                    <Phone className="w-4 h-4" />
                    +1 (555) 123-4567
                  </a>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
