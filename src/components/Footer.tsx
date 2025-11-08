import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { es } from "@/translations/es";
import { en } from "@/translations/en";

const Footer = () => {
  const { language } = useLanguage();
  const t = language === 'es' ? es : en;

  return (
    <footer className="bg-maia-blue text-white py-8 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 mb-8">
          <div className="sm:col-span-2 md:col-span-1">
            <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">MAIA</h3>
            <p className="text-sm sm:text-base text-white/80">{t.footer.description}</p>
          </div>
          
          <div>
            <h4 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">{t.footer.quickLinks}</h4>
            <ul className="space-y-2 text-sm sm:text-base text-white/80">
              <li>
                <Link to="/agentes" className="hover:text-white transition-colors inline-block py-1 min-h-[44px] flex items-center">
                  {t.footer.links.agents}
                </Link>
              </li>
              <li>
                <Link to="/beneficios" className="hover:text-white transition-colors inline-block py-1 min-h-[44px] flex items-center">
                  {t.footer.links.benefits}
                </Link>
              </li>
              <li>
                <Link to="/contacto" className="hover:text-white transition-colors inline-block py-1 min-h-[44px] flex items-center">
                  {t.footer.links.contact}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">{t.footer.legal}</h4>
            <ul className="space-y-2 text-sm sm:text-base text-white/80">
              <li>
                <Link to="/privacidad" className="hover:text-white transition-colors inline-block py-1 min-h-[44px] flex items-center">
                  {t.footer.links.privacy}
                </Link>
              </li>
            </ul>
            <div className="mt-4">
              <p className="text-xs sm:text-sm text-white font-semibold">
                MAIA LLC<br />
                maiallc@proton.me
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 pt-6 text-center text-white/60 text-sm">
          <p>&copy; {new Date().getFullYear()} MAIA LLC. {t.footer.rights}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
