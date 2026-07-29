import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-blue-50 px-4 text-center">
      <h1 className="text-5xl font-extrabold text-blue-700">404</h1>
      <p className="text-slate-600">الصفحة اللي بتدور عليها غير موجودة</p>
      <Link
        to="/"
        className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
      >
        الرجوع للصفحة الرئيسية
      </Link>
    </div>
  );
}
