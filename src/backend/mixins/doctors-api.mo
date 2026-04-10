import DoctorTypes "../types/doctors";
import DoctorLib "../lib/doctors";
import List "mo:core/List";

mixin (doctors : List.List<DoctorTypes.Doctor>, nextDoctorIdRef : List.List<Nat>) {

  public query func listDoctors() : async [DoctorTypes.Doctor] {
    DoctorLib.listDoctors(doctors)
  };

  public query func getDoctor(id : DoctorTypes.DoctorId) : async ?DoctorTypes.Doctor {
    DoctorLib.getDoctor(doctors, id)
  };

  public func addDoctor(input : DoctorTypes.DoctorInput) : async DoctorTypes.Doctor {
    let currentId = nextDoctorIdRef.at(0);
    let doctor = DoctorLib.addDoctor(doctors, currentId, input);
    nextDoctorIdRef.put(0, currentId + 1);
    doctor
  };

  public func updateDoctor(id : DoctorTypes.DoctorId, input : DoctorTypes.DoctorInput) : async Bool {
    DoctorLib.updateDoctor(doctors, id, input)
  };

  public func deleteDoctor(id : DoctorTypes.DoctorId) : async Bool {
    DoctorLib.deleteDoctor(doctors, id)
  };

  public query func getAvailableSlots(doctorId : DoctorTypes.DoctorId, date : Text) : async [Text] {
    DoctorLib.getAvailableSlots(doctors, doctorId, date)
  };

};
