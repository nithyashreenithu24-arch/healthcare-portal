import Types "../types/appointments";
import List "mo:core/List";
import Time "mo:core/Time";

module {
  public func listAppointments(appointments : List.List<Types.Appointment>) : [Types.Appointment] {
    appointments.toArray()
  };

  public func getAppointment(appointments : List.List<Types.Appointment>, id : Types.AppointmentId) : ?Types.Appointment {
    appointments.find(func(a) { a.id == id })
  };

  public func bookAppointment(appointments : List.List<Types.Appointment>, nextId : Nat, input : Types.AppointmentInput) : Types.Appointment {
    let appointment : Types.Appointment = {
      id           = nextId;
      doctorId     = input.doctorId;
      patientName  = input.patientName;
      patientEmail = input.patientEmail;
      patientPhone = input.patientPhone;
      date         = input.date;
      time         = input.time;
      reason       = input.reason;
      status       = #pending;
      createdAt    = Time.now();
    };
    appointments.add(appointment);
    appointment
  };

  public func cancelAppointment(appointments : List.List<Types.Appointment>, id : Types.AppointmentId) : Bool {
    let idx = appointments.findIndex(func(a) { a.id == id });
    switch (idx) {
      case null { false };
      case (?i) {
        let existing = appointments.at(i);
        appointments.put(i, { existing with status = #cancelled });
        true
      };
    }
  };

  public func listAppointmentsByDoctor(appointments : List.List<Types.Appointment>, doctorId : Nat) : [Types.Appointment] {
    appointments.filter(func(a) { a.doctorId == doctorId }).toArray()
  };
};
