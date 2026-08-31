"use client";

import { useState } from "react";
import { useLanguage, pick } from "./LanguageProvider";

function InquiryForm() {
  const { t } = useLanguage();
  const [form, setForm] = useState({
    parentName: "",
    phone: "",
    email: "",
    childClass: "",
    type: "inquiry",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("failed");
      setStatus("success");
      setForm({ parentName: "", phone: "", email: "", childClass: "", type: "inquiry", message: "" });
    } catch (err) {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-navy/10 rounded-2xl p-6 space-y-4">
      <h2 className="font-display text-xl font-semibold text-navy">{t.parents.formTitle}</h2>

      <div className="grid sm:grid-cols-2 gap-4">
        <input
          required
          placeholder={t.parents.name}
          value={form.parentName}
          onChange={(e) => update("parentName", e.target.value)}
          className="border border-navy/20 rounded-lg px-3 py-2 text-sm"
        />
        <input
          placeholder={t.parents.phone}
          value={form.phone}
          onChange={(e) => update("phone", e.target.value)}
          className="border border-navy/20 rounded-lg px-3 py-2 text-sm"
        />
        <input
          placeholder={t.parents.email}
          type="email"
          value={form.email}
          onChange={(e) => update("email", e.target.value)}
          className="border border-navy/20 rounded-lg px-3 py-2 text-sm"
        />
        <input
          placeholder={t.parents.childClass}
          value={form.childClass}
          onChange={(e) => update("childClass", e.target.value)}
          className="border border-navy/20 rounded-lg px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label className="text-sm text-navy/70">{t.parents.type}</label>
        <select
          value={form.type}
          onChange={(e) => update("type", e.target.value)}
          className="mt-1 w-full border border-navy/20 rounded-lg px-3 py-2 text-sm"
        >
          <option value="inquiry">{t.parents.inquiry}</option>
          <option value="recommendation">{t.parents.recommendation}</option>
        </select>
      </div>

      <textarea
        required
        placeholder={t.parents.message}
        value={form.message}
        onChange={(e) => update("message", e.target.value)}
        rows={4}
        className="w-full border border-navy/20 rounded-lg px-3 py-2 text-sm"
      />

      <button
        type="submit"
        disabled={status === "sending"}
        className="bg-leaf hover:bg-leaf-dark text-navy font-semibold px-5 py-2.5 rounded-full transition-colors disabled:opacity-60"
      >
        {status === "sending" ? t.common.loading : t.parents.submit}
      </button>

      {status === "success" && (
        <p className="text-sm text-forest font-medium">{t.parents.success}</p>
      )}
      {status === "error" && (
        <p className="text-sm text-red-600 font-medium">{t.parents.error}</p>
      )}
    </form>
  );
}

export default function ParentsCornerContent({ content, notifications }) {
  const { lang, t } = useLanguage();
  const isFr = lang === "fr";
  const p = pick(content, lang) || {};

  const policies = p.policies?.length
    ? p.policies
    : isFr
    ? [
        "Les frais sont payables par tranches, dates limites indiquées sur le calendrier.",
        "L'uniforme et la tenue de sport sont fournis gratuitement à l'inscription.",
        "Les absences doivent être signalées au secrétariat le jour même.",
      ]
    : [
        "Fees are payable in instalments, with due dates shown on the calendar.",
        "Uniform and sportswear are provided free of charge at registration.",
        "Absences should be reported to the school office on the same day.",
      ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-14">
      <p className="text-gold font-semibold uppercase tracking-wide text-sm">{t.nav.parentsCorner}</p>
      <h1 className="font-display text-3xl sm:text-4xl font-semibold mt-2 text-navy">
        {isFr ? "Espace parents" : "Parents' Corner"}
      </h1>
      <p className="mt-4 text-navy/80 max-w-3xl">
        {p.intro ||
          (isFr
            ? "Retrouvez ici les dates importantes, les politiques de l'école et les informations sur les frais. Vous pouvez aussi nous envoyer un message ci-dessous."
            : "Find important dates, school policies and fee information here — and send us a message below.")}
      </p>

      <div className="mt-10 grid lg:grid-cols-2 gap-10">
        <div className="space-y-10">
          {/* Notifications / important dates */}
          <div>
            <h2 className="font-display text-xl font-semibold text-navy mb-4">
              {isFr ? "Notifications & dates importantes" : "Notifications & important dates"}
            </h2>
            {notifications?.length ? (
              <ul className="space-y-3">
                {notifications.map((n) => (
                  <li
                    key={n._id}
                    className="bg-cream border border-gold/40 rounded-lg p-4 text-sm flex justify-between gap-3"
                  >
                    <div>
                      {n.pinned && (
                        <span className="text-xs font-bold text-gold uppercase mr-2">
                          {t.common.pinned}
                        </span>
                      )}
                      <span className="text-navy/90">
                        {isFr ? n.title_fr || n.title_en : n.title_en}
                      </span>
                      {n.description_en && (
                        <p className="text-navy/60 mt-1">
                          {isFr ? n.description_fr || n.description_en : n.description_en}
                        </p>
                      )}
                    </div>
                    <span className="text-navy/50 whitespace-nowrap">
                      {new Date(n.date).toLocaleDateString(isFr ? "fr-FR" : "en-GB", {
                        day: "numeric",
                        month: "short",
                      })}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-navy/60">{t.common.noContentYet}</p>
            )}
          </div>

          {/* Policies */}
          <div>
            <h2 className="font-display text-xl font-semibold text-navy mb-4">
              {isFr ? "Politiques de l'école" : "School policies"}
            </h2>
            <ul className="space-y-2">
              {policies.map((pol, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-navy/80">
                  <span className="mt-1 w-2 h-2 rounded-full bg-forest shrink-0" />
                  {pol}
                </li>
              ))}
            </ul>
          </div>

          {/* Fee payment info */}
          <div>
            <h2 className="font-display text-xl font-semibold text-navy mb-4">
              {isFr ? "Informations sur les paiements" : "Fee payment information"}
            </h2>
            <p className="text-sm text-navy/80 whitespace-pre-line">
              {p.feePaymentInfo ||
                (isFr
                  ? "Les paiements se font au secrétariat de l'école ou par les moyens communiqués par l'administration. Contactez-nous pour plus de détails."
                  : "Payments are made at the school office or via the channels communicated by the administration. Contact us for details.")}
            </p>
          </div>
        </div>

        <InquiryForm />
      </div>
    </div>
  );
}
