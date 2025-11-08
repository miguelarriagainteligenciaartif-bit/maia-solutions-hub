import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { SpainFlag } from '@/components/icons/SpainFlag';
import { USFlag } from '@/components/icons/USFlag';

export const LanguageSelector = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex gap-1.5 sm:gap-2">
      <Button
        onClick={() => setLanguage('es')}
        variant={language === 'es' ? 'default' : 'outline'}
        size="sm"
        className={`${
          language === 'es'
            ? 'bg-maia-blue hover:bg-maia-blue-dark text-white'
            : 'border-maia-blue text-maia-blue hover:bg-maia-blue/10'
        } font-semibold transition-all duration-300 flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 min-h-[44px]`}
      >
        <SpainFlag className="w-4 h-3 sm:w-5 sm:h-4" />
        <span className="text-xs sm:text-sm">ES</span>
      </Button>
      <Button
        onClick={() => setLanguage('en')}
        variant={language === 'en' ? 'default' : 'outline'}
        size="sm"
        className={`${
          language === 'en'
            ? 'bg-maia-blue hover:bg-maia-blue-dark text-white'
            : 'border-maia-blue text-maia-blue hover:bg-maia-blue/10'
        } font-semibold transition-all duration-300 flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 min-h-[44px]`}
      >
        <USFlag className="w-4 h-3 sm:w-5 sm:h-4" />
        <span className="text-xs sm:text-sm">EN</span>
      </Button>
    </div>
  );
};
