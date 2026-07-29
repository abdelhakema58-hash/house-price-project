import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PropertyForm from "../components/PropertyForm";
import PredictionResult from "../components/PredictionResult";
import { predictPrice } from "../api/predictionClient";
import type { PredictionRequest, PropertyFormValues } from "../types/prediction";
import houseHero from "../assets/house-hero.jpg";

const INITIAL_VALUES: PropertyFormValues = {
  location: "mumbai",
  areaSqft: "1200",
  floorNum: "5",
  bathroom: "2",
  balcony: "2",
  carParking: "1",
  furnishing: "Semi-Furnished",
  transaction: "Resale",
  ownership: "Freehold",
  facing: "North - East",
};

type PredictionStatus = "idle" | "loading" | "error" | "success";

export default function HomePage() {
  const [values, setValues] = useState<PropertyFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<Partial<Record<keyof PropertyFormValues, string>>>({});
  const [status, setStatus] = useState<PredictionStatus>("idle");
  const [price, setPrice] = useState<number | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  function handleChange(field: keyof PropertyFormValues, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
  }

  function validate(): boolean {
    const nextErrors: Partial<Record<keyof PropertyFormValues, string>> = {};
    if (!values.areaSqft || Number(values.areaSqft) <= 0) {
      nextErrors.areaSqft = "من فضلك ادخل مساحة أكبر من صفر";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!validate()) return;

    setStatus("loading");
    setErrorMessage(null);

    const payload: PredictionRequest = {
      location: values.location,
      area_sqft: Number(values.areaSqft),
      floor_num: Number(values.floorNum),
      bathroom: Number(values.bathroom),
      balcony: Number(values.balcony),
      furnishing: values.furnishing,
      transaction: values.transaction,
      ownership: values.ownership,
      facing: values.facing,
    };

    try {
      const result = await predictPrice(payload);
      setPrice(result.predicted_price);
      setStatus("success");
    } catch (error) {
      setStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "حدث خطأ غير متوقع");
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-blue-50 via-blue-50 to-blue-100">
      <img
        src={houseHero}
        alt=""
        className="hero-image-mask pointer-events-none absolute right-0 top-20 hidden w-[42%] max-w-2xl opacity-90 lg:block"
      />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <PropertyForm
              values={values}
              errors={errors}
              isSubmitting={status === "loading"}
              onChange={handleChange}
              onSubmit={handleSubmit}
            />
            <PredictionResult status={status} price={price} errorMessage={errorMessage} />
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}
