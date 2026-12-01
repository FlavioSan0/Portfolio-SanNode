import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Faq from "@/components/home/Faq";
import HowItWorks from "@/components/home/HowItWorks";
import Products from "@/components/home/Products";
import ProjectEditorial from "@/components/home/ProjectEditorial";
import WorkFronts from "@/components/home/WorkFronts";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export default function Home() {
  return (
    <>
      <Header />
      <main id="conteudo">
        <Hero />
        <WorkFronts />
        <Products />
        <ProjectEditorial />
        <HowItWorks />
        <Faq />
        <About />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
