import ManagementTypes "../types/management";
import ManagementLib "../lib/management";
import List "mo:core/List";

mixin (clinicInfoRef : List.List<?ManagementTypes.ClinicInfo>) {

  public query func getClinicInfo() : async ?ManagementTypes.ClinicInfo {
    clinicInfoRef.at(0)
  };

  public func setClinicInfo(input : ManagementTypes.ClinicInfo) : async () {
    clinicInfoRef.put(0, ?ManagementLib.setClinicInfo(clinicInfoRef.at(0), input));
  };

};
