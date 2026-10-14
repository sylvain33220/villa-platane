export interface AvailabilityBlock {
  id: number;
  startDate: string;
  endDate: string;
  label: string | null;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateAvailabilityBlockInput {
  startDate: string;
  endDate: string;
  label?: string | null;
  notes?: string | null;
}

export type UpdateAvailabilityBlockInput =
  Partial<CreateAvailabilityBlockInput>;

export interface AvailabilityBlocksResponse {
  status: "success";
  data: {
    availabilityBlocks: AvailabilityBlock[];
  };
}

export interface AvailabilityBlockResponse {
  status: "success";
  data: {
    availabilityBlock: AvailabilityBlock;
  };
}
