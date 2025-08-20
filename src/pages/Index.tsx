import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Brain, Zap, ArrowUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Index = () => {
  const [activeSection, setActiveSection] = useState('hero');
  const navigate = useNavigate();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const handleScroll = () => {
      const heroSection = document.getElementById('hero');
      const servicesSection = document.getElementById('services');
      
      if (heroSection && servicesSection) {
        const scrollPosition = window.scrollY + window.innerHeight / 2;
        const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
        
        if (scrollPosition < heroBottom) {
          setActiveSection('hero');
        } else {
          setActiveSection('services');
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex flex-col items-center justify-center px-6 py-20">
        <div className="text-center max-w-4xl mx-auto space-y-12">
          {/* Logo with Animation */}
          <div className="flex justify-center">
            <div className="relative">
              <img
                src="/lovable-uploads/623caa80-1d1e-4950-867b-6a9dc84ab310.png"
                alt="MAIA Logo - Inteligencia Artificial"
                className="w-64 h-64 object-contain animate-glow-pulse rounded-full"
                onError={(e) => {
                  // Fallback placeholder if image doesn't load
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  target.nextElementSibling?.classList.remove('hidden');
                }}
              />
              {/* Fallback placeholder */}
              <div className="hidden w-64 h-64 bg-gradient-to-r from-secondary to-primary rounded-full flex items-center justify-center animate-glow-pulse">
                <Brain className="w-32 h-32 text-primary-foreground" />
              </div>
            </div>
          </div>


          {/* Subtitle */}
          <p className="text-xl md:text-2xl font-open-sans text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Inteligencia Artificial que multiplica tu tiempo y tu negocio.
          </p>

          {/* CTA Button */}
          <Button
            onClick={() => scrollToSection('services')}
            size="lg"
            className="text-lg px-8 py-6 font-montserrat font-semibold hover:scale-105 transition-transform duration-200"
          >
            Descubre cómo
          </Button>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="min-h-screen py-20 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Title */}
          <h2 className="text-4xl md:text-5xl font-montserrat font-bold text-center text-foreground mb-20">
            Lo que ofrecemos
          </h2>

          {/* Services Grid */}
          <div className="grid md:grid-cols-3 gap-12 mb-20">
            {/* Service 1: Agentes IA coordinados */}
            <div 
              className="text-center space-y-6 p-8 rounded-lg bg-card border border-border hover:shadow-lg transition-shadow duration-300 cursor-pointer hover:scale-105 transition-transform"
              onClick={() => navigate('/agentes')}
            >
              <div className="flex justify-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Brain className="w-8 h-8 text-primary stroke-2" />
                </div>
              </div>
              <h3 className="text-2xl font-montserrat font-semibold text-foreground">
                Agentes IA coordinados
              </h3>
              <p className="font-open-sans text-muted-foreground leading-relaxed">
                Automatizamos procesos, atención y ventas con agentes que trabajan 24/7 y se comunican entre sí.
              </p>
            </div>

            {/* Service 2: Optimización inteligente */}
            <div className="text-center space-y-6 p-8 rounded-lg bg-card border border-border hover:shadow-lg transition-shadow duration-300">
              <div className="flex justify-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Zap className="w-8 h-8 text-primary stroke-2" />
                </div>
              </div>
              <h3 className="text-2xl font-montserrat font-semibold text-foreground">
                Optimización inteligente
              </h3>
              <p className="font-open-sans text-muted-foreground leading-relaxed">
                Decisiones basadas en datos: dashboards, alertas y mejora continua para ahorrar tiempo y costes.
              </p>
            </div>

            {/* Service 3: Escalabilidad real */}
            <div className="text-center space-y-6 p-8 rounded-lg bg-card border border-border hover:shadow-lg transition-shadow duration-300">
              <div className="flex justify-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <ArrowUp className="w-8 h-8 text-primary stroke-2" />
                </div>
              </div>
              <h3 className="text-2xl font-montserrat font-semibold text-foreground">
                Escalabilidad real
              </h3>
              <p className="font-open-sans text-muted-foreground leading-relaxed">
                Integramos IA en tus sistemas para crecer sin fricciones y con control total.
              </p>
            </div>
          </div>

          {/* Back to Top Button */}
          <div className="text-center">
            <Button
              onClick={() => scrollToSection('hero')}
              variant="outline"
              size="lg"
              className="text-lg px-8 py-6 font-montserrat font-semibold hover:scale-105 transition-transform duration-200"
            >
              Volver al inicio
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-8 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <p className="font-open-sans text-muted-foreground">
            © 2025 MAIA. Todos los derechos reservados. | miguelarriagainteligenciaartif@gmail.com
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
