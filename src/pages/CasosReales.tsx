import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { LanguageSelector } from '@/components/LanguageSelector';
import RealCasesLink from '@/components/RealCasesLink';
import Footer from '@/components/Footer';
import { useLanguage } from '@/contexts/LanguageContext';
import { es } from '@/translations/es';
import { en } from '@/translations/en';

const cases = [
  { id: 'cocina', title: 'Cocina a medida', line: 'Visualización de una cocina a medida.', video: '/videos/MAIA_03_Cocina_Proceso.mp4' },
  { id: 'suelo', title: 'Suelo', line: 'Visualización de un suelo.', video: '/videos/MAIA_05_Arriaga_Suelo.mp4' },
  { id: 'terraza', title: 'Terraza', line: 'Visualización de una terraza.', video: '/videos/MAIA_02_Terraza_Proceso.mp4' },
  { id: 'cardon', title: 'Casa del Cardón', line: 'Visualización de la Casa del Cardón.', video: '/videos/MAIA_04_Cardon_Proceso.mp4' },
  { id: 'dormitorio', title: 'Dormitorio', line: 'Visualización del proceso de diseño de un dormitorio.', video: '/videos/MAIA_06_Dormitorio_Proceso.mp4' },
];

const CasosReales = () => {
  const { language } = useLanguage();
  const t = language === 'es' ? es : en;

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-background border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between gap-3">
          <Link to="/" className="flex items-center gap-3 shrink-0" aria-label="MAIA">
            <img
              src="/lovable-uploads/5950e532-4893-4880-bdb6-83898f6cb1e2.png"
              alt="MAIA Logo"
              className="w-12 h-12 sm:w-16 sm:h-16 object-contain"
            />
          </Link>
          <div className="flex items-center justify-end flex-wrap gap-x-3 gap-y-2 min-w-0">
            <RealCasesLink />
            <LanguageSelector />
            <Button asChild className="bg-maia-blue hover:bg-maia-blue-dark text-primary-foreground font-semibold h-auto min-h-10 px-3 sm:px-6 py-2 whitespace-normal text-center">
              <Link to="/contacto">{t.header.cta}</Link>
            </Button>
          </div>
        </div>
      </header>

      <main lang="es">
        <div className="py-12 sm:py-16 px-6 bg-maia-gradient">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">Casos reales</h1>
            <p className="text-xl text-maia-blue">Proyectos reales visualizados por MAIA con IA.</p>
          </div>
        </div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-12 sm:space-y-16">
          {cases.map(({ id, title, line, video }) => (
            <section key={id} id={id} aria-labelledby={`${id}-title`} className="scroll-mt-44">
              <h2 id={`${id}-title`} className="text-2xl sm:text-3xl font-bold text-maia-blue mb-3">{title}</h2>
              <p className="text-lg text-foreground mb-6">{line}</p>
              <video controls playsInline preload="metadata" className="aspect-[9/16] w-full max-w-[400px] mx-auto rounded-lg border border-border bg-black">
                <source src={video} type="video/mp4" />
              </video>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CasosReales;