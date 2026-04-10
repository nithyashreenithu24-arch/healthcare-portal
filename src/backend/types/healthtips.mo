import Common "common";

module {
  public type HealthTipId = Common.Id;

  public type HealthTip = {
    id          : HealthTipId;
    title       : Text;
    description : Text;
    category    : Text;
    content     : Text;
  };

  public type HealthTipInput = {
    title       : Text;
    description : Text;
    category    : Text;
    content     : Text;
  };
};
