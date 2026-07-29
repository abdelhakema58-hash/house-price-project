export type Furnishing = "Unfurnished" | "Semi-Furnished" | "Furnished";
export type Transaction = "Resale" | "New Property" | "Other" | "Rent/Lease";
export type Ownership = "Freehold" | "Co-operative Society" | "Power Of Attorney" | "Leasehold";
export type Facing =
  | "East"
  | "West"
  | "North"
  | "South"
  | "North - East"
  | "North - West"
  | "South - East"
  | "South -West";

export interface PropertyFormValues {
  location: string;
  areaSqft: string;
  floorNum: string;
  bathroom: string;
  balcony: string;
  carParking: string;
  furnishing: Furnishing;
  transaction: Transaction;
  ownership: Ownership;
  facing: Facing;
}

export interface PredictionRequest {
  location: string;
  area_sqft: number;
  floor_num: number;
  bathroom: number;
  balcony: number;
  furnishing: Furnishing;
  transaction: Transaction;
  ownership: Ownership;
  facing: Facing;
}

export interface PredictionResponse {
  predicted_price: number;
}
