import { Button } from '@/components/ui/button';
import { Check, ChevronDown } from 'lucide-react';
import aiAgentsImage from '@/assets/humans-ai-agents-collaboration.jpg';
import claraImage from '@/assets/agent-customer-service.jpg';
import diegoImage from '@/assets/agent-sales.jpg';
import martaImage from '@/assets/agent-appointments.jpg';
import googleDriveIcon from '@/assets/google-drive.png';
import excelIcon from '@/assets/microsoft-excel.png';
import blogImage1 from '@/assets/blog-ai-agents-coordination.jpg';
import blogImage2 from '@/assets/blog-ai-sales-transformation.jpg';
import blogImage3 from '@/assets/blog-excel-to-ai.jpg';
import blogImage4 from '@/assets/blog-ai-finance.jpg';
import blogImage5 from '@/assets/blog-smart-restaurant.jpg';
import blogImage6 from '@/assets/blog-ai-education.jpg';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { es } from '@/translations/es';
import { en } from '@/translations/en';
import { LanguageSelector } from '@/components/LanguageSelector';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import Footer from '@/components/Footer';

const Index = () => {
  const { language } = useLanguage();
  const t = language === 'es' ? es : en;
  
  const [isScrolled, setIsScrolled] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);

  const agents = {
    clara: { name: t.agents.clara.name, role: t.agents.clara.role, image: claraImage },
    diego: { name: t.agents.diego.name, role: t.agents.diego.role, image: diegoImage },
    marta: { name: t.agents.marta.name, role: t.agents.marta.role, image: martaImage }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAnswerSelect = (option: any) => {
    const newAnswers = [...answers, option.value];
    setAnswers(newAnswers);
    
    if (currentStep < t.quiz.questions.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const getRecommendedAgent = () => {
    const agentCounts = answers.reduce((acc, agent) => {
      acc[agent] = (acc[agent] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    
    return Object.keys(agentCounts).reduce((a, b) => 
      agentCounts[a] > agentCounts[b] ? a : b
    );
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
          ? 'bg-white/90 backdrop-blur-md shadow-lg' 
          : 'bg-white/50 backdrop-blur-sm'
      }`}>
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2 sm:py-3 md:py-4 flex items-center justify-between">
          {/* Logo - Hidden on mobile, smaller on tablet */}
          <div className="hidden sm:flex items-center flex-shrink-0">
            <img
              src="/lovable-uploads/5950e532-4893-4880-bdb6-83898f6cb1e2.png"
              alt="MAIA Logo"
              className="w-24 h-24 md:w-32 md:h-32 lg:w-48 lg:h-48 object-contain drop-shadow-lg animate-spin-slow"
              style={{ filter: 'drop-shadow(0 0 8px rgba(255, 255, 255, 0.3))' }}
            />
          </div>

          {/* Language Selector and CTA Button */}
          <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0 w-full sm:w-auto justify-end">
            <LanguageSelector />
            <Link to="/contacto" className="hidden sm:block">
              <Button className="bg-maia-blue hover:bg-maia-blue-dark text-white px-4 sm:px-6 py-2 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg text-sm sm:text-base">
                {t.header.cta}
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-20 sm:pt-32 lg:pt-40 pb-8 sm:pb-20 px-3 sm:px-6 bg-maia-gradient relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-6 sm:gap-12 items-center min-h-[70vh] sm:min-h-[80vh]">
            {/* Left Column - Text */}
            <div className="space-y-4 sm:space-y-8 z-10 relative">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-blue-900 leading-tight">
                {t.hero.title}
              </h1>
              
              <p className="text-lg sm:text-xl md:text-2xl text-blue-800 font-medium">
                {t.hero.subtitle}
              </p>

              {/* Benefits List */}
              <div className="space-y-3 sm:space-y-4">
                {t.hero.benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-2 sm:space-x-3">
                    <div className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <Check className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                    </div>
                    <span className="text-blue-800 text-sm sm:text-lg">{benefit}</span>
                  </div>
                ))}
              </div>

              {/* Main CTA Buttons */}
              <div className="mt-6 sm:mt-12">
                <Button 
                  size="lg" 
                  onClick={() => {
                    const benefitsSection = document.getElementById('benefits-section');
                    benefitsSection?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="bg-maia-blue hover:bg-maia-blue-dark text-white px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-xl font-semibold rounded-xl transition-all duration-300 hover:shadow-xl hover:scale-105 w-full sm:w-auto min-h-[44px]"
                >
                  {t.hero.ctaBenefits}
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

      {/* Benefits Section */}
      <section id="benefits-section" className="py-12 sm:py-20 px-4 sm:px-6 bg-maia-gradient relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-blue-900 mb-4 sm:mb-6">
              {t.benefits.title}
            </h2>
            <p className="text-lg sm:text-xl md:text-2xl text-blue-800 font-medium max-w-4xl mx-auto">
              {t.benefits.subtitle}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 lg:gap-12">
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

      {/* Agents Section */}
      <section id="agents-section" className="py-12 sm:py-20 px-4 sm:px-6 bg-maia-gradient relative overflow-hidden">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-blue-900 mb-4 sm:mb-6">
            {t.agents.title}
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl text-blue-800 font-medium max-w-4xl mx-auto mb-12 sm:mb-16">
            {t.agents.subtitle}
          </p>

          {/* Agents Cards */}
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 mt-8 sm:mt-16">
            {/* Clara - Customer Service */}
            <div className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-2xl p-8 text-left hover:bg-white/30 transition-all duration-300 hover:shadow-xl">
              <div className="w-full h-32 rounded-xl mb-6 overflow-hidden">
                <img src={claraImage} alt="Clara - AI Customer Service Agent" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-2xl font-bold text-maia-blue mb-3">{t.agents.clara.name} — {t.agents.clara.role}</h3>
              <p className="text-red-600 font-semibold mb-4">
                {t.agents.clara.problem}
              </p>
              <p className="text-gray-700 leading-relaxed mb-6">
                {t.agents.clara.solution}
              </p>
              
              <div className="border-t border-white/30 pt-6 mt-6">
                <p className="text-sm text-blue-800 mb-4">
                  Responde 2 preguntas rápidas y te recomendaremos el agente MAIA perfecto para tu negocio
                </p>
                <Button 
                  onClick={() => setShowQuiz(!showQuiz)}
                  className="w-full bg-maia-blue hover:bg-maia-blue-dark text-white px-6 py-3 rounded-xl transition-all duration-300 hover:shadow-lg"
                >
                  Descubre tu agente ideal
                  <ChevronRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Diego - Sales */}
            <div className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-2xl p-8 text-left hover:bg-white/30 transition-all duration-300 hover:shadow-xl">
              <div className="w-full h-32 rounded-xl mb-6 overflow-hidden">
                <img src={diegoImage} alt="Diego - AI Sales Agent" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-2xl font-bold text-maia-blue mb-3">{t.agents.diego.name} — {t.agents.diego.role}</h3>
              <p className="text-red-600 font-semibold mb-4">
                {t.agents.diego.problem}
              </p>
              <p className="text-gray-700 leading-relaxed mb-6">
                {t.agents.diego.solution}
              </p>
              
              <div className="border-t border-white/30 pt-6 mt-6">
                <p className="text-sm text-blue-800 mb-4">
                  Responde 2 preguntas rápidas y te recomendaremos el agente MAIA perfecto para tu negocio
                </p>
                <Button 
                  onClick={() => setShowQuiz(!showQuiz)}
                  className="w-full bg-maia-blue hover:bg-maia-blue-dark text-white px-6 py-3 rounded-xl transition-all duration-300 hover:shadow-lg"
                >
                  Descubre tu agente ideal
                  <ChevronRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Marta - Appointments */}
            <div className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-2xl p-8 text-left hover:bg-white/30 transition-all duration-300 hover:shadow-xl">
              <div className="w-full h-32 rounded-xl mb-6 overflow-hidden">
                <img src={martaImage} alt="Marta - AI Appointments Agent" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-2xl font-bold text-maia-blue mb-3">{t.agents.marta.name} — {t.agents.marta.role}</h3>
              <p className="text-red-600 font-semibold mb-4">
                {t.agents.marta.problem}
              </p>
              <p className="text-gray-700 leading-relaxed mb-6">
                {t.agents.marta.solution}
              </p>
              
              <div className="border-t border-white/30 pt-6 mt-6">
                <p className="text-sm text-blue-800 mb-4">
                  Responde 2 preguntas rápidas y te recomendaremos el agente MAIA perfecto para tu negocio
                </p>
                <Button 
                  onClick={() => setShowQuiz(!showQuiz)}
                  className="w-full bg-maia-blue hover:bg-maia-blue-dark text-white px-6 py-3 rounded-xl transition-all duration-300 hover:shadow-lg"
                >
                  Descubre tu agente ideal
                  <ChevronRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiz Section */}
      {showQuiz && (
        <section className="py-20 px-6 bg-white">
          <div className="max-w-4xl mx-auto">
            {answers.length < t.quiz.questions.length ? (
              <div className="text-center">
                <div className="mb-8">
                  <div className="flex justify-center mb-4">
                    <div className="bg-maia-blue/10 rounded-full px-4 py-2">
                      <span className="text-maia-blue font-semibold">
                        {t.quiz.questionLabel} {currentStep + 1} {t.quiz.of} {t.quiz.questions.length}
                      </span>
                    </div>
                  </div>
                  
                  <h3 className="text-2xl md:text-3xl font-bold text-maia-blue mb-8">
                    {t.quiz.questions[currentStep].question}
                  </h3>
                </div>

                <div className="space-y-4 max-w-2xl mx-auto">
                  {t.quiz.questions[currentStep].options.map((option, index) => (
                    <button
                      key={index}
                      onClick={() => handleAnswerSelect(option)}
                      className="w-full p-6 text-left bg-gray-50 hover:bg-maia-blue/10 rounded-xl border-2 border-transparent hover:border-maia-blue/20 transition-all duration-300 group"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-lg text-gray-700 group-hover:text-maia-blue font-medium">
                          {option.text}
                        </span>
                        <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-maia-blue" />
                      </div>
                    </button>
                  ))}
                </div>

                {currentStep > 0 && (
                  <div className="mt-8">
                    <Button
                      onClick={goBack}
                      variant="outline"
                      className="border-maia-blue text-maia-blue hover:bg-maia-blue hover:text-white"
                    >
                      <ChevronLeft className="w-4 h-4 mr-2" />
                      {t.quiz.back}
                    </Button>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center">
                <div className="bg-maia-blue/5 rounded-2xl p-8 mb-8">
                  <h3 className="text-3xl font-bold text-maia-blue mb-6">
                    {t.quiz.completed.title}
                  </h3>
                  
                  <p className="text-xl text-gray-700 mb-6">
                    {t.quiz.completed.thanks}
                  </p>
                  
                  <div className="bg-white rounded-xl p-6 mb-6 max-w-md mx-auto">
                    <h4 className="font-semibold text-maia-blue mb-4">{t.quiz.completed.answersTitle}</h4>
                    <div className="space-y-2 text-left">
                      {answers.map((answer, index) => (
                        <div key={index} className="text-gray-600">
                          <span className="font-medium">{t.quiz.questionLabel} {index + 1}:</span> {answer}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                    {t.quiz.completed.message}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/contacto">
                    <Button 
                      size="lg"
                      className="bg-maia-blue hover:bg-maia-blue-dark text-white px-8 py-3 rounded-xl font-semibold"
                    >
                      {t.quiz.completed.ctaDemo}
                    </Button>
                  </Link>
                  
                  <Button 
                    onClick={resetQuiz}
                    variant="outline"
                    size="lg"
                    className="border-maia-blue text-maia-blue hover:bg-maia-blue hover:text-white px-8 py-3 rounded-xl font-semibold"
                  >
                    {t.quiz.completed.ctaRepeat}
                  </Button>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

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
            {[blogImage1, blogImage2, blogImage3, blogImage4, blogImage5, blogImage6].map((image, index) => (
              <article key={index} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                <div className="h-48 overflow-hidden">
                  <img src={image} alt={t.blog.articles[index].title} className="w-full h-full object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-maia-blue mb-3">{t.blog.articles[index].title}</h3>
                  <p className="text-gray-600 mb-4">{t.blog.articles[index].description}</p>
                  <Button variant="outline" className="border-maia-blue text-maia-blue hover:bg-maia-blue hover:text-white">
                    {t.blog.cta}
                  </Button>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center">
            <Button size="lg" className="bg-maia-blue hover:bg-maia-blue-dark text-white px-8 py-4 text-xl font-semibold rounded-xl">
              {t.blog.ctaAll}
            </Button>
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
      
      {/* Floating Contact Button for Mobile */}
      <Link to="/contacto" className="sm:hidden fixed bottom-6 right-6 z-50">
        <Button className="bg-maia-blue hover:bg-maia-blue-dark text-white px-6 py-3 rounded-full font-semibold shadow-2xl transition-all duration-300 hover:shadow-xl hover:scale-105 min-h-[56px] min-w-[56px]">
          {t.header.cta}
        </Button>
      </Link>
    </div>
  );
};

export default Index;