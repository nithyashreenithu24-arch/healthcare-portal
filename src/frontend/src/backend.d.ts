import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ClinicInfo {
    hours: string;
    address: string;
    contactEmail: string;
    clinicName: string;
    contactPhone: string;
}
export type Timestamp = bigint;
export type HealthTipId = bigint;
export interface Availability {
    startTime: string;
    endTime: string;
    dayOfWeek: string;
}
export type DoctorId = bigint;
export interface AppointmentInput {
    doctorId: DoctorId;
    patientEmail: string;
    date: string;
    time: string;
    patientPhone: string;
    patientName: string;
    reason: string;
}
export interface DoctorInput {
    bio: string;
    name: string;
    specialty: string;
    availability: Array<Availability>;
    contactEmail: string;
    contactPhone: string;
}
export interface Doctor {
    id: DoctorId;
    bio: string;
    name: string;
    specialty: string;
    availability: Array<Availability>;
    contactEmail: string;
    contactPhone: string;
}
export type AppointmentId = bigint;
export interface HealthTip {
    id: HealthTipId;
    title: string;
    content: string;
    description: string;
    category: string;
}
export interface HealthTipInput {
    title: string;
    content: string;
    description: string;
    category: string;
}
export interface Appointment {
    id: AppointmentId;
    status: AppointmentStatus;
    doctorId: DoctorId;
    patientEmail: string;
    date: string;
    createdAt: Timestamp;
    time: string;
    patientPhone: string;
    patientName: string;
    reason: string;
}
export enum AppointmentStatus {
    cancelled = "cancelled",
    pending = "pending",
    confirmed = "confirmed"
}
export interface backendInterface {
    addDoctor(input: DoctorInput): Promise<Doctor>;
    addHealthTip(input: HealthTipInput): Promise<HealthTip>;
    bookAppointment(input: AppointmentInput): Promise<Appointment>;
    cancelAppointment(id: AppointmentId): Promise<boolean>;
    deleteDoctor(id: DoctorId): Promise<boolean>;
    deleteHealthTip(id: HealthTipId): Promise<boolean>;
    getAppointment(id: AppointmentId): Promise<Appointment | null>;
    getAvailableSlots(doctorId: DoctorId, date: string): Promise<Array<string>>;
    getClinicInfo(): Promise<ClinicInfo | null>;
    getDoctor(id: DoctorId): Promise<Doctor | null>;
    getHealthTip(id: HealthTipId): Promise<HealthTip | null>;
    listAppointments(): Promise<Array<Appointment>>;
    listAppointmentsByDoctor(doctorId: bigint): Promise<Array<Appointment>>;
    listDoctors(): Promise<Array<Doctor>>;
    listHealthTips(): Promise<Array<HealthTip>>;
    listHealthTipsByCategory(category: string): Promise<Array<HealthTip>>;
    setClinicInfo(input: ClinicInfo): Promise<void>;
    updateDoctor(id: DoctorId, input: DoctorInput): Promise<boolean>;
    updateHealthTip(id: HealthTipId, input: HealthTipInput): Promise<boolean>;
}
