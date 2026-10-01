import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

export default function SuccessState({ name, onReset }) {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="bg-bone rounded-[4px] border border-anthracite/10 p-8 md:p-14 text-center" role="status">
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-bordeaux text-bone"><Check className="h-6 w-6" strokeWidth={2.25} /></span>
      <h3 className="mt-7 text-2xl md:text-3xl">Vielen Dank{name ? `, ${name}` : ""} – Ihre Anfrage ist eingegangen.</h3>
      <p className="mt-4 max-w-md mx-auto text-stone">Wir sichten Ihre Angaben und melden uns persönlich bei Ihnen – in der Regel innerhalb von zwei Werktagen.</p>
      <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
        <Link to="/ausstellung" className="btn-primary">Ausstellung entdecken</Link>
        <button type="button" onClick={onReset} className="text-sm underline underline-offset-4 text-stone hover:text-bordeaux px-4 py-3">Weitere Anfrage stellen</button>
      </div>
    </motion.div>
  );
}