import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center mb-6">
              <span className="text-2xl font-bold text-white">Smart</span>
              <span className="text-2xl font-bold text-primary">Cons</span>
            </div>
            <p className="text-gray-300 mb-4 leading-relaxed">
              Firmă specializată în servicii de contabilitate din Cluj-Napoca. 
              Oferim contabilitate pentru PFA, SRL, fonduri europene și ecommerce.
            </p>
            <div className="text-sm text-gray-400">
              <p>CUI: RO30089531</p>
              <p>Nr. Reg. Com.: J12/1073/2012</p>
            </div>
          </div>
          
          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Servicii</h4>
            <ul className="space-y-2 text-gray-300">
              <li><Link href="/servicii" className="hover:text-primary transition-colors">Contabilitate PFA</Link></li>
              <li><Link href="/servicii" className="hover:text-primary transition-colors">Contabilitate SRL</Link></li>
              <li><Link href="/servicii" className="hover:text-primary transition-colors">Fonduri Europene</Link></li>
              <li><Link href="/servicii" className="hover:text-primary transition-colors">Contabilitate eCommerce</Link></li>
              <li><Link href="/servicii" className="hover:text-primary transition-colors">Contabilitate Uber/Bolt</Link></li>
              <li><Link href="/servicii" className="hover:text-primary transition-colors">Consultanță Fiscală</Link></li>
            </ul>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Link-uri utile</h4>
            <ul className="space-y-2 text-gray-300">
              <li><Link href="/despre" className="hover:text-primary transition-colors">Despre noi</Link></li>
              <li><Link href="/preturi" className="hover:text-primary transition-colors">Prețuri</Link></li>
              <li><Link href="/blog" className="hover:text-primary transition-colors">Blog</Link></li>
              <li><Link href="/faq" className="hover:text-primary transition-colors">FAQ</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
              <li><Link href="/testimoniale" className="hover:text-primary transition-colors">Testimoniale</Link></li>
            </ul>
          </div>
          
          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-center">
                <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
                </svg>
                <span className="text-sm">Str. Ploiești Nr. 9, Cluj-Napoca, Cluj</span>
              </div>
              <div className="flex items-center">
                <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
                </svg>
                <a href="tel:+40743548080" className="text-sm hover:text-primary transition-colors">
                  +40 743 548 080
                </a>
              </div>
              <div className="flex items-center">
                <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
                </svg>
                <a href="mailto:office@smart-cons.ro" className="text-sm hover:text-primary transition-colors">
                  office@smart-cons.ro
                </a>
              </div>
            </div>
          </div>
        </div>
        
        {/* ANPC Official Badges - optimized for accessibility and performance */}
        <div className="border-t border-gray-700 pt-8 mb-8">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <figure className="anpc-badge">
              <a 
                href="https://anpc.ro/ce-inseamna-sal" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-50 rounded"
              >
                <img
                  src="/img/anpc/anpc-sal.png"
                  alt="ANPC SAL – Soluționarea Alternativă a Litigiilor (emblemă oficială)"
                  width="200"
                  height="80"
                  loading="lazy"
                  decoding="async"
                  className="object-contain"
                />
              </a>
              <figcaption className="sr-only" id="sal-desc">
                Punct de acces către soluționarea alternativă a litigiilor de consum.
              </figcaption>
            </figure>

            <figure className="anpc-badge">
              <a 
                href="https://ec.europa.eu/consumers/odr" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-opacity-50 rounded"
              >
                <img
                  src="/img/anpc/anpc-sol.png"
                  alt="ANPC SOL – Soluționarea Online a Litigiilor (emblemă oficială)"
                  width="200"
                  height="80"
                  loading="lazy"
                  decoding="async"
                  className="object-contain"
                />
              </a>
              <figcaption className="sr-only" id="sol-desc">
                Punct de acces către platforma online pentru soluționarea litigiilor.
              </figcaption>
            </figure>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
          <p className="text-sm">
            © 2025 Smart Cons. Toate drepturile rezervate. | 
            <a href="#" className="hover:text-primary transition-colors ml-1">Politica de confidențialitate</a> | 
            <a href="#" className="hover:text-primary transition-colors ml-1">Termeni și condiții</a>
          </p>
          <p className="text-sm mt-2">
            <a 
              href="https://blind.ro" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary hover:text-primary/80 transition-colors font-medium"
            >
              What you don't see is what makes it fast. Engineered by Blind.
            </a>
          </p>
        </div>
      </div>

      {/* JSON-LD Structured Data for Organization */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "AccountingService",
            "name": "Smart Cons",
            "description": "Servicii profesionale de contabilitate în Cluj-Napoca pentru PFA, SRL, fonduri europene, ecommerce și Uber/Bolt",
            "url": "https://smart-cons.ro",
            "logo": "https://smart-cons.ro/logo.png",
            "telephone": "+40743548080",
            "email": "office@smart-cons.ro",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Str. Ploiești Nr. 9",
              "addressLocality": "Cluj-Napoca",
              "addressRegion": "Cluj",
              "addressCountry": "RO"
            },
            "openingHours": [
              "Mo-Fr 08:00-17:00"
            ],
            "serviceArea": {
              "@type": "GeoCircle",
              "geoMidpoint": {
                "@type": "GeoCoordinates",
                "latitude": "46.7712",
                "longitude": "23.6236"
              },
              "geoRadius": "50000"
            },
            "hasOfferCatalog": {
              "@type": "OfferCatalog",
              "name": "Servicii Contabilitate",
              "itemListElement": [
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Contabilitate PFA",
                    "description": "Servicii complete de contabilitate pentru persoane fizice autorizate"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Contabilitate SRL",
                    "description": "Contabilitate completă pentru societăți cu răspundere limitată"
                  }
                }
              ]
            }
          })
        }}
      />
    </footer>
  );
}
