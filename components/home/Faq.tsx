import { ChevronDown } from "lucide-react";

import JsonLd from "@/components/JsonLd";
import { homeFaq } from "@/data/faq";
import { faqJsonLd } from "@/lib/seo";

export default function Faq() {
  return (
    <section id="perguntas" className="container-site py-20 md:py-28">
      <JsonLd data={faqJsonLd(homeFaq)} />
      <h2 className="max-w-2xl text-3xl font-extrabold leading-tight tracking-[-0.04em] text-[#F7FBFF] md:text-5xl">
        Perguntas frequentes
      </h2>

      <div className="mt-12 max-w-3xl divide-y divide-[#243B5A]/70 border-y border-[#243B5A]/70">
        {homeFaq.map((item) => (
          <details key={item.question} className="group py-5">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold text-[#F7FBFF] [&::-webkit-details-marker]:hidden">
              {item.question}
              <ChevronDown
                aria-hidden="true"
                className="h-5 w-5 shrink-0 text-[#3FE3FF] transition group-open:rotate-180"
              />
            </summary>
            <p className="mt-3 max-w-2xl text-base leading-7 text-[#B7C5D9]">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
