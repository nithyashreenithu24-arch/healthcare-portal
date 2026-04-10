import AppointmentTypes "../types/appointments";
import AppointmentLib "../lib/appointments";
import List "mo:core/List";

mixin (appointments : List.List<AppointmentTypes.Appointment>, nextAppointmentIdRef : List.List<Nat>) {

  public query func listAppointments() : async [AppointmentTypes.Appointment] {
    AppointmentLib.listAppointments(appointments)
  };

  public query func getAppointment(id : AppointmentTypes.AppointmentId) : async ?AppointmentTypes.Appointment {
    AppointmentLib.getAppointment(appointments, id)
  };

  public func bookAppointment(input : AppointmentTypes.AppointmentInput) : async AppointmentTypes.Appointment {
    let currentId = nextAppointmentIdRef.at(0);
    let appt = AppointmentLib.bookAppointment(appointments, currentId, input);
    nextAppointmentIdRef.put(0, currentId + 1);
    appt
  };

  public func cancelAppointment(id : AppointmentTypes.AppointmentId) : async Bool {
    AppointmentLib.cancelAppointment(appointments, id)
  };

  public query func listAppointmentsByDoctor(doctorId : Nat) : async [AppointmentTypes.Appointment] {
    AppointmentLib.listAppointmentsByDoctor(appointments, doctorId)
  };

};
