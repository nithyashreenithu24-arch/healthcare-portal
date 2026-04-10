import Common "common";

module {
  public type DoctorId = Common.Id;

  public type Availability = {
    dayOfWeek : Text; // e.g., "Monday"
    startTime : Text; // e.g., "09:00"
    endTime   : Text; // e.g., "17:00"
  };

  public type Doctor = {
    id          : DoctorId;
    name        : Text;
    specialty   : Text;
    bio         : Text;
    availability : [Availability];
    contactEmail : Text;
    contactPhone : Text;
  };

  public type DoctorInput = {
    name         : Text;
    specialty    : Text;
    bio          : Text;
    availability : [Availability];
    contactEmail : Text;
    contactPhone : Text;
  };
};
