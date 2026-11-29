import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { es } from '@/translations/es';
import { en } from '@/translations/en';

const RealCasesLink = () => {
  const { language } = useLanguage();
  const t = language === 'es' ? es : en;

  return (
    <Button asChild variant="link" className="text-maia-blue font-semibold px-0 shrink-0">
      <Link to="/casos-reales">{t.footer.links.realCases}</Link>
    </Button>
  );
};

export default RealCasesLink;