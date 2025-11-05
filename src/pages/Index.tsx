import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';
import aiAgentsImage from '@/assets/humans-ai-agents-collaboration.jpg';
import claraImage from '@/assets/agent-customer-service.jpg';
import diegoImage from '@/assets/agent-sales.jpg';
import martaImage from '@/assets/agent-appointments.jpg';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { es } from '@/translations/es';
import { en } from '@/translations/en';
import { LanguageSelector } from '@/components/LanguageSelector';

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
    <div className="min-h-screen bg-maia-gradient relative overflow-hidden">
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

          {/* Language Selector & CTA Button */}
          <div className="flex items-center gap-4">
            <LanguageSelector />
            <Link to="/contacto">
              <Button className="bg-maia-blue hover:bg-maia-blue-dark text-white px-6 py-2 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg">
                {t.header.cta}
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
            {/* Left Column - Text */}
            <div className="space-y-8 z-10 relative">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-maia-blue leading-tight">
                {t.hero.title}
              </h1>
              
              <p className="text-xl md:text-2xl text-gray-700 font-medium">
                {t.hero.subtitle}
              </p>

              {/* Benefits List */}
              <div className="space-y-4">
                {t.hero.benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-gray-700 text-lg">{benefit}</span>
                  </div>
                ))}
              </div>

              {/* Main CTA Buttons */}
              <div className="mt-12 flex flex-col sm:flex-row gap-4">
                <Link to="/beneficios">
                  <Button 
                    size="lg" 
                    className="bg-maia-blue hover:bg-maia-blue-dark text-white px-8 py-4 text-xl font-semibold rounded-xl transition-all duration-300 hover:shadow-xl hover:scale-105 w-full sm:w-auto"
                  >
                    {t.hero.ctaBenefits}
                  </Button>
                </Link>
                
                <Button 
                  size="lg" 
                  onClick={() => {
                    const agentsSection = document.getElementById('agents-section');
                    agentsSection?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  variant="outline"
                  className="border-2 border-maia-blue text-maia-blue hover:bg-maia-blue hover:text-white px-8 py-4 text-xl font-semibold rounded-xl transition-all duration-300 hover:shadow-xl hover:scale-105 w-full sm:w-auto"
                >
                  {t.hero.ctaAgents}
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

      {/* Agents Section */}
      <section id="agents-section" className="py-20 px-6 bg-maia-gradient relative overflow-hidden">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-maia-blue mb-6">
            {t.agents.title}
          </h2>
          <p className="text-xl md:text-2xl text-gray-700 font-medium max-w-4xl mx-auto mb-16">
            {t.agents.subtitle}
          </p>

          {/* Agents Cards */}
          <div className="grid md:grid-cols-3 gap-8 mt-16">
            {/* Clara - Customer Service */}
            <div className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-2xl p-8 text-left hover:bg-white/30 transition-all duration-300 hover:shadow-xl">
              <div className="w-full h-32 rounded-xl mb-6 overflow-hidden">
                <img src={claraImage} alt={`${t.agents.clara.name} - AI Customer Service Agent`} className="w-full h-full object-cover" />
              </div>
              <h3 className="text-2xl font-bold text-maia-blue mb-3">{t.agents.clara.name} — {t.agents.clara.role}</h3>
              <p className="text-red-600 font-semibold mb-4">
                {t.agents.clara.problem}
              </p>
              <p className="text-gray-700 leading-relaxed">
                <span className="font-semibold text-maia-blue">{language === 'es' ? 'Solución:' : 'Solution:'}</span> {t.agents.clara.solution}
              </p>
            </div>

            {/* Diego - Sales */}
            <div className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-2xl p-8 text-left hover:bg-white/30 transition-all duration-300 hover:shadow-xl">
              <div className="w-full h-32 rounded-xl mb-6 overflow-hidden">
                <img src={diegoImage} alt={`${t.agents.diego.name} - AI Sales Agent`} className="w-full h-full object-cover" />
              </div>
              <h3 className="text-2xl font-bold text-maia-blue mb-3">{t.agents.diego.name} — {t.agents.diego.role}</h3>
              <p className="text-red-600 font-semibold mb-4">
                {t.agents.diego.problem}
              </p>
              <p className="text-gray-700 leading-relaxed">
                <span className="font-semibold text-maia-blue">{language === 'es' ? 'Solución:' : 'Solution:'}</span> {t.agents.diego.solution}
              </p>
            </div>

            {/* Marta - Appointments */}
            <div className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-2xl p-8 text-left hover:bg-white/30 transition-all duration-300 hover:shadow-xl">
              <div className="w-full h-32 rounded-xl mb-6 overflow-hidden">
                <img src={martaImage} alt={`${t.agents.marta.name} - AI Appointments Agent`} className="w-full h-full object-cover" />
              </div>
              <h3 className="text-2xl font-bold text-maia-blue mb-3">{t.agents.marta.name} — {t.agents.marta.role}</h3>
              <p className="text-red-600 font-semibold mb-4">
                {t.agents.marta.problem}
              </p>
              <p className="text-gray-700 leading-relaxed">
                <span className="font-semibold text-maia-blue">{language === 'es' ? 'Solución:' : 'Solution:'}</span> {t.agents.marta.solution}
              </p>
            </div>
          </div>

          {/* CTA Button */}
          <div className="mt-12 text-center">
            <Button 
              size="lg" 
              onClick={() => setShowQuiz(!showQuiz)}
              className="bg-maia-blue hover:bg-maia-blue-dark text-white px-8 py-4 text-xl font-semibold rounded-xl transition-all duration-300 hover:shadow-xl hover:scale-105"
            >
              {showQuiz ? t.agents.hideQuiz : t.agents.ctaQuiz}
            </Button>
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
                      {t.quiz.previous}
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
                          <span className="font-medium">{t.quiz.completed.questionPrefix} {index + 1}:</span> {answer}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                    {t.quiz.completed.note}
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
    </div>
  );
};

export default Index;