import { Building2, TrendingUp } from "lucide-react";
import type { PropertyFormValues } from "../types/prediction";
import locations from "../assets/locations.json";

const FURNISHING_OPTIONS = ["Unfurnished", "Semi-Furnished", "Furnished"];
const TRANSACTION_OPTIONS = ["Resale", "New Property", "Other", "Rent/Lease"];
const OWNERSHIP_OPTIONS = ["Freehold", "Co-operative Society", "Power Of Attorney", "Leasehold"];
const FACING_OPTIONS = [
  "East",
  "West",
  "North",
  "South",
  "North - East",
  "North - West",
  "South - East",
  "South -West",
];

const inputClasses =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

const labelClasses = "mb-1 block text-xs font-medium text-slate-700";

interface PropertyFormProps {
  values: PropertyFormValues;
  errors: Partial<Record<keyof PropertyFormValues, string>>;
  isSubmitting: boolean;
  onChange: (field: keyof PropertyFormValues, value: string) => void;
  onSubmit: (event: React.FormEvent) => void;
}

export default function PropertyForm({
  values,
  errors,
  isSubmitting,
  onChange,
  onSubmit,
}: PropertyFormProps) {
  return (
    <div className="rounded-2xl bg-white p-4 shadow-xl shadow-blue-900/5 sm:p-5">
      <div className="flex items-center gap-3">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
          <Building2 className="h-4 w-4" />
        </span>
        <h2 className="text-base font-bold text-slate-900">Property Details</h2>
      </div>
      <p className="mt-0.5 text-xs text-slate-500">Enter the property information below</p>
      <hr className="my-3 border-slate-200" />

      <form onSubmit={onSubmit} className="space-y-3">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClasses}>Location</label>
            <select
              className={inputClasses}
              value={values.location}
              onChange={(e) => onChange("location", e.target.value)}
            >
              {locations.map((location: string) => (
                <option key={location} value={location}>
                  {location.charAt(0).toUpperCase() + location.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={labelClasses}>Carpet Area (sqft)</label>
            <input
              type="number"
              min={100}
              className={inputClasses}
              value={values.areaSqft}
              onChange={(e) => onChange("areaSqft", e.target.value)}
            />
            {errors.areaSqft && <p className="mt-1 text-xs text-red-600">{errors.areaSqft}</p>}
          </div>

          <div>
            <label className={labelClasses}>Floor Number</label>
            <input
              type="number"
              className={inputClasses}
              value={values.floorNum}
              onChange={(e) => onChange("floorNum", e.target.value)}
            />
          </div>

          <div>
            <label className={labelClasses}>Bathrooms</label>
            <input
              type="number"
              min={0}
              className={inputClasses}
              value={values.bathroom}
              onChange={(e) => onChange("bathroom", e.target.value)}
            />
          </div>

          <div>
            <label className={labelClasses}>Balconies</label>
            <input
              type="number"
              min={0}
              className={inputClasses}
              value={values.balcony}
              onChange={(e) => onChange("balcony", e.target.value)}
            />
          </div>

          <div>
            <label className={labelClasses}>Car Parking</label>
            <input
              type="number"
              min={0}
              className={inputClasses}
              value={values.carParking}
              onChange={(e) => onChange("carParking", e.target.value)}
            />
          </div>

          <div>
            <label className={labelClasses}>Furnishing Status</label>
            <select
              className={inputClasses}
              value={values.furnishing}
              onChange={(e) => onChange("furnishing", e.target.value)}
            >
              {FURNISHING_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={labelClasses}>Transaction Type</label>
            <select
              className={inputClasses}
              value={values.transaction}
              onChange={(e) => onChange("transaction", e.target.value)}
            >
              {TRANSACTION_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={labelClasses}>Ownership</label>
            <select
              className={inputClasses}
              value={values.ownership}
              onChange={(e) => onChange("ownership", e.target.value)}
            >
              {OWNERSHIP_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={labelClasses}>Facing</label>
            <select
              className={inputClasses}
              value={values.facing}
              onChange={(e) => onChange("facing", e.target.value)}
            >
              {FACING_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <TrendingUp className="h-4 w-4" />
          {isSubmitting ? "Predicting..." : "Predict Price"}
        </button>
      </form>
    </div>
  );
}
