import { Tag, Home, Info, Loader2, AlertTriangle } from "lucide-react";

type PredictionStatus = "idle" | "loading" | "error" | "success";

interface PredictionResultProps {
  status: PredictionStatus;
  price: number | null;
  errorMessage: string | null;
}

function formatIndianPrice(price: number) {
  const rounded = Math.round(price);
  const formatted = new Intl.NumberFormat("en-IN").format(rounded);

  if (rounded >= 1e7) {
    return { formatted, label: `₹ ${(rounded / 1e7).toFixed(2)} Crore` };
  }
  return { formatted, label: `₹ ${(rounded / 1e5).toFixed(2)} Lac` };
}

export default function PredictionResult({ status, price, errorMessage }: PredictionResultProps) {
  return (
    <div className="rounded-2xl bg-white p-4 shadow-xl shadow-blue-900/5 sm:p-5">
      <div className="flex items-center gap-3">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
          <Tag className="h-4 w-4" />
        </span>
        <h2 className="text-base font-bold text-slate-900">Prediction Result</h2>
      </div>
      <p className="mt-0.5 text-xs text-slate-500">Estimated price of the property</p>

      <div className="mt-4 rounded-xl border border-slate-100 bg-slate-50 p-5 text-center">
        {status === "idle" && (
          <div className="flex flex-col items-center gap-2 py-3 text-slate-400">
            <Home className="h-8 w-8" />
            <p className="text-xs">Fill in the property details and press Predict Price</p>
          </div>
        )}

        {status === "loading" && (
          <div className="flex flex-col items-center gap-2 py-3 text-blue-600">
            <Loader2 className="h-8 w-8 animate-spin" />
            <p className="text-xs font-medium">Calculating estimated price...</p>
          </div>
        )}

        {status === "error" && (
          <div className="flex flex-col items-center gap-2 py-3 text-red-600">
            <AlertTriangle className="h-8 w-8" />
            <p className="text-xs font-medium">{errorMessage}</p>
          </div>
        )}

        {status === "success" && price !== null && (
          <div className="flex flex-col items-center gap-1.5 rounded-lg bg-green-50 py-4">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-green-600 shadow-sm">
              <Home className="h-5 w-5" />
            </span>
            <p className="mt-1 text-xs font-semibold text-green-700">Estimated Price</p>
            <p className="text-3xl font-extrabold text-green-700">
              ₹ {formatIndianPrice(price).formatted}
            </p>
            <p className="text-xs text-green-600">({formatIndianPrice(price).label})</p>
          </div>
        )}
      </div>

      <div className="mt-4 flex items-start gap-2.5 rounded-lg bg-blue-50 p-3 text-xs text-blue-800">
        <Info className="mt-0.5 h-4 w-4 flex-shrink-0 text-blue-500" />
        <p>This is a machine learning model prediction. The actual price may vary.</p>
      </div>
    </div>
  );
}
