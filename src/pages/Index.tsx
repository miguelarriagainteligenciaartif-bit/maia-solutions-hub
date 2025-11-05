import { Button } from '@/components/ui/button';
import { Check, ChevronRight, ChevronLeft, Clock, Zap, TrendingUp } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import aiAgentsImage from '@/assets/humans-ai-agents-collaboration.jpg';
import claraImage from '@/assets/agent-customer-service.jpg';
import diegoImage from '@/assets/agent-sales.jpg';
import martaImage from '@/assets/agent-appointments.jpg';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

// Import integration logos
import googleDriveLogo from '@/assets/logos/google-drive.png';
import microsoftExcelLogo from '@/assets/logos/microsoft-excel.png';
import slackLogo from '@/assets/logos/slack.png';
import salesforceLogo from '@/assets/logos/salesforce.png';
import notionLogo from '@/assets/logos/notion.png';
import shopifyLogo from '@/assets/logos/shopify.png';
import zapierLogo from '@/assets/logos/zapier.png';
import gmailLogo from '@/assets/logos/gmail.png';
import wordpressLogo from '@/assets/logos/wordpress.png';
import trelloLogo from '@/assets/logos/trello.png';
import hubspotLogo from '@/assets/logos/hubspot.png';
import asanaLogo from '@/assets/logos/asana.png';

// Import blog images
import blogAIAgents from '@/assets/blog-ai-agents-coordination.jpg';
import blogSalesTransformation from '@/assets/blog-ai-sales-transformation.jpg';
import blogExcelToAI from '@/assets/blog-excel-to-ai.jpg';
import blogAIFinance from '@/assets/blog-ai-finance.jpg';
import blogSmartRestaurant from '@/assets/blog-smart-restaurant.jpg';
import blogAIEducation from '@/assets/blog-ai-education.jpg';

