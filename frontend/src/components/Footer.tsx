export default function Footer() {
  return (
    <footer className="border-t border-blue-100/60 py-6 text-center text-sm text-slate-500">
      © {new Date().getFullYear()} House Price Predictor. All rights reserved.
    </footer>
  );
}
