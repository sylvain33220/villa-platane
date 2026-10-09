export type UnavailablePeriodType = "reservation" | "block";

export interface UnavailablePeriod {
  startDate: string;
  endDate: string;
  type: UnavailablePeriodType;
}

export interface AvailabilityData {
  unavailablePeriods: UnavailablePeriod[];
}

export interface AvailabilityResponse {
  status: "success";
  data: AvailabilityData;
}