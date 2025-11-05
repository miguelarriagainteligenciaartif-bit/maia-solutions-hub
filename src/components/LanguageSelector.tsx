import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';

export const LanguageSelector = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-lg p-1 border border-white/30">
      <Button
        size="sm"
        variant={language === 'es' ? 'default' : 'ghost'}
        onClick={() => setLanguage('es')}
        className={`px-3 py-2 text-sm font-semibold transition-all flex items-center gap-2 ${
          language === 'es'
            ? 'bg-maia-blue text-white hover:bg-maia-blue-dark'
            : 'text-maia-blue hover:bg-white/30 bg-transparent'
        }`}
      >
        <span className="text-xl">🇪🇸</span>
        <span>ES</span>
      </Button>
      <Button
        size="sm"
        variant={language === 'en' ? 'default' : 'ghost'}
        onClick={() => setLanguage('en')}
        className={`px-3 py-2 text-sm font-semibold transition-all flex items-center gap-2 ${
          language === 'en'
            ? 'bg-maia-blue text-white hover:bg-maia-blue-dark'
            : 'text-maia-blue hover:bg-white/30 bg-transparent'
        }`}
      >
        <span className="text-xl">🇺🇸</span>
        <span>EN</span>
      </Button>
    </div>
  );
};