const Index = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [integrationsVisible, setIntegrationsVisible] = useState(false);

  const quizQuestions = [
    {
      question: "Selecciona tu sector",
      options: [
        { text: "Recursos Humanos", value: "rrhh" },
        { text: "Educación", value: "educacion" },
        { text: "Legal", value: "legal" },
        { text: "Retail", value: "retail" },
        { text: "Turismo", value: "turismo" },
        { text: "Restauración", value: "restauracion" },
        { text: "Finanzas", value: "finanzas" },
        { text: "Sector Público", value: "publico" }
      ]
    },
    {
      question: "Selecciona tu necesidad principal",
      options: [
        { text: "Reducir costes", value: "costes" },
        { text: "Mejorar atención al cliente", value: "atencion" },
        { text: "Automatizar ventas", value: "ventas" },
        { text: "Procesar datos rápidamente", value: "datos" }
      ]
    }
  ];

  const agents = {
    sofia: { name: "Sofía", role: "Gestora de RRHH Inteligente", image: martaImage },
    ana: { name: "Ana", role: "Coordinadora Académica Virtual", image: claraImage },
    pablo: { name: "Pablo", role: "Asistente Jurídico Virtual", image: diegoImage },
    nico: { name: "Nico", role: "Compras Inteligentes", image: martaImage },
    clara: { name: "Clara", role: "Atención al Cliente", image: claraImage },
    lucia: { name: "Lucía", role: "Gestora de Reservas y Pedidos", image: claraImage },
    diego: { name: "Diego", role: "Comercial de Ventas", image: diegoImage },
    carmen: { name: "Carmen", role: "Centralita Inteligente", image: martaImage }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    // Observer for integrations animation
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIntegrationsVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    const integrationsSection = document.getElementById('integrations-section');
    if (integrationsSection) {
      observer.observe(integrationsSection);
    }

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const handleAnswerSelect = (option: any) => {
    const newAnswers = [...answers, option.value];
    setAnswers(newAnswers);
    
    if (currentStep < quizQuestions.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const getRecommendedAgent = () => {
    const [sector, necesidad] = answers;
    
    // Lógica de recomendación basada en sector y necesidad específica
    const recommendations: { [key: string]: { [key: string]: string } } = {
      rrhh: {
        costes: "sofia",
        atencion: "clara",
        ventas: "diego",
        datos: "david"
      },
      educacion: {
        costes: "ana",
        atencion: "clara",
        ventas: "diego",
        datos: "david"
      },
      legal: {
        costes: "pablo",
        atencion: "clara",
        ventas: "diego",
        datos: "david"
      },
      retail: {
        costes: "nico",
        atencion: "clara",
        ventas: "diego",
        datos: "david"
      },
      turismo: {
        costes: "nico",
        atencion: "clara",
        ventas: "diego",
        datos: "david"
      },
      restauracion: {
        costes: "nico",
        atencion: "clara",
        ventas: "diego",
        datos: "bruno"
      },
      finanzas: {
        costes: "iker",
        atencion: "clara",
        ventas: "diego",
        datos: "iker"
      },
      publico: {
        costes: "nico",
        atencion: "carmen",
        ventas: "carmen",
        datos: "david"
      }
    };
    
    return recommendations[sector]?.[necesidad] || "clara";
  };

  const getAgentDetails = (agentKey: string) => {
    const [sector, necesidad] = answers;
    
    const agentDetails = {
      sofia: {
        name: "Sofía",
        role: "Gestora de RRHH Inteligente",
        description: "Automatiza nóminas, beneficios, onboarding y reportes para reducir costes y tiempos administrativos.",
        image: martaImage,
        benefits: ["Automatiza nóminas y beneficios", "Genera reportes de personal automáticamente", "Reduce tiempos administrativos hasta 70%"]
      },
      ana: {
        name: "Ana",
        role: "Coordinadora Académica Virtual",
        description: "Optimiza matrículas y logística académica, atendiendo consultas recurrentes.",
        image: claraImage,
        benefits: ["Gestiona matrículas automáticamente", "Responde dudas de estudiantes 24/7", "Organiza tutorías y clases eficientemente"]
      },
      pablo: {
        name: "Pablo",
        role: "Asistente Jurídico Virtual",
        description: "Atiende consultas iniciales y prepara borradores de documentos.",
        image: diegoImage,
        benefits: ["Atiende consultas jurídicas iniciales", "Genera borradores de documentos legales", "Organiza reuniones y citas jurídicas"]
      },
      nico: {
        name: "Nico",
        role: "Compras Inteligentes",
        description: necesidad === "costes" && (sector === "retail" || sector === "turismo" || sector === "restauracion") 
          ? "Optimiza stock y proveedores; prevé demanda y reduce mermas." 
          : "Optimiza licitaciones, proveedores y stocks.",
        image: martaImage,
        benefits: ["Optimiza niveles de stock automáticamente", "Automatiza órdenes de compra", "Predice demanda con IA"]
      },
      clara: {
        name: "Clara",
        role: "Atención al Cliente",
        description: sector === "rrhh" 
          ? "Responde 24/7 por chat/voz/email, resuelve FAQs y escala casos complejos."
          : sector === "educacion"
          ? "Atiende dudas de alumnos/padres 24/7 y gestiona información académica."
          : sector === "legal"
          ? "Primer contacto, clasificación de casos y seguimiento básico."
          : sector === "retail"
          ? "Soporte 24/7 en pedidos, devoluciones y seguimiento."
          : sector === "turismo"
          ? "Gestiona reservas y atención multicanal 24/7."
          : sector === "restauracion"
          ? "Gestiona reservas y pedidos con atención 24/7."
          : "Soporte a clientes y seguimiento de solicitudes 24/7.",
        image: claraImage,
        benefits: ["Respuesta inmediata 24/7", "Gestiona reservas automáticamente", "Mejora satisfacción del cliente"]
      },
      lucia: {
        name: "Lucía",
        role: "Gestora de Reservas y Pedidos",
        description: "Gestiona reservas en tiempo real, envía recordatorios y coordina pedidos para llevar o delivery.",
        image: claraImage,
        benefits: ["Gestiona reservas en tiempo real", "Coordina pedidos delivery eficientemente", "Elimina errores en reservas"]
      },
      diego: {
        name: "Diego",
        role: "Comercial de Ventas",
        description: sector === "rrhh"
          ? "Califica leads, agenda demos y automatiza seguimiento en el CRM."
          : sector === "educacion"
          ? "Promociona programas y automatiza el pipeline de admisiones."
          : sector === "legal"
          ? "Capta y cualifica clientes jurídicos; agenda reuniones."
          : sector === "retail"
          ? "Secuencias de ventas, upselling y recuperación de carritos."
          : sector === "turismo"
          ? "Automatiza captación y upselling de paquetes turísticos."
          : sector === "restauracion"
          ? "Promociones, fidelización y reactivación de clientes."
          : "Automatiza pipeline comercial y coordinación de demos.",
        image: diegoImage,
        benefits: ["Califica leads automáticamente", "Agenda demos y seguimientos", "Automatiza pipeline de ventas"]
      },
      carmen: {
        name: "Carmen",
        role: "Centralita Inteligente",
        description: necesidad === "atencion"
          ? "Gestiona turnos y atención ciudadana multicanal."
          : "Automatiza interacción y derivaciones; mejora tiempos de respuesta.",
        image: martaImage,
        benefits: ["Gestiona turnos ciudadanos eficientemente", "Responde consultas frecuentes 24/7", "Organiza citas públicas automáticamente"]
      },
      david: {
        name: "David",
        role: "Analista de Datos",
        description: sector === "rrhh"
          ? "Convierte datos en insights con dashboards y alertas en tiempo real."
          : sector === "educacion"
          ? "Analiza rendimiento y asistencia; genera reportes claros."
          : sector === "legal"
          ? "Agrupa y analiza documentación para acelerar decisiones."
          : sector === "retail"
          ? "Dashboards de ventas, productos y horas pico en tiempo real."
          : sector === "turismo"
          ? "Analiza ocupación, reservas y previsiones para decisiones ágiles."
          : "Consolida expedientes y métricas; genera informes operativos.",
        image: diegoImage,
        benefits: ["Analiza datos en tiempo real", "Genera dashboards automáticos", "Proporciona insights accionables"]
      },
      bruno: {
        name: "Bruno",
        role: "Analista de Operaciones en Restauración",
        description: "Reportes de ventas/stock y tiempos de servicio; optimiza turnos del personal.",
        image: martaImage,
        benefits: ["Optimiza turnos de personal", "Controla tiempos de servicio", "Genera reportes operativos"]
      },
      iker: {
        name: "Iker",
        role: "Analista Financiero Virtual",
        description: necesidad === "costes"
          ? "Controla gastos, previsiones y rentabilidad con informes en tiempo real."
          : "Consolida y analiza datos financieros para decisiones rápidas.",
        image: diegoImage,
        benefits: ["Controla gastos automáticamente", "Genera previsiones financieras", "Analiza rentabilidad en tiempo real"]
      }
    };
    
    return agentDetails[agentKey as keyof typeof agentDetails] || agentDetails.clara;
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setAnswers([]);
    setShowQuiz(false);
  };

  const goBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      setAnswers(answers.slice(0, -1));
    }
  };
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated floating balls */}
      <div className="floating-balls">
        <div className="floating-ball ball-1"></div>
        <div className="floating-ball ball-2"></div>
        <div className="floating-ball ball-3"></div>
        <div className="floating-ball ball-4"></div>
        <div className="floating-ball ball-5"></div>
        <div className="floating-ball ball-6"></div>
      </div>

      {/* Fixed Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/80 backdrop-blur-md shadow-lg' 
          : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <img
              src="/lovable-uploads/5950e532-4893-4880-bdb6-83898f6cb1e2.png"
              alt="MAIA Logo"
              className="w-64 h-64 object-contain drop-shadow-lg animate-spin-slow"
              style={{ filter: 'drop-shadow(0 0 8px rgba(255, 255, 255, 0.3))' }}
            />
          </div>

          {/* CTA Button */}
          <Link to="/contacto">
            <Button className="bg-maia-blue hover:bg-maia-blue-dark text-white px-6 py-2 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg">
              Solicita tu demo gratuita
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-maia-gradient">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
            {/* Left Column - Text */}
            <div className="space-y-8 z-10 relative">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-blue-900 leading-tight">
                La nueva era del trabajo: agentes de IA que potencian tu negocio como nunca antes.
              </h1>
              
              <p className="text-xl md:text-2xl text-blue-800 font-medium">
                Con MAIA, la inteligencia artificial se convierte en tu mejor equipo.
              </p>

              {/* Benefits List */}
              <div className="space-y-4">
                {[
                  'Automatiza tareas complejas de principio a fin.',
                  'Reduce costes operativos hasta un 80%.',
                  'Procesa datos y ejecuta acciones en segundos.',
                  'Libera a tu equipo de tareas repetitivas.',
                  'Se integra fácilmente con tus sistemas actuales.'
                ].map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-blue-800 text-lg">{benefit}</span>
                  </div>
                ))}
              </div>

              {/* Main CTA Button */}
              <div className="mt-12">
                <Button 
                  size="lg" 
                  onClick={() => {
                    const benefitsSection = document.getElementById('benefits-section');
                    benefitsSection?.scrollIntoView({ 
                      behavior: 'smooth',
                      block: 'center'
                    });
                  }}
                  className="bg-maia-blue hover:bg-maia-blue-dark text-white px-8 py-4 text-xl font-semibold rounded-xl transition-all duration-300 hover:shadow-xl hover:scale-105 w-full sm:w-auto"
                >
                  Beneficios de MAIA
                </Button>
              </div>
            </div>

            {/* Right Column - Image */}
            <div className="relative z-10">
              <div className="relative">
                <img
                  src={aiAgentsImage}
                  alt="Humanos y agentes de IA colaborando en un entorno moderno y profesional"
                  className="w-full h-auto rounded-2xl shadow-2xl"
                />
                {/* Overlay glow effect */}
                <div className="absolute inset-0 rounded-2xl bg-maia-blue/10 opacity-50"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trading & DeFi Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-950 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-400 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
              Trading & DeFi con Inteligencia Artificial
            </h2>
            <p className="text-xl md:text-2xl text-blue-100 font-medium max-w-4xl mx-auto">
              Operamos con IA en todos los mercados financieros del mundo
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {[
              {
                title: "Criptomonedas",
                description: "Bitcoin, Ethereum, altcoins y tokens DeFi con estrategias automatizadas 24/7",
                icon: "₿"
              },
              {
                title: "Acciones",
                description: "Bolsas globales con análisis predictivo en tiempo real y ejecución inteligente",
                icon: "📈"
              },
              {
                title: "Forex",
                description: "Pares de divisas principales y exóticos con algoritmos de alta frecuencia",
                icon: "💱"
              },
              {
                title: "Índices",
                description: "S&P 500, NASDAQ, DAX y más con estrategias de seguimiento inteligente",
                icon: "📊"
              },
              {
                title: "Metales Preciosos",
                description: "Oro, plata, platino y paladio con análisis de tendencias macroeconómicas",
                icon: "🥇"
              },
              {
                title: "Commodities",
                description: "Petróleo, gas natural, agrícolas y más con predicción de volatilidad",
                icon: "🛢️"
              }
            ].map((asset, index) => (
              <div 
                key={index}
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 hover:bg-white/15 transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              >
                <div className="text-5xl mb-4">{asset.icon}</div>
                <h3 className="text-xl font-bold text-white mb-3">{asset.title}</h3>
                <p className="text-blue-100">{asset.description}</p>
              </div>
            ))}
          </div>

          <div className="bg-white/5 backdrop-blur-md border border-white/20 rounded-2xl p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
                  ¿Por qué elegir nuestros agentes de IA para trading?
                </h3>
                <ul className="space-y-4">
                  {[
                    "Análisis de millones de datos en milisegundos",
                    "Ejecución automática sin emociones",
                    "Monitoreo 24/7 de todos los mercados",
                    "Adaptación a cambios de mercado en tiempo real",
                    "Gestión de riesgo inteligente y personalizada"
                  ].map((benefit, idx) => (
                    <li key={idx} className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-6 h-6 bg-cyan-400 rounded-full flex items-center justify-center mt-1">
                        <Check className="w-4 h-4 text-blue-900" />
                      </div>
                      <span className="text-blue-50 text-lg">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-gradient-to-br from-cyan-400/20 to-blue-500/20 rounded-xl p-8 border border-cyan-400/30">
                <div className="text-center mb-6">
                  <TrendingUp className="w-16 h-16 text-cyan-400 mx-auto mb-4" />
                  <h4 className="text-xl font-bold text-white mb-2">Rendimiento Superior</h4>
                  <p className="text-blue-100">Nuestros agentes superan consistentemente al mercado gracias al análisis predictivo avanzado</p>
                </div>
                <Link to="/contacto">
                  <Button className="w-full bg-cyan-400 hover:bg-cyan-300 text-blue-900 font-bold py-4 rounded-lg transition-all duration-300 hover:shadow-xl hover:scale-105">
                    Solicita una demostración
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits-section" className="py-20 px-6 bg-maia-gradient relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          {/* Title Section */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-blue-900 mb-6">
              Beneficios de MAIA
            </h2>
            <p className="text-xl md:text-2xl text-blue-800 font-medium max-w-4xl mx-auto">
              Descubre cómo nuestros agentes de IA impulsan tu negocio
            </p>
          </div>

          {/* Benefits Grid */}
          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {/* Benefit 1 */}
            <div className="text-center space-y-8">
              <div className="flex justify-center mb-6">
                <Clock 
                  className="w-16 h-16" 
                  color="#1e40af" 
                  strokeWidth={2}
                  fill="none"
                />
              </div>
              <h3 className="text-2xl font-bold text-blue-900 mb-4">
                Disponible 24/7
              </h3>
              <p className="text-lg text-blue-800">
                Siempre operativo en todos los canales, sin interrupciones.
              </p>
            </div>

            {/* Benefit 2 */}
            <div className="text-center space-y-8">
              <div className="flex justify-center mb-6">
                <Zap 
                  className="w-16 h-16" 
                  color="#1e40af" 
                  strokeWidth={2}
                  fill="none"
                  style={{ filter: 'drop-shadow(0 0 8px rgba(30, 64, 175, 0.3))' }}
                />
              </div>
              <h3 className="text-2xl font-bold text-blue-900 mb-4">
                Ejecución instantánea
              </h3>
              <p className="text-lg text-blue-800">
                Automatiza tareas repetitivas con rapidez y precisión.
              </p>
            </div>

            {/* Benefit 3 */}
            <div className="text-center space-y-8">
              <div className="flex justify-center mb-6">
                <TrendingUp 
                  className="w-16 h-16" 
                  color="#1e40af" 
                  strokeWidth={2}
                  fill="none"
                />
              </div>
              <h3 className="text-2xl font-bold text-blue-900 mb-4">
                Escalabilidad global
              </h3>
              <p className="text-lg text-blue-800">
                Se adapta a tu negocio y crece contigo sin fricciones.
              </p>
            </div>
          </div>

          {/* CTA Button */}
          <div className="text-center mt-16">
            <Button 
              size="lg" 
              onClick={() => {
                const agentsSection = document.getElementById('agents-section');
                agentsSection?.scrollIntoView({ 
                  behavior: 'smooth',
                  block: 'center'
                });
              }}
              className="bg-maia-blue hover:bg-maia-blue-dark text-white px-8 py-4 text-xl font-semibold rounded-xl transition-all duration-300 hover:shadow-xl hover:scale-105"
            >
              Conoce a tus agentes MAIA
            </Button>
          </div>
        </div>
      </section>

      {/* Agents Section with Integrated Quiz */}
      <section id="agents-section" className="py-20 px-6 bg-maia-gradient relative overflow-hidden">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-blue-900 mb-6">
            Conoce a tus Agentes MAIA
          </h2>
          <p className="text-xl md:text-2xl text-blue-800 font-medium max-w-4xl mx-auto mb-16">
            Descubre cómo los agentes de IA pueden integrarse en tu negocio y asumir tareas clave.
          </p>

          {/* Agents Cards */}
          <div className="grid md:grid-cols-3 gap-8 mt-16 mb-20">
            {/* Clara - Customer Service */}
            <div className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-2xl p-8 text-left hover:bg-white/30 transition-all duration-300 hover:shadow-xl">
              <div className="w-full h-32 rounded-xl mb-6 overflow-hidden">
                <img src={claraImage} alt="Clara - AI Customer Service Agent" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-2xl font-bold text-maia-blue mb-3">Clara — Atención al Cliente</h3>
              <p className="text-red-600 font-semibold mb-4">
                Problema: altos tiempos de espera y respuestas inconsistentes.
              </p>
              <p className="text-gray-700 leading-relaxed">
                <span className="font-semibold text-maia-blue">Solución:</span> Responde 24/7 por chat, email y voz, gestiona FAQs, recupera pedidos y escala casos complejos a humanos.
              </p>
            </div>

            {/* Diego - Sales */}
            <div className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-2xl p-8 text-left hover:bg-white/30 transition-all duration-300 hover:shadow-xl">
              <div className="w-full h-32 rounded-xl mb-6 overflow-hidden">
                <img src={diegoImage} alt="Diego - AI Sales Agent" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-2xl font-bold text-maia-blue mb-3">Diego — Comercial de Ventas</h3>
              <p className="text-red-600 font-semibold mb-4">
                Problema: pipeline irregular y falta de seguimiento.
              </p>
              <p className="text-gray-700 leading-relaxed">
                <span className="font-semibold text-maia-blue">Solución:</span> Califica leads, agenda demos y ejecuta secuencias de ventas automatizadas conectadas a tu CRM.
              </p>
            </div>

            {/* Marta - Appointments */}
            <div className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-2xl p-8 text-left hover:bg-white/30 transition-all duration-300 hover:shadow-xl">
              <div className="w-full h-32 rounded-xl mb-6 overflow-hidden">
                <img src={martaImage} alt="Marta - AI Appointments Agent" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-2xl font-bold text-maia-blue mb-3">Marta — Programadora de Citas</h3>
              <p className="text-red-600 font-semibold mb-4">
                Problema: interminables idas y vueltas para cerrar reuniones.
              </p>
              <p className="text-gray-700 leading-relaxed">
                <span className="font-semibold text-maia-blue">Solución:</span> Gestiona disponibilidad, envía recordatorios automáticos y reprograma citas en tiempo real.
              </p>
            </div>
          </div>

          {/* Integrated Quiz Section */}
          <div className="max-w-4xl mx-auto">
            {!showQuiz && answers.length === 0 && (
              <div className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-2xl p-8 shadow-lg">
                <h3 className="text-2xl md:text-3xl font-bold text-blue-900 mb-4">
                  Descubre tu agente ideal
                </h3>
                <p className="text-lg text-blue-800 mb-6">
                  Responde 2 preguntas rápidas y te recomendaremos el agente MAIA perfecto para tu negocio
                </p>
                <Button 
                  onClick={() => setShowQuiz(true)}
                  className="bg-maia-blue hover:bg-maia-blue-dark text-white px-8 py-3 text-lg rounded-xl transition-all duration-300 hover:shadow-lg hover:scale-105"
                >
                  Comenzar test <ChevronRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
            )}

            {/* Quiz Content */}
            {showQuiz && answers.length < quizQuestions.length && (
              <div className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-2xl p-8 shadow-lg">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl md:text-2xl font-bold text-blue-900">
                    {currentStep === 0 ? "SELECCIONA TU SECTOR" : quizQuestions[currentStep].question}
                  </h3>
                  <div className="flex items-center space-x-2">
                    {currentStep > 0 && (
                      <Button 
                        onClick={goBack}
                        variant="outline"
                        size="sm"
                        className="border-maia-blue text-maia-blue hover:bg-maia-blue hover:text-white"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </Button>
                    )}
                    <span className="text-sm text-blue-800">
                      {currentStep + 1} / {quizQuestions.length}
                    </span>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  {quizQuestions[currentStep].options.map((option, index) => (
                    <Button
                      key={index}
                      onClick={() => handleAnswerSelect(option)}
                      variant="outline"
                      className="p-4 h-auto text-left justify-start border-2 border-white/50 bg-white/10 hover:border-maia-blue hover:bg-white/30 transition-all duration-300"
                    >
                      <span className="text-blue-900 font-medium">{option.text}</span>
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Quiz Results */}
            {answers.length === quizQuestions.length && (
              <div className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-2xl p-8 shadow-lg">
                <div className="text-center space-y-6">
                  <h3 className="text-2xl md:text-3xl font-bold text-blue-900">
                    ¡Tu agente ideal es!
                  </h3>
                  
                  {(() => {
                    const recommendedAgentKey = getRecommendedAgent();
                    const agent = getAgentDetails(recommendedAgentKey);
                    
                    return (
                      <div className="max-w-md mx-auto">
                        <div className="relative mb-6">
                          <img 
                            src={agent.image} 
                            alt={agent.name}
                            className="w-32 h-32 mx-auto rounded-full object-cover shadow-lg"
                          />
                          <div className="absolute -bottom-2 -right-2 bg-maia-blue text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold shadow-lg">
                            IA
                          </div>
                        </div>
                        
                        <h4 className="text-2xl font-bold text-blue-900 mb-2">{agent.name}</h4>
                        <p className="text-lg text-maia-blue font-semibold mb-4">{agent.role}</p>
                        <p className="text-blue-800 mb-6">{agent.description}</p>
                        
                        <div className="space-y-3 mb-6">
                          <h5 className="font-semibold text-blue-900">Beneficios clave:</h5>
                          {agent.benefits.map((benefit, index) => (
                            <div key={index} className="flex items-center space-x-2 text-sm text-blue-800">
                              <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                              <span>{benefit}</span>
                            </div>
                          ))}
                        </div>
                        
                        <div className="flex flex-col sm:flex-row gap-4">
                          <Link to="/contacto" className="flex-1">
                            <Button className="w-full bg-maia-blue hover:bg-maia-blue-dark text-white">
                              Solicitar demo
                            </Button>
                          </Link>
                          <Button 
                            onClick={resetQuiz}
                            variant="outline"
                            className="flex-1 border-maia-blue text-maia-blue hover:bg-maia-blue hover:text-white"
                          >
                            Repetir test
                          </Button>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Integrations Section */}
      <section id="integrations-section" className="py-20 px-6 bg-maia-gradient">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
            Conecta MAIA con tus herramientas favoritas
          </h2>
          <p className="text-xl md:text-2xl text-gray-700 font-medium max-w-4xl mx-auto mb-16">
            Más de 8.000 integraciones disponibles para que trabajes con lo que ya usas.
          </p>

          {/* Logos Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6 max-w-6xl mx-auto">
            {[
              { logo: googleDriveLogo, name: 'Google Drive', delay: 0 },
              { logo: microsoftExcelLogo, name: 'Excel', delay: 100 },
              { logo: slackLogo, name: 'Slack', delay: 200 },
              { logo: salesforceLogo, name: 'Salesforce', delay: 300 },
              { logo: notionLogo, name: 'Notion', delay: 400 },
              { logo: shopifyLogo, name: 'Shopify', delay: 500 },
              { logo: zapierLogo, name: 'Zapier', delay: 600 },
              { logo: gmailLogo, name: 'Gmail', delay: 700 },
              { logo: wordpressLogo, name: 'WordPress', delay: 800 },
              { logo: trelloLogo, name: 'Trello', delay: 900 },
              { logo: hubspotLogo, name: 'HubSpot', delay: 1000 },
              { logo: asanaLogo, name: 'Asana', delay: 1100 }
            ].map((integration, index) => (
              <div 
                key={integration.name}
                className={`
                  flex flex-col items-center justify-center p-6 bg-white/80 backdrop-blur-sm rounded-xl 
                  border border-white/50 transition-all duration-500 cursor-pointer group
                  hover:bg-white hover:border-maia-blue/30 hover:shadow-2xl hover:shadow-maia-blue/20
                  hover:-translate-y-3 hover:scale-105
                  ${integrationsVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}
                `}
                style={{
                  animationDelay: integrationsVisible ? `${integration.delay}ms` : '0ms',
                  filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.1))',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.filter = 'drop-shadow(0 8px 25px rgba(59, 130, 246, 0.4)) brightness(1.1)';
                  e.currentTarget.style.transform = 'translateY(-8px) scale(1.05)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.filter = 'drop-shadow(0 4px 12px rgba(0,0,0,0.1))';
                  e.currentTarget.style.transform = 'translateY(0) scale(1)';
                }}
              >
                <div className="relative group-hover:animate-pulse">
                  <img 
                    src={integration.logo} 
                    alt={integration.name} 
                    className="w-12 h-12 mb-3 transition-all duration-300 group-hover:scale-110 group-hover:brightness-110 group-hover:saturate-150" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-maia-blue/20 to-cyan-500/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl -z-10"></div>
                </div>
                <span className="text-sm font-medium text-gray-600 group-hover:text-maia-blue group-hover:font-semibold transition-all duration-300">
                  {integration.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-20 px-6 bg-maia-gradient">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Blog de MAIA
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Ideas y tendencias sobre Inteligencia Artificial aplicada a los negocios.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Article 1 */}
            <article className="bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-3 group">
              <div className="relative overflow-hidden">
                <img 
                  src={blogAIAgents} 
                  alt="El futuro del trabajo con agentes de IA coordinados"
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-maia-blue transition-colors duration-300">
                  El futuro del trabajo con agentes de IA coordinados
                </h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  Descubre cómo los equipos de agentes inteligentes están revolucionando la colaboración empresarial y creando nuevas oportunidades de productividad.
                </p>
                <button className="inline-flex items-center px-4 py-2 text-sm font-medium text-maia-blue bg-maia-blue/10 rounded-lg hover:bg-maia-blue hover:text-white transition-all duration-300">
                  Leer más
                  <ChevronRight className="w-4 h-4 ml-1" />
                </button>
              </div>
            </article>

            {/* Article 2 */}
            <article className="bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-3 group">
              <div className="relative overflow-hidden">
                <img 
                  src={blogSalesTransformation} 
                  alt="Cómo la IA está transformando las ventas en 2025"
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-maia-blue transition-colors duration-300">
                  Cómo la IA está transformando las ventas en 2025
                </h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  Explora las nuevas estrategias de ventas impulsadas por inteligencia artificial que están redefiniendo la experiencia del cliente y mejorando los resultados.
                </p>
                <button className="inline-flex items-center px-4 py-2 text-sm font-medium text-maia-blue bg-maia-blue/10 rounded-lg hover:bg-maia-blue hover:text-white transition-all duration-300">
                  Leer más
                  <ChevronRight className="w-4 h-4 ml-1" />
                </button>
              </div>
            </article>

            {/* Article 3 */}
            <article className="bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-3 group">
              <div className="relative overflow-hidden">
                <img 
                  src={blogExcelToAI} 
                  alt="Del Excel al Agente MAIA: la nueva era de la productividad"
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-maia-blue transition-colors duration-300">
                  Del Excel al Agente MAIA: la nueva era de la productividad
                </h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  Un recorrido por la evolución de las herramientas de productividad, desde las hojas de cálculo hasta los agentes de IA inteligentes.
                </p>
                <button className="inline-flex items-center px-4 py-2 text-sm font-medium text-maia-blue bg-maia-blue/10 rounded-lg hover:bg-maia-blue hover:text-white transition-all duration-300">
                  Leer más
                  <ChevronRight className="w-4 h-4 ml-1" />
                </button>
              </div>
            </article>

            {/* Article 4 */}
            <article className="bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-3 group">
              <div className="relative overflow-hidden">
                <img 
                  src={blogAIFinance} 
                  alt="IA y Finanzas: cómo automatizar decisiones clave"
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-maia-blue transition-colors duration-300">
                  IA y Finanzas: cómo automatizar decisiones clave
                </h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  Descubre cómo la inteligencia artificial está transformando el sector financiero con decisiones automatizadas más rápidas y precisas.
                </p>
                <button className="inline-flex items-center px-4 py-2 text-sm font-medium text-maia-blue bg-maia-blue/10 rounded-lg hover:bg-maia-blue hover:text-white transition-all duration-300">
                  Leer más
                  <ChevronRight className="w-4 h-4 ml-1" />
                </button>
              </div>
            </article>

            {/* Article 5 */}
            <article className="bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-3 group">
              <div className="relative overflow-hidden">
                <img 
                  src={blogSmartRestaurant} 
                  alt="Restauración inteligente: agentes que gestionan reservas y pedidos"
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-maia-blue transition-colors duration-300">
                  Restauración inteligente: agentes que gestionan reservas y pedidos
                </h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  Explora cómo los agentes de IA están revolucionando la industria gastronómica con gestión automatizada de reservas y optimización de pedidos.
                </p>
                <button className="inline-flex items-center px-4 py-2 text-sm font-medium text-maia-blue bg-maia-blue/10 rounded-lg hover:bg-maia-blue hover:text-white transition-all duration-300">
                  Leer más
                  <ChevronRight className="w-4 h-4 ml-1" />
                </button>
              </div>
            </article>

            {/* Article 6 */}
            <article className="bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-3 group">
              <div className="relative overflow-hidden">
                <img 
                  src={blogAIEducation} 
                  alt="La educación del futuro: tutores virtuales con IA"
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-maia-blue transition-colors duration-300">
                  La educación del futuro: tutores virtuales con IA
                </h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  Conoce cómo los tutores virtuales impulsados por IA están personalizando la educación y creando experiencias de aprendizaje más efectivas.
                </p>
                <button className="inline-flex items-center px-4 py-2 text-sm font-medium text-maia-blue bg-maia-blue/10 rounded-lg hover:bg-maia-blue hover:text-white transition-all duration-300">
                  Leer más
                  <ChevronRight className="w-4 h-4 ml-1" />
                </button>
              </div>
            </article>
          </div>
          
          {/* "Explora todos los artículos" Button */}
          <div className="text-center mt-12">
            <Button 
              size="lg" 
              className="bg-maia-blue hover:bg-maia-blue/90 text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              Explora todos los artículos
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-6 bg-maia-gradient relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-blue-900 mb-6">
              Lo que dicen nuestros clientes
            </h2>
            <p className="text-xl md:text-2xl text-blue-800 font-medium max-w-4xl mx-auto">
              Descubre cómo MAIA está transformando negocios reales con resultados medibles
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {/* Testimonio 1 */}
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <div className="mb-6">
                <div className="flex text-yellow-400 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 text-lg leading-relaxed italic">
                  "Clara revolucionó nuestra atención al cliente. Antes teníamos colas de espera de 20 minutos, ahora nuestros clientes reciben respuestas instantáneas las 24 horas. La satisfacción ha subido un 85%."
                </p>
              </div>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-maia-blue rounded-full flex items-center justify-center text-white font-bold text-lg">
                  MG
                </div>
                <div className="ml-4">
                  <h4 className="font-bold text-gray-900">María González</h4>
                  <p className="text-gray-600">Directora de Atención al Cliente, TechSolutions</p>
                </div>
              </div>
            </div>

            {/* Testimonio 2 */}
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <div className="mb-6">
                <div className="flex text-yellow-400 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 text-lg leading-relaxed italic">
                  "Diego ha automatizado todo nuestro proceso de ventas. Califica leads, agenda reuniones y hace seguimiento sin intervención humana. Nuestro ROI ha aumentado un 150% en solo 3 meses."
                </p>
              </div>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-maia-blue rounded-full flex items-center justify-center text-white font-bold text-lg">
                  CR
                </div>
                <div className="ml-4">
                  <h4 className="font-bold text-gray-900">Carlos Ruiz</h4>
                  <p className="text-gray-600">CEO, InnovateCorp</p>
                </div>
              </div>
            </div>

            {/* Testimonio 3 */}
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <div className="mb-6">
                <div className="flex text-yellow-400 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 text-lg leading-relaxed italic">
                  "Sofía transformó completamente nuestro departamento de RRHH. Las nóminas se procesan automáticamente, los onboardings son perfectos y los reportes se generan solos. Hemos reducido costes un 70%."
                </p>
              </div>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-maia-blue rounded-full flex items-center justify-center text-white font-bold text-lg">
                  AL
                </div>
                <div className="ml-4">
                  <h4 className="font-bold text-gray-900">Ana López</h4>
                  <p className="text-gray-600">Directora de RRHH, GlobalCorp</p>
                </div>
              </div>
            </div>
          </div>

          {/* CTA después de testimonios */}
          <div className="text-center mt-16">
            <h3 className="text-2xl md:text-3xl font-bold text-blue-900 mb-6">
              ¿Listo para transformar tu negocio como ellos?
            </h3>
            <Link to="/contacto">
              <Button 
                size="lg" 
                className="bg-maia-blue hover:bg-maia-blue-dark text-white px-8 py-4 text-xl font-semibold rounded-xl transition-all duration-300 hover:shadow-xl hover:scale-105"
              >
                Solicita tu demo gratuita
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-6 bg-maia-gradient">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-blue-900 mb-6">
              Preguntas Frecuentes
            </h2>
          </div>

          <Accordion type="single" collapsible className="w-full space-y-4">
            <AccordionItem value="item-1" className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg border-0 px-6">
              <AccordionTrigger className="text-left py-6 hover:no-underline">
                <span className="text-lg font-semibold text-blue-900">
                  ¿Qué es un agente MAIA?
                </span>
              </AccordionTrigger>
              <AccordionContent className="pb-6">
                <p className="text-gray-700 leading-relaxed">
                  Son inteligencias artificiales personalizadas que automatizan procesos específicos de tu negocio.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg border-0 px-6">
              <AccordionTrigger className="text-left py-6 hover:no-underline">
                <span className="text-lg font-semibold text-blue-900">
                  ¿Necesito saber programar para usar MAIA?
                </span>
              </AccordionTrigger>
              <AccordionContent className="pb-6">
                <p className="text-gray-700 leading-relaxed">
                  No, MAIA se integra fácilmente y tú solo defines lo que quieres automatizar.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3" className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg border-0 px-6">
              <AccordionTrigger className="text-left py-6 hover:no-underline">
                <span className="text-lg font-semibold text-blue-900">
                  ¿En qué sectores se puede aplicar MAIA?
                </span>
              </AccordionTrigger>
              <AccordionContent className="pb-6">
                <p className="text-gray-700 leading-relaxed">
                  Recursos Humanos, Finanzas, Retail, Turismo, Restauración, Educación, Legal y Sector Público.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4" className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg border-0 px-6">
              <AccordionTrigger className="text-left py-6 hover:no-underline">
                <span className="text-lg font-semibold text-blue-900">
                  ¿Cómo se integra con mis herramientas actuales?
                </span>
              </AccordionTrigger>
              <AccordionContent className="pb-6">
                <p className="text-gray-700 leading-relaxed">
                  MAIA cuenta con más de 8.000 integraciones con software como Excel, Notion, Slack o Salesforce.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5" className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg border-0 px-6">
              <AccordionTrigger className="text-left py-6 hover:no-underline">
                <span className="text-lg font-semibold text-blue-900">
                  ¿Puedo probar un agente antes de contratarlo?
                </span>
              </AccordionTrigger>
              <AccordionContent className="pb-6">
                <p className="text-gray-700 leading-relaxed">
                  Sí, ofrecemos demos gratuitas para que experimentes cómo funciona en tu propio entorno.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-6" className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg border-0 px-6">
              <AccordionTrigger className="text-left py-6 hover:no-underline">
                <span className="text-lg font-semibold text-blue-900">
                  ¿Es seguro usar agentes MAIA?
                </span>
              </AccordionTrigger>
              <AccordionContent className="pb-6">
                <p className="text-gray-700 leading-relaxed">
                  Sí, trabajamos con protocolos de seguridad y protección de datos para empresas.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-7" className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg border-0 px-6">
              <AccordionTrigger className="text-left py-6 hover:no-underline">
                <span className="text-lg font-semibold text-blue-900">
                  ¿Cuánto tiempo tarda en implementarse un agente?
                </span>
              </AccordionTrigger>
              <AccordionContent className="pb-6">
                <p className="text-gray-700 leading-relaxed">
                  Generalmente entre 24 y 72 horas según el tipo de agente y el sector.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-8" className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg border-0 px-6">
              <AccordionTrigger className="text-left py-6 hover:no-underline">
                <span className="text-lg font-semibold text-blue-900">
                  ¿Qué diferencia a MAIA de otros asistentes de IA?
                </span>
              </AccordionTrigger>
              <AccordionContent className="pb-6">
                <p className="text-gray-700 leading-relaxed">
                  Nuestros agentes no son genéricos, están coordinados entre sí y adaptados a cada sector.
                </p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

    </div>
  );
};

export default Index;