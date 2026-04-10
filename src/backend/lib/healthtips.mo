import Types "../types/healthtips";
import List "mo:core/List";

module {
  public func listHealthTips(tips : List.List<Types.HealthTip>) : [Types.HealthTip] {
    tips.toArray()
  };

  public func getHealthTip(tips : List.List<Types.HealthTip>, id : Types.HealthTipId) : ?Types.HealthTip {
    tips.find(func(t) { t.id == id })
  };

  public func addHealthTip(tips : List.List<Types.HealthTip>, nextId : Nat, input : Types.HealthTipInput) : Types.HealthTip {
    let tip : Types.HealthTip = {
      id          = nextId;
      title       = input.title;
      description = input.description;
      category    = input.category;
      content     = input.content;
    };
    tips.add(tip);
    tip
  };

  public func updateHealthTip(tips : List.List<Types.HealthTip>, id : Types.HealthTipId, input : Types.HealthTipInput) : Bool {
    let idx = tips.findIndex(func(t) { t.id == id });
    switch (idx) {
      case null { false };
      case (?i) {
        let existing = tips.at(i);
        tips.put(i, { existing with
          title       = input.title;
          description = input.description;
          category    = input.category;
          content     = input.content;
        });
        true
      };
    }
  };

  public func deleteHealthTip(tips : List.List<Types.HealthTip>, id : Types.HealthTipId) : Bool {
    let before = tips.size();
    let kept = tips.filter(func(t) { t.id != id });
    if (kept.size() < before) {
      tips.clear();
      tips.append(kept);
      true
    } else {
      false
    }
  };

  public func listHealthTipsByCategory(tips : List.List<Types.HealthTip>, category : Text) : [Types.HealthTip] {
    tips.filter(func(t) { t.category == category }).toArray()
  };
};
