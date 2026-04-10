import Types "../types/doctors";
import List "mo:core/List";

module {
  public func listDoctors(doctors : List.List<Types.Doctor>) : [Types.Doctor] {
    doctors.toArray()
  };

  public func getDoctor(doctors : List.List<Types.Doctor>, id : Types.DoctorId) : ?Types.Doctor {
    doctors.find(func(d) { d.id == id })
  };

  public func addDoctor(doctors : List.List<Types.Doctor>, nextId : Nat, input : Types.DoctorInput) : Types.Doctor {
    let doctor : Types.Doctor = {
      id           = nextId;
      name         = input.name;
      specialty    = input.specialty;
      bio          = input.bio;
      availability = input.availability;
      contactEmail = input.contactEmail;
      contactPhone = input.contactPhone;
    };
    doctors.add(doctor);
    doctor
  };

  public func updateDoctor(doctors : List.List<Types.Doctor>, id : Types.DoctorId, input : Types.DoctorInput) : Bool {
    let idx = doctors.findIndex(func(d) { d.id == id });
    switch (idx) {
      case null { false };
      case (?i) {
        let existing = doctors.at(i);
        doctors.put(i, { existing with
          name         = input.name;
          specialty    = input.specialty;
          bio          = input.bio;
          availability = input.availability;
          contactEmail = input.contactEmail;
          contactPhone = input.contactPhone;
        });
        true
      };
    }
  };

  public func deleteDoctor(doctors : List.List<Types.Doctor>, id : Types.DoctorId) : Bool {
    let before = doctors.size();
    let kept = doctors.filter(func(d) { d.id != id });
    if (kept.size() < before) {
      doctors.clear();
      doctors.append(kept);
      true
    } else {
      false
    }
  };

  public func getAvailableSlots(_doctors : List.List<Types.Doctor>, _doctorId : Types.DoctorId, _date : Text) : [Text] {
    // Return a standard set of time slots — appointments handle conflicts
    ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
     "13:00", "13:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30"]
  };
};
