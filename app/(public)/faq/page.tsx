"use client";

import React from "react";
import { faqs } from "@/utils/faqs";
import FaqCard from "@/components/FaqCard";

export default function FaqPage() {
  return (
    <main className="relative min-h-screen overflow-x-clip bg-[#0B0B10] pt-24 text-[#F3F1EA] selection:bg-[#E10600] selection:text-white">
      <div className="gpt-carbon pointer-events-none absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-full max-w-[800px] -translate-x-1/2 rounded-full bg-[#E10600]/5 blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-mono text-[10px] tracking-[0.2em] text-[#E10600]">
            RADIO DE BOXES
          </span>
          <h1 className="font-display mt-4 text-4xl font-900 tracking-tight sm:text-5xl">
            Preguntas frecuentes
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#93949F] sm:text-base">
            Consultá las respuestas rápidas sobre el funcionamiento del paddock,
            el armado de paquetes a medida, la pasarela de pruebas y la
            telemetría en vivo de la plataforma.
          </p>
        </div>

        <div className="mt-16">
          <div className="mb-10 text-center">
            <h2 className="font-display text-2xl font-900 tracking-tight">
              Manual rápido de pista
            </h2>
            <div className="mx-auto mt-4 h-px w-full bg-[#E10600]" />
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {faqs.map((faq) => (
              <FaqCard key={faq.id} faq={faq} />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
