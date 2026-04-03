import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { es } from '@/translations/es';
import { en } from '@/translations/en';
import showcaseEdgecore from '@/assets/showcase-edgecore.jpg';
import showcaseQuantumCrm from '@/assets/showcase-quantum-crm.jpg';
import showcaseCashtor from '@/assets/showcase-cashtor.jpg';

const TradingShowcase = () => {
  const { language } = useLanguage();
  const t = language === 'es' ? es : en;

  const projectImages = [showcaseEdgecore, showcaseQuantumCrm, showcaseCashtor];

  return (
    <section className="py-20 px-6 bg-blue-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <Badge className="bg-maia-blue/20 text-maia-blue border-maia-blue/30 mb-4 text-sm px-4 py-1">
            {language === 'es' ? 'Vertical Especializado' : 'Specialized Vertical'}
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            {t.tradingShowcase.title}
          </h2>
          <p className="text-xl md:text-2xl text-blue-200 font-medium max-w-4xl mx-auto">
            {t.tradingShowcase.subtitle}
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {t.tradingShowcase.projects.map((project, index) => (
            <div
              key={index}
              className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:border-maia-blue/40 transition-all duration-500 hover:shadow-2xl hover:shadow-maia-blue/10"
            >
              <div className="relative overflow-hidden h-52">
                <img
                  src={projectImages[index]}
                  alt={project.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                  width={1280}
                  height={720}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/80 to-transparent" />
                <Badge className="absolute bottom-3 left-4 bg-maia-blue/90 text-white border-none text-xs">
                  {project.category}
                </Badge>
              </div>
              <div className="p-6 space-y-3">
                <h3 className="text-xl font-bold text-white">{project.name}</h3>
                <p className="text-blue-200/80 text-sm leading-relaxed">{project.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-14">
          <p className="text-blue-200 text-lg mb-6">{t.tradingShowcase.cta}</p>
          <Link to="/contacto">
            <Button
              size="lg"
              className="bg-maia-blue hover:bg-maia-blue-dark text-white px-8 py-4 text-xl font-semibold rounded-xl transition-all duration-300 hover:shadow-xl hover:scale-105"
            >
              {t.header.cta}
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default TradingShowcase;
