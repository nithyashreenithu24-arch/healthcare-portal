import HealthTipTypes "../types/healthtips";
import HealthTipLib "../lib/healthtips";
import List "mo:core/List";

mixin (healthTips : List.List<HealthTipTypes.HealthTip>, nextHealthTipIdRef : List.List<Nat>) {

  public query func listHealthTips() : async [HealthTipTypes.HealthTip] {
    HealthTipLib.listHealthTips(healthTips)
  };

  public query func getHealthTip(id : HealthTipTypes.HealthTipId) : async ?HealthTipTypes.HealthTip {
    HealthTipLib.getHealthTip(healthTips, id)
  };

  public func addHealthTip(input : HealthTipTypes.HealthTipInput) : async HealthTipTypes.HealthTip {
    let currentId = nextHealthTipIdRef.at(0);
    let tip = HealthTipLib.addHealthTip(healthTips, currentId, input);
    nextHealthTipIdRef.put(0, currentId + 1);
    tip
  };

  public func updateHealthTip(id : HealthTipTypes.HealthTipId, input : HealthTipTypes.HealthTipInput) : async Bool {
    HealthTipLib.updateHealthTip(healthTips, id, input)
  };

  public func deleteHealthTip(id : HealthTipTypes.HealthTipId) : async Bool {
    HealthTipLib.deleteHealthTip(healthTips, id)
  };

  public query func listHealthTipsByCategory(category : Text) : async [HealthTipTypes.HealthTip] {
    HealthTipLib.listHealthTipsByCategory(healthTips, category)
  };

};
