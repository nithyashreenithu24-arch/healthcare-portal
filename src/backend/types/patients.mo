import Common "common";

module {
  public type PatientId = Common.Id;

  public type Patient = {
    id    : PatientId;
    name  : Text;
    email : Text;
    phone : Text;
  };

  public type PatientInput = {
    name  : Text;
    email : Text;
    phone : Text;
  };
};
