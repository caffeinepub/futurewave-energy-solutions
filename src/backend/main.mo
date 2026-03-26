import Array "mo:core/Array";
import Principal "mo:core/Principal";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";

actor {
  type Lead = {
    biggestIssue : Text;
    buildingType : Text;
    monthlySpend : Nat;
    currentSetup : Text;
    budgetRange : Text;
    contactInfo : Text;
  };

  let leads = Map.empty<Principal, Lead>();

  public shared ({ caller }) func submitLead(lead : Lead) : async () {
    leads.add(caller, lead);
  };

  public query ({ caller }) func getAllLeads() : async [Lead] {
    switch (leads.isEmpty()) {
      case (true) { Runtime.trap("No leads found") };
      case (false) { leads.values().toArray() };
    };
  };
};
