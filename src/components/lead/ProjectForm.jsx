import React, { useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Loader2 } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { STEPS, EMPTY_FORM, BEREICH_MAP, ERROR_TEXT, validateContact } from "./formOptions";
import SelectionTiles from "./SelectionTiles";
import DetailsStep from "./DetailsStep";
import ContactStep from "./ContactStep";
import SuccessState from "./SuccessState";

const initial = () => {
  const preset = BEREICH_MAP[new URLSearchParams(window.location.search).get("bereich")?.toLowerCase()];
  return { form: { ...EMPTY_FORM, category: preset || "" }, step: preset ? 1 : 0 };
};

export default function ProjectForm() {
  const { pathname } = useLocation();
  const [{ form, step }, setState] = useState(initial);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const [touched, setTouched] = useState({});
  const honeypot = useRef(null);
  const submitLock = useRef(false);
  const timer = useRef(null);

  const setForm = (fn) => setState((s) => ({ ...s, form: fn(s.form) }));
  const setStep = (n) => setState((s) => ({ ...s, step: n }));
  const update = (patch) => setForm((f) => ({ ...f, ...patch }));
  const current = STEPS[step];
  const isLast = step === STEPS.length - 1;
  const errors = validateContact(form);
  const contactValid = Object.keys(errors).length === 0;
  const canContinue = current.options ? Boolean(form[current.key]) : !uploading;

  const next = () => setState((s) => ({ ...s, step: Math.min(s.step + 1, STEPS.length - 1) }));
  const choose = (opt) => { update({ [current.key]: opt }); clearTimeout(timer.current); timer.current = setTimeout(next, 220); };

  const submit = async (e) => {
    e.preventDefault();
    if (!isLast) return;
    if (!contactValid) { setTouched(Object.fromEntries(Object.keys(errors).map((k) => [k, true]))); return; }
    if (submitLock.current) return;
    if (honeypot.current?.value) { setDone(true); return; } // Spam: nicht speichern
    submitLock.current = true;
    setSaving(true); setError("");
    try {
      await base44.entities.ProjectRequest.create({
        ...form, email: form.email.trim(), phone: form.phone.trim(), status: "neu", source_page: pathname,
      });
      setDone(true);
    } catch {
      setError(ERROR_TEXT);
    } finally {
      setSaving(false); submitLock.current = false;
    }
  };

  const reset = () => { setState({ form: EMPTY_FORM, step: 0 }); setTouched({}); setDone(false); setError(""); };
  if (done) return <SuccessState name={form.first_name} onReset={reset} />;

  return (
    <form onSubmit={submit} noValidate className="relative bg-bone rounded-[4px] border border-anthracite/10 p-6 md:p-10 lg:p-12" aria-labelledby="lead-step-title">
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="lead-website">Website</label>
        <input ref={honeypot} id="lead-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="flex items-center justify-between text-xs uppercase tracking-[0.18em] text-stone">
        <span aria-live="polite">Schritt {step + 1} von {STEPS.length}</span>
        {step > 0 && <button type="button" onClick={() => setStep(step - 1)} className="inline-flex items-center gap-1 hover:text-bordeaux"><ArrowLeft className="h-3.5 w-3.5" />Zurück</button>}
      </div>
      <div className="mt-3 h-1 w-full rounded-full bg-anthracite/10 overflow-hidden" role="progressbar" aria-label="Fortschritt" aria-valuemin={1} aria-valuemax={STEPS.length} aria-valuenow={step + 1}>
        <motion.div className="h-1 bg-bordeaux" initial={false} animate={{ width: `${((step + 1) / STEPS.length) * 100}%` }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} />
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.35 }} className="mt-10 min-h-[280px]">
          <h3 id="lead-step-title" className="text-2xl md:text-3xl mb-8">{current.title}</h3>
          {current.options && <SelectionTiles options={current.options} value={form[current.key]} onSelect={choose} labelledBy="lead-step-title" />}
          {current.key === "details" && <DetailsStep form={form} update={update} onUploading={setUploading} />}
          {current.key === "contact" && <ContactStep form={form} update={update} errors={errors} touched={touched} onBlur={(k) => setTouched((t) => ({ ...t, [k]: true }))} />}
        </motion.div>
      </AnimatePresence>

      {error && <p role="alert" className="mt-6 rounded-[4px] bg-[#B42318]/5 border border-[#B42318]/30 px-4 py-3 text-sm text-[#B42318]">{error}</p>}

      <div className="mt-10 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-4">
        <p className="text-xs text-stone">Unverbindlich. Wir melden uns persönlich – in der Regel innerhalb von zwei Werktagen.</p>
        {isLast ? (
          <button type="submit" disabled={saving} aria-disabled={!contactValid} className={`btn-primary disabled:opacity-40 disabled:cursor-not-allowed ${!contactValid ? "opacity-40" : ""}`}>
            {saving && <Loader2 className="h-4 w-4 animate-spin" />}{saving ? "Wird gesendet …" : "Anfrage senden"}
          </button>
        ) : (
          <button type="button" onClick={next} disabled={!canContinue} className="btn-primary disabled:opacity-40 disabled:cursor-not-allowed">
            Weiter <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </form>
  );
}