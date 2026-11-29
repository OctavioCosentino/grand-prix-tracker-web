import React from "react";
import { FaqItem } from "@/utils/faqs";

export interface FaqCardProps {
  faq: FaqItem;
}

export default function FaqCard({ faq }: FaqCardProps) {
  return (
    <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-md border border-[#1C1D24] bg-[#131318] p-6 shadow-lg transition-colors hover:border-[#E10600]/50 sm:p-7">
      <div className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-[#E10600] transition-transform duration-500 group-hover:scale-x-100" />

      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#E10600]">
            #{faq.number}
          </span>
          <span className="font-mono rounded-sm border border-[#33343D] px-2 py-0.5 text-[10px] tracking-[0.18em] text-[#7C4DFF]">
            {faq.tag}
          </span>
        </div>

        <h3 className="font-display mt-4 text-lg font-900 tracking-tight text-[#F3F1EA]">
          {faq.question}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-[#93949F]">
          {faq.answer}
        </p>
      </div>
    </div>
  );
}
