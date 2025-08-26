import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqItems: FAQItem[] = [
  {
    question: "Care sunt tarifele pentru contabilitate PFA?",
    answer: "Tarifele pentru contabilitate PFA încep de la 150 RON lunar și includ declarațiile lunare D212, registrul de încasări și plăți, declarația anuală și consultanță fiscală de bază. Prețurile pot varia în funcție de complexitatea activității și volumul de tranzacții."
  },
  {
    question: "Oferiți servicii de contabilitate online?",
    answer: "Da, oferim servicii complete de contabilitate online. Puteți transmite documentele prin email sau platforme digitale securizate, iar raportările și declarațiile sunt procesate și transmise electronic. Comunicarea se face prin telefon, email sau video call."
  },
  {
    question: "Cum funcționează contabilitatea pentru șoferii Uber/Bolt?",
    answer: "Pentru șoferii Uber/Bolt, gestionăm evidența curselor, calculul cheltuielilor deductibile (combustibil, întreținere auto, asigurări), precum și declarațiile fiscale. Procesăm rapoartele generate de platforme și optimizăm fiscalitatea pentru a minimiza impozitul."
  },
  {
    question: "Ce documente sunt necesare pentru contabilitatea SRL?",
    answer: "Pentru contabilitatea SRL sunt necesare: facturile de vânzare și cumpărare, extrasele de cont, chitanțele și bonurile fiscale, contractele de muncă și state de plată, documentele pentru imobilizări și orice alte documente justificative pentru operațiunile economice."
  },
  {
    question: "Aveți experiență cu proiecte pe fonduri europene?",
    answer: "Da, avem experiență vastă cu proiecte pe fonduri europene. Oferim servicii specializate pentru contabilitatea de proiect, raportări către AMPOSCCE sau ADR, justificarea cheltuielilor eligibile și consultanță pentru respectarea regulamentelor europene de finanțare."
  }
];

export default function FAQ() {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  return (
    <div className="space-y-6">
      {faqItems.map((item, index) => (
        <div key={index} className="bg-white rounded-xl border border-gray-200">
          <button
            className="w-full px-8 py-6 text-left flex justify-between items-center"
            onClick={() => toggleItem(index)}
          >
            <span className="text-lg font-semibold text-gray-800">
              {item.question}
            </span>
            <ChevronDown 
              className={`w-6 h-6 text-gray-500 transform transition-transform ${
                openItems.includes(index) ? 'rotate-180' : ''
              }`}
            />
          </button>
          {openItems.includes(index) && (
            <div className="px-8 pb-6">
              <p className="text-gray-600">{item.answer}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
