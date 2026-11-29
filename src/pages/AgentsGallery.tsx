import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import customerServiceAgent from '@/assets/agent-customer-service.jpg';
import tradingAgent from '@/assets/agent-trading.jpg';
import inventoryAgent from '@/assets/agent-inventory.jpg';
import analyticsAgent from '@/assets/agent-analytics.jpg';
import salesAgent from '@/assets/agent-sales.jpg';
import hrAgent from '@/assets/agent-hr.jpg';
import RealCasesLink from '@/components/RealCasesLink';

const AgentsGallery = () => {
  const navigate = useNavigate();

  const agents = [
    {
      id: 1,
      title: "Agente de Atención 24/7",
      description: "Responde a clientes en cualquier idioma de manera automática y personalizada.",
      image: customerServiceAgent,
      alt: "AI Customer Service Agent"
    },
    {
      id: 2,
      title: "Bot de Trading Inteligente",
      description: "Analiza mercados y ejecuta operaciones basadas en algoritmos avanzados.",
      image: tradingAgent,
      alt: "AI Trading Bot"
    },
    {
      id: 3,
      title: "Gestor de Inventarios",
      description: "Optimiza stock y predice demanda para reducir costos operativos.",
      image: inventoryAgent,
      alt: "AI Inventory Management"
    },
    {
      id: 4,
      title: "Analista de Datos",
      description: "Procesa información empresarial y genera insights accionables.",
      image: analyticsAgent,
      alt: "AI Data Analyst"
    },
    {
      id: 5,
      title: "Asistente de Ventas",
      description: "Cualifica leads y automatiza seguimiento de oportunidades comerciales.",
      image: salesAgent,
      alt: "AI Sales Assistant"
    },
    {
      id: 6,
      title: "Reclutador Virtual",
      description: "Selecciona candidatos y programa entrevistas de forma inteligente.",
      image: hrAgent,
      alt: "AI HR Recruiter"
    }
  ];

  return (
    <div className="min-h-screen agents-bg relative">
      {/* MAIA Watermark */}
      <div className="maia-watermark">
        <img
          src="/lovable-uploads/623caa80-1d1e-4950-867b-6a9dc84ab310.png"
          alt=""
          className="w-full h-full object-contain"
        />
      </div>

      {/* Header */}
      <header className="py-8 px-6 border-b border-border/50 bg-background/80 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between gap-4 mb-6">
          <Button
            onClick={() => navigate('/')}
            variant="ghost"
            className="font-montserrat"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver a MAIA
          </Button>
          <RealCasesLink />
          </div>
          
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-montserrat font-bold text-foreground mb-4">
              Agentes IA Coordinados
            </h1>
            <p className="text-xl font-open-sans text-muted-foreground max-w-3xl mx-auto">
              Descubre nuestros agentes especializados que transforman la manera de hacer negocios
            </p>
          </div>
        </div>
      </header>

      {/* Gallery */}
      <main className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {agents.map((agent) => (
              <Card 
                key={agent.id} 
                className="agent-card overflow-hidden bg-card/90 backdrop-blur-sm cursor-pointer"
                data-agent-id={agent.id}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={agent.image}
                    alt={agent.alt}
                    className="agent-image w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                
                <CardHeader className="pb-4">
                  <CardTitle className="agent-title text-xl font-montserrat font-semibold text-foreground transition-all duration-300">
                    {agent.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="pt-0">
                  <CardDescription className="font-open-sans text-muted-foreground leading-relaxed">
                    {agent.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-12 px-6 text-center">
        <div className="max-w-6xl mx-auto">
          <Button
            onClick={() => navigate('/')}
            size="lg"
            className="sticky-button text-lg px-8 py-6 font-montserrat font-semibold mb-8"
          >
            Volver a MAIA
          </Button>
          
          <p className="font-open-sans text-muted-foreground">
            © 2025 MAIA. Todos los derechos reservados. | miguelarriagainteligenciaartif@gmail.com
          </p>
        </div>
      </footer>
    </div>
  );
};

export default AgentsGallery;