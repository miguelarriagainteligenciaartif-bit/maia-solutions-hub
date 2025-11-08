import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';

export const LanguageSelector = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex gap-2">
      <Button
        onClick={() => setLanguage('es')}
        variant={language === 'es' ? 'default' : 'outline'}
        size="sm"
        className={`${
          language === 'es'
            ? 'bg-maia-blue hover:bg-maia-blue-dark text-white'
            : 'border-maia-blue text-maia-blue hover:bg-maia-blue/10'
        } font-semibold transition-all duration-300 flex flex-col items-center gap-1 py-3`}
      >
        <span className="text-lg">🇪🇸</span>
        <span>ES</span>
      </Button>
      <Button
        onClick={() => setLanguage('en')}
        variant={language === 'en' ? 'default' : 'outline'}
        size="sm"
        className={`${
          language === 'en'
            ? 'bg-maia-blue hover:bg-maia-blue-dark text-white'
            : 'border-maia-blue text-maia-blue hover:bg-maia-blue/10'
        } font-semibold transition-all duration-300 flex flex-col items-center gap-1 py-3`}
      >
        <span className="text-lg">🇺🇸</span>
        <span>EN</span>
      </Button>
    </div>
  );
};
