import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Lead {
    contactInfo: string;
    biggestIssue: string;
    monthlySpend: bigint;
    currentSetup: string;
    buildingType: string;
    budgetRange: string;
}
export interface backendInterface {
    getAllLeads(): Promise<Array<Lead>>;
    submitLead(lead: Lead): Promise<void>;
}
