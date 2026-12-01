import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, MessageCircle } from "lucide-react";

import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { whatsappLink } from "@/data/contact";
import { getLandingPage, landingPages } from "@/data/landing-pages";
import { landingJsonLd, landingMetadata } from "@/lib/seo";
import { primaryButton } from "@/lib/ui";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return landingPages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getLandingPage(slug);

  if (!page) return { title: "Página não encontrada" };

  return landingMetadata(page);
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const page = getLandingPage(slug);

  if (!page) notFound();

  const related = page.related
    .map((relatedSlug) => getLandingPage(relatedSlug))
    .filter((item) => item !== undefined);

  return (
    <>
      <main id="conteudo" className="relative z-10 overflow-hidden bg-[#0A1020] text-[#F7FBFF]">
        <JsonLd data={landingJsonLd(page)} />

        <section className="border-b border-[#243B5A]/55">
          <div className="container-site pb-16 pt-8 md:pb-24 md:pt-10">
            <Link
              href="/"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#A8B6CC] transition hover:text-[#3FE3FF]"
            >
              <ArrowLeft className="h-4 w-4" />
              San_Node
            </Link>

            <p className="mt-12 text-xs font-bold uppercase tracking-[0.22em] text-[#3FE3FF]">{page.eyebrow}</p>
            <h1 className="mt-5 max-w-4xl text-4xl font-extrabold leading-[1.02] tracking-[-0.05em] text-balance sm:text-5xl md:text-6xl">
              {page.h1}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-[#A8B6CC] text-pretty md:text-lg md:leading-8">
              {page.intro}
            </p>
            <a
              href={whatsappLink(page.whatsappMessage)}
              target="_blank"
              rel="noreferrer"
              className={`${primaryButton} mt-8`}
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              Pedir orçamento no WhatsApp
            </a>
          </div>
        </section>

        <section className="container-site py-16 md:py-24">
          <h2 className="max-w-2xl text-3xl font-extrabold leading-tight tracking-[-0.04em] md:text-4xl">
            O problema que isso resolve
          </h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {page.problems.map((problem) => (
              <div key={problem.title}>
                <h3 className="text-xl font-extrabold text-[#F7FBFF]">{problem.title}</h3>
                <p className="mt-2 text-base leading-7 text-[#B7C5D9]">{problem.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="band-light">
          <div className="container-site py-16 md:py-24">
            <h2 className="max-w-2xl text-3xl font-extrabold leading-tight tracking-[-0.04em] text-[#0A1020] md:text-4xl">
              O que você recebe
            </h2>
            <ul className="mt-10 grid max-w-3xl gap-4">
              {page.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-3 text-base leading-7 text-[#3D4F6B]">
                  <Check aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-[#0A6FD6]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="container-site py-16 md:py-24">
          <h2 className="max-w-2xl text-3xl font-extrabold leading-tight tracking-[-0.04em] md:text-4xl">
            Perguntas frequentes
          </h2>
          <dl className="mt-10 max-w-3xl divide-y divide-[#243B5A]/70 border-y border-[#243B5A]/70">
            {page.faq.map((item) => (
              <div key={item.question} className="py-5">
                <dt className="text-lg font-bold text-[#F7FBFF]">{item.question}</dt>
                <dd className="mt-2 text-base leading-7 text-[#B7C5D9]">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="container-site pb-16 md:pb-24">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#3FE3FF]/25 bg-[linear-gradient(135deg,#0B2A5B,#0F1B3D)] p-8 md:flex-row md:items-center md:p-10">
            <h2 className="max-w-xl text-2xl font-extrabold leading-tight tracking-[-0.03em] text-white text-balance md:text-4xl">
              {page.ctaTitle}
            </h2>
            <a
              href={whatsappLink(page.whatsappMessage)}
              target="_blank"
              rel="noreferrer"
              className={`${primaryButton} w-full shrink-0 md:w-auto`}
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              Falar no WhatsApp
            </a>
          </div>

          {related.length > 0 ? (
            <nav aria-label="Outros serviços" className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/servicos/${item.slug}`}
                  className="inline-flex min-h-11 items-center text-sm font-bold text-[#3FE3FF] transition hover:text-white"
                >
                  {item.serviceName}
                  <ArrowRight className="ml-1.5 h-4 w-4" />
                </Link>
              ))}
            </nav>
          ) : null}
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
