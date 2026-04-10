import Common "common";
import Doctors "doctors";

module {
  public type AppointmentId = Common.Id;

  public type AppointmentStatus = {
    #pending;
    #confirmed;
    #cancelled;
  };

  public type Appointment = {
    id           : AppointmentId;
    doctorId     : Doctors.DoctorId;
    patientName  : Text;
    patientEmail : Text;
    patientPhone : Text;
    date         : Text; // ISO date string, e.g., "2026-04-15"
    time         : Text; // e.g., "10:00"
    reason       : Text;
    status       : AppointmentStatus;
    createdAt    : Common.Timestamp;
  };

  public type AppointmentInput = {
    doctorId     : Doctors.DoctorId;
    patientName  : Text;
    patientEmail : Text;
    patientPhone : Text;
    date         : Text;
    time         : Text;
    reason       : Text;
  };
};
