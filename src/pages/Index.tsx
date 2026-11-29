import { Button } from '@/components/ui/button';
import { Check, Search, Pencil, Rocket, BarChart3 } from 'lucide-react';
import aiAgentsImage from '@/assets/humans-ai-agents-collaboration.jpg';
import googleDriveIcon from '@/assets/google-drive.png';
import excelIcon from '@/assets/microsoft-excel.png';
import { useBlogArticles } from '@/hooks/useBlogArticles';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { es } from '@/translations/es';
import { en } from '@/translations/en';
import { LanguageSelector } from '@/components/LanguageSelector';
import RealCasesLink from '@/components/RealCasesLink';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import Footer from '@/components/Footer';
import TradingShowcase from '@/components/TradingShowcase';
import { Badge } from '@/components/ui/badge';

const Index = () => {
  const { language } = useLanguage();
  const t = language === 'es' ? es : en;
  
  const [isScrolled, setIsScrolled] = useState(false);
  const { data: blogArticles } = useBlogArticles(3);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const stepIcons = [
    <Search className="w-6 h-6" />,
    <Pencil className="w-6 h-6" />,
    <Rocket className="w-6 h-6" />,
    <BarChart3 className="w-6 h-6" />
  ];

  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-start sm:items-center justify-between gap-3">
          <div className="flex items-center shrink-0">
            <img
              src="/lovable-uploads/5950e532-4893-4880-bdb6-83898f6cb1e2.png"
              alt="MAIA Logo"
              className="w-16 h-16 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-64 lg:h-64 object-contain drop-shadow-lg animate-spin-slow shrink-0"
              style={{ filter: 'drop-shadow(0 0 8px rgba(255, 255, 255, 0.3))' }}
            />
          </div>
          <div className="flex items-center justify-end gap-2 sm:gap-4 flex-wrap">
            <RealCasesLink />
            <LanguageSelector />
            <Link to="/contacto">
              <Button className="bg-maia-blue hover:bg-maia-blue-dark text-white px-3 sm:px-6 py-2 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg text-xs sm:text-sm whitespace-normal sm:whitespace-nowrap text-center leading-tight">
                {t.header.cta}
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-40 sm:pt-36 lg:pt-32 pb-20 px-6 bg-maia-gradient relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
            <div className="space-y-8 z-10 relative">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-blue-900 leading-tight">
                {t.hero.title}
              </h1>
              <p className="text-xl md:text-2xl text-blue-800 font-medium">
                {t.hero.subtitle}
              </p>
              <div className="space-y-4">
                {t.hero.benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-blue-800 text-lg">{benefit}</span>
                  </div>
                ))}
              </div>
              <div className="mt-12">
                <Link to="/contacto">
                  <Button 
                    size="lg" 
                    className="bg-maia-blue hover:bg-maia-blue-dark text-white px-8 py-4 text-xl font-semibold rounded-xl transition-all duration-300 hover:shadow-xl hover:scale-105 w-full sm:w-auto"
                  >
                    {t.hero.ctaBenefits}
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative z-10">
              <div className="relative">
                <img
                  src={aiAgentsImage}
                  alt="Humanos y agentes de IA colaborando en un entorno moderno y profesional"
                  className="w-full h-auto rounded-2xl shadow-2xl"
                />
                <div className="absolute inset-0 rounded-2xl bg-maia-blue/10 opacity-50"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Models Strip */}
      <section className="py-12 px-6 bg-gray-50 border-y border-gray-200">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-8">
            {t.aiModels.title}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-10 md:gap-16">
            {/* OpenAI */}
            <div className="grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
              <svg width="120" height="34" viewBox="0 0 120 34" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M17 2C8.716 2 2 8.716 2 17s6.716 15 15 15 15-6.716 15-15S25.284 2 17 2zm0 5.5a2.25 2.25 0 110 4.5 2.25 2.25 0 010-4.5zm-4.5 6h9v1.5h-3.75V24h-1.5v-9h-3.75v-1.5z" fill="#000"/>
                <text x="38" y="23" fontFamily="system-ui, sans-serif" fontSize="18" fontWeight="700" fill="#000">OpenAI</text>
              </svg>
            </div>
            {/* Anthropic */}
            <div className="grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
              <svg width="130" height="34" viewBox="0 0 130 34" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10 26L17 6h4l7 20h-4l-1.5-4.5h-7L14 26h-4zm6.5-8h5L19 11l-2.5 7z" fill="#C96442"/>
                <text x="34" y="23" fontFamily="system-ui, sans-serif" fontSize="16" fontWeight="700" fill="#191919">Anthropic</text>
              </svg>
            </div>
            {/* Meta AI */}
            <div className="grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
              <svg width="100" height="34" viewBox="0 0 100 34" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 26V8h5l4 12 4-12h5v18h-3.5V13l-4.2 13h-2.6L11.5 13V26H8z" fill="#0668E1"/>
                <text x="32" y="23" fontFamily="system-ui, sans-serif" fontSize="16" fontWeight="700" fill="#0668E1">Meta AI</text>
              </svg>
            </div>
            {/* Google Gemini */}
            <div className="grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
              <svg width="140" height="34" viewBox="0 0 140 34" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M17 4c-2 4-4.5 8-8 11 3.5 3 6 7 8 11 2-4 4.5-8 8-11-3.5-3-6-7-8-11z" fill="url(#gemini-grad)"/>
                <defs><linearGradient id="gemini-grad" x1="9" y1="4" x2="25" y2="26"><stop stopColor="#4285F4"/><stop offset="0.5" stopColor="#9B72CB"/><stop offset="1" stopColor="#D96570"/></linearGradient></defs>
                <text x="30" y="23" fontFamily="system-ui, sans-serif" fontSize="16" fontWeight="700" fill="#1A73E8">Gemini</text>
              </svg>
            </div>
            {/* xAI */}
            <div className="grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
              <svg width="60" height="34" viewBox="0 0 60 34" fill="none" xmlns="http://www.w3.org/2000/svg">
                <text x="4" y="24" fontFamily="system-ui, sans-serif" fontSize="22" fontWeight="800" fill="#000">xAI</text>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits-section" className="py-20 px-6 bg-maia-gradient relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-blue-900 mb-6">
              {t.benefits.title}
            </h2>
            <p className="text-xl md:text-2xl text-blue-800 font-medium max-w-4xl mx-auto">
              {t.benefits.subtitle}
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            <div className="text-center space-y-8">
              <div className="flex justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#1e40af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-blue-900 mb-4">{t.benefits.items[0].title}</h3>
              <p className="text-lg text-blue-800">{t.benefits.items[0].description}</p>
            </div>
            <div className="text-center space-y-8">
              <div className="flex justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#1e40af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ filter: 'drop-shadow(0 0 8px rgba(30, 64, 175, 0.3))' }}>
                  <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-blue-900 mb-4">{t.benefits.items[1].title}</h3>
              <p className="text-lg text-blue-800">{t.benefits.items[1].description}</p>
            </div>
            <div className="text-center space-y-8">
              <div className="flex justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#1e40af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/>
                  <polyline points="16 7 22 7 22 13"/>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-blue-900 mb-4">{t.benefits.items[2].title}</h3>
              <p className="text-lg text-blue-800">{t.benefits.items[2].description}</p>
            </div>
          </div>
          <div className="text-center mt-16">
            <Button 
              size="lg" 
              onClick={() => {
                const agentsSection = document.getElementById('agents-section');
                agentsSection?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-maia-blue hover:bg-maia-blue-dark text-white px-8 py-4 text-xl font-semibold rounded-xl transition-all duration-300 hover:shadow-xl hover:scale-105"
            >
              {t.benefits.cta}
            </Button>
          </div>
        </div>
      </section>

      {/* Use Cases Section (formerly Agents) */}
      <section id="agents-section" className="py-20 px-6 bg-maia-gradient relative overflow-hidden">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-blue-900 mb-6">
            {t.agents.title}
          </h2>
          <p className="text-xl md:text-2xl text-blue-800 font-medium max-w-4xl mx-auto mb-16">
            {t.agents.subtitle}
          </p>

          <div className="grid md:grid-cols-2 gap-8 mt-8">
            {t.agents.useCases.map((useCase, index) => (
              <div key={index} className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-2xl p-8 text-left hover:bg-white/30 transition-all duration-300 hover:shadow-xl">
                <h3 className="text-2xl font-bold text-maia-blue mb-6">{useCase.title}</h3>
                
                <div className="mb-4">
                  <p className="text-sm font-semibold text-red-600 uppercase tracking-wider mb-2">{t.agents.problemLabel}</p>
                  <p className="text-gray-700 leading-relaxed">{useCase.problem}</p>
                </div>
                
                <div className="mb-6">
                  <p className="text-sm font-semibold text-blue-900 uppercase tracking-wider mb-2">{t.agents.solutionLabel}</p>
                  <p className="text-gray-700 leading-relaxed">{useCase.solution}</p>
                </div>

                <div className="border-t border-white/30 pt-4">
                  <p className="text-sm font-semibold text-blue-900 uppercase tracking-wider mb-3">{t.agents.kpisLabel}</p>
                  <div className="flex flex-wrap gap-2">
                    {useCase.kpis.map((kpi, kpiIndex) => (
                      <Badge key={kpiIndex} className="bg-maia-blue/10 text-maia-blue border-maia-blue/20 hover:bg-maia-blue/20">
                        {kpi}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trading Showcase Section */}
      <TradingShowcase />

      {/* How We Work Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-blue-900 mb-6">
              {t.howWeWork.title}
            </h2>
            <p className="text-xl md:text-2xl text-blue-800 font-medium max-w-4xl mx-auto">
              {t.howWeWork.subtitle}
            </p>
          </div>

          {/* Timeline */}
          <div className="grid md:grid-cols-4 gap-8">
            {t.howWeWork.steps.map((step, index) => (
              <div key={index} className="relative text-center">
                {/* Connector line (hidden on mobile, visible on desktop) */}
                {index < t.howWeWork.steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[calc(50%+2rem)] right-[calc(-50%+2rem)] h-0.5 bg-maia-blue/20"></div>
                )}
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 bg-maia-blue text-white rounded-full flex items-center justify-center mb-4 relative z-10 shadow-lg">
                    {stepIcons[index]}
                  </div>
                  <span className="text-sm font-bold text-maia-blue mb-2">0{index + 1}</span>
                  <h3 className="text-lg font-bold text-blue-900 mb-2">{step.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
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

      {/* Integrations Section */}
      <section id="integrations-section" className="py-20 px-6 bg-maia-gradient">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-maia-blue mb-6">
            {t.integrations.title}
          </h2>
          <p className="text-xl md:text-2xl text-gray-700 font-medium max-w-4xl mx-auto mb-16">
            {t.integrations.subtitle}
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
            {[
              { icon: googleDriveIcon, name: 'Google Drive' },
              { icon: excelIcon, name: 'Excel' },
              { icon: '/images/slack-logo.png', name: 'Slack' },
              { icon: '/images/salesforce-logo.png', name: 'Salesforce' },
              { icon: '/images/notion-logo.png', name: 'Notion' },
              { icon: '/images/shopify-logo.png', name: 'Shopify' },
              { icon: '/images/zapier-logo.png', name: 'Zapier' },
              { icon: '/images/gmail-logo.png', name: 'Gmail' },
              { icon: '/images/wordpress-logo.png', name: 'WordPress' },
              { icon: '/images/trello-logo.png', name: 'Trello' },
              { icon: '/images/hubspot-logo.png', name: 'HubSpot' },
              { icon: '/images/asana-logo.png', name: 'Asana' },
            ].map((tool, index) => (
              <div key={index} className="flex flex-col items-center justify-center p-8 bg-white rounded-xl hover:bg-white/80 transition-all duration-300 hover:shadow-xl border border-gray-200">
                <img src={tool.icon} alt={tool.name} className="w-24 h-24 object-contain mb-4" />
                <span className="text-gray-800 font-semibold text-base">{tool.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-20 px-6 bg-maia-gradient">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-maia-blue mb-6">
              {t.blog.title}
            </h2>
            <p className="text-xl md:text-2xl text-gray-700 font-medium max-w-4xl mx-auto">
              {t.blog.subtitle}
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {blogArticles?.slice(0, 3).map((article) => (
              <Link key={article.slug} to={`/blog/${article.slug}`}>
                <article className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                  <div className="h-48 overflow-hidden">
                    <img src={article.image_url || '/placeholder.svg'} alt={language === 'es' ? article.title_es : article.title_en} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" loading="lazy" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-maia-blue mb-3">{language === 'es' ? article.title_es : article.title_en}</h3>
                    <p className="text-gray-600 mb-4">{language === 'es' ? article.excerpt_es : article.excerpt_en}</p>
                    <span className="text-maia-blue font-semibold">
                      {t.blog.cta} →
                    </span>
                  </div>
                </article>
              </Link>
            ))}
          </div>
          <div className="text-center">
            <Link to="/blog">
              <Button size="lg" className="bg-maia-blue hover:bg-maia-blue-dark text-white px-8 py-4 text-xl font-semibold rounded-xl">
                {t.blog.ctaAll}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-maia-blue mb-6">
              {t.testimonials.title}
            </h2>
            <p className="text-xl md:text-2xl text-gray-700 font-medium">
              {t.testimonials.subtitle}
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {t.testimonials.items.map((testimonial, index) => (
              <div key={index} className="bg-maia-gradient rounded-2xl p-8 shadow-lg">
                <p className="text-gray-700 text-lg mb-6 italic">"{testimonial.quote}"</p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-maia-blue text-white rounded-full flex items-center justify-center font-bold mr-4">
                    {testimonial.initials}
                  </div>
                  <div>
                    <p className="font-bold text-maia-blue">{testimonial.author}</p>
                    <p className="text-gray-600 text-sm">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center">
            <h3 className="text-2xl font-bold text-maia-blue mb-6">{t.testimonials.cta}</h3>
            <Link to="/contacto">
              <Button size="lg" className="bg-maia-blue hover:bg-maia-blue-dark text-white px-8 py-4 text-xl font-semibold rounded-xl">
                {t.testimonials.ctaButton}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA FOMO Section */}
      <section className="py-20 px-6 bg-blue-950">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            {t.ctaFomo.title}
          </h2>
          <p className="text-xl md:text-2xl text-blue-200 font-medium mb-10">
            {t.ctaFomo.subtitle}
          </p>
          <Link to="/contacto">
            <Button 
              size="lg" 
              className="bg-white text-blue-950 hover:bg-blue-100 px-10 py-5 text-xl font-bold rounded-xl transition-all duration-300 hover:shadow-xl hover:scale-105"
            >
              {t.ctaFomo.cta}
            </Button>
          </Link>
          <p className="text-blue-300/70 text-sm mt-6">
            {t.ctaFomo.phoneLabel}{" "}
            <a
              href="tel:+34659597995"
              className="text-white font-semibold hover:underline transition-colors"
            >
              {t.ctaFomo.phone}
            </a>
            {" | "}
            <a
              href="https://wa.me/34659597995"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white font-semibold hover:underline transition-colors"
            >
              {t.ctaFomo.whatsapp}
            </a>
          </p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-6 bg-maia-gradient">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-maia-blue mb-12 text-center">
            {t.faq.title}
          </h2>
          <Accordion type="single" collapsible className="space-y-4">
            {t.faq.questions.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="bg-white rounded-xl border-none shadow-md overflow-hidden">
                <AccordionTrigger className="px-6 py-4 text-left text-lg font-semibold text-maia-blue hover:no-underline hover:bg-maia-blue/5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-4 text-gray-700">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
