import { useLocation } from "wouter";
import { useEffect } from "react";

interface SEOConfig {
  title: string;
  description: string;
  keywords?: string;
}

const seoConfig: Record<string, SEOConfig> = {
  "/": {
    title: "Smart Cons - Servicii Contabilitate Cluj-Napoca | Contabilitate PFA, SRL, Fonduri Europene",
    description: "Servicii profesionale de contabilitate în Cluj-Napoca. Contabilitate PFA, SRL, fonduri europene, ecommerce, Uber Bolt. Tarife competitive 2025. Solicită o ofertă!",
    keywords: "contabilitate, servicii contabilitate, firma contabilitate, contabilitate Cluj-Napoca, contabilitate PFA, contabilitate primară, contabilitate Uber Bolt, contabilitate fonduri europene, contabilitate ecommerce, contabilitate srl, tarife contabilitate 2025, job contabilitate, contabilitate online"
  },
  "/calculator": {
    title: "Calculator Taxe România 2025 | PFA vs SRL - Smart Cons Cluj-Napoca",
    description: "Calculator online gratuit pentru taxe România. Compară rapid taxele pentru PFA, SRL Micro, SRL pe profit. Calcul venit net, CAS, CASS, impozit 2025-2026.",
    keywords: "calculator taxe România, calculator PFA, calculator SRL, taxe 2025, venit net, CAS CASS, impozit pe venit, calculator fiscal, Smart Cons"
  },
  "/despre": {
    title: "Despre Smart Cons - Firma de Contabilitate Cluj-Napoca | Experiență și Profesionalism",
    description: "Echipa Smart Cons oferă servicii de contabilitate de încredere în Cluj-Napoca. Experiență de peste 10 ani în contabilitate PFA, SRL și fonduri europene.",
    keywords: "firma contabilitate Cluj-Napoca, echipa contabili, Smart Cons, servicii contabilitate profesionale"
  },
  "/servicii": {
    title: "Servicii Contabilitate Cluj-Napoca | PFA, SRL, Fonduri Europene - Smart Cons",
    description: "Servicii complete de contabilitate în Cluj-Napoca: contabilitate PFA, SRL, fonduri europene, ecommerce, Uber Bolt. Tarife competitive 2025.",
    keywords: "servicii contabilitate Cluj-Napoca, contabilitate PFA, contabilitate SRL, fonduri europene, contabilitate ecommerce"
  },
  "/preturi": {
    title: "Tarife Contabilitate 2025 Cluj-Napoca | Prețuri PFA, SRL - Smart Cons",
    description: "Tarife transparente pentru servicii de contabilitate Cluj-Napoca 2025. Prețuri competitive pentru contabilitate PFA, SRL, fonduri europene. Solicită ofertă!",
    keywords: "tarife contabilitate 2025, preturi contabilitate Cluj-Napoca, cost contabilitate PFA SRL"
  },
  "/contact": {
    title: "Contact Smart Cons | Contabilitate Cluj-Napoca | Solicită Ofertă Gratuită",
    description: "Contactează Smart Cons pentru servicii de contabilitate în Cluj-Napoca. Telefon, email, adresă. Solicită o ofertă gratuită pentru contabilitate PFA sau SRL.",
    keywords: "contact contabilitate Cluj-Napoca, telefon contabil, adresa Smart Cons"
  },
  "/blog": {
    title: "Blog Contabilitate | Știri Fiscale și Contabile România - Smart Cons",
    description: "Citește articole utile despre contabilitate, legislație fiscală, modificări ANAF, fonduri europene și sfaturi pentru antreprenori în România.",
    keywords: "blog contabilitate, știri fiscale România, modificări ANAF, sfaturi antreprenori"
  },
  "/faq": {
    title: "Întrebări Frecvente Contabilitate | FAQ Smart Cons Cluj-Napoca",
    description: "Răspunsuri la întrebările frecvente despre serviciile de contabilitate Smart Cons Cluj-Napoca. PFA, SRL, fonduri europene, tarife.",
    keywords: "FAQ contabilitate, întrebări contabilitate PFA SRL, răspunsuri Smart Cons"
  },
  "/testimoniale": {
    title: "Testimoniale Clienți Smart Cons | Recenzii Servicii Contabilitate Cluj-Napoca",
    description: "Citește recenziile și testimonialele clienților Smart Cons despre serviciile de contabilitate din Cluj-Napoca. Experiențe reale cu contabilitate PFA, SRL.",
    keywords: "testimoniale contabilitate Cluj-Napoca, recenzii Smart Cons, clienți multumiți"
  }
};

export default function SEOHead() {
  const [location] = useLocation();

  useEffect(() => {
    const config = seoConfig[location] || seoConfig["/"];
    
    // Update title
    document.title = config.title;
    
    // Update description
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) {
      descMeta.setAttribute("content", config.description);
    }
    
    // Update keywords if provided
    if (config.keywords) {
      const keywordsMeta = document.querySelector('meta[name="keywords"]');
      if (keywordsMeta) {
        keywordsMeta.setAttribute("content", config.keywords);
      }
    }

    // Update Open Graph tags
    const ogTitleMeta = document.querySelector('meta[property="og:title"]');
    if (ogTitleMeta) {
      ogTitleMeta.setAttribute("content", config.title);
    }
    
    const ogDescMeta = document.querySelector('meta[property="og:description"]');
    if (ogDescMeta) {
      ogDescMeta.setAttribute("content", config.description);
    }

  }, [location]);

  return null;
}