import { Button } from '@/components/ui/button';
import { Clock, Zap, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import RealCasesLink from '@/components/RealCasesLink';

const BeneficiosMaia = () => {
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
      <header className="fixed top-0 left-0 right-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/">
              <img
                src="/lovable-uploads/5950e532-4893-4880-bdb6-83898f6cb1e2.png"
                alt="MAIA Logo"
                className="w-64 h-64 object-contain drop-shadow-lg"
                style={{ filter: 'drop-shadow(0 0 8px rgba(255, 255, 255, 0.3))' }}
              />
            </Link>
          </div>

          {/* CTA Button */}
          <div className="flex flex-col items-end gap-2 sm:flex-row sm:items-center sm:gap-4">
          <RealCasesLink />
          <Link to="/contacto">
            <Button className="bg-maia-blue hover:bg-maia-blue-dark text-white px-6 py-2 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg">
              Solicita tu demo gratuita
            </Button>
          </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <section className="pt-80 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Title Section */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-maia-blue mb-6">
              Beneficios de MAIA
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 font-medium max-w-4xl mx-auto">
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
                  color="#007BFF" 
                  strokeWidth={2}
                  fill="none"
                />
              </div>
              <h3 className="text-2xl font-bold text-maia-blue mb-4">
                Disponible 24/7
              </h3>
              <p className="text-lg text-gray-700">
                Siempre operativo en todos los canales, sin interrupciones.
              </p>
            </div>

            {/* Benefit 2 */}
            <div className="text-center space-y-8">
              <div className="flex justify-center mb-6">
                <Zap 
                  className="w-16 h-16" 
                  color="#007BFF" 
                  strokeWidth={2}
                  fill="none"
                  style={{ filter: 'drop-shadow(0 0 8px rgba(0, 123, 255, 0.3))' }}
                />
              </div>
              <h3 className="text-2xl font-bold text-maia-blue mb-4">
                Ejecución instantánea
              </h3>
              <p className="text-lg text-gray-700">
                Automatiza tareas repetitivas con rapidez y precisión.
              </p>
            </div>

            {/* Benefit 3 */}
            <div className="text-center space-y-8">
              <div className="flex justify-center mb-6">
                <TrendingUp 
                  className="w-16 h-16" 
                  color="#007BFF" 
                  strokeWidth={2}
                  fill="none"
                />
              </div>
              <h3 className="text-2xl font-bold text-maia-blue mb-4">
                Escalabilidad global
              </h3>
              <p className="text-lg text-gray-700">
                Se adapta a tu negocio y crece contigo sin fricciones.
              </p>
            </div>
          </div>

          {/* Back to MAIA Button */}
          <div className="text-center mt-16">
            <Link to="/">
              <Button 
                size="lg" 
                className="bg-maia-blue hover:bg-maia-blue-dark text-white px-8 py-4 text-xl font-semibold rounded-xl transition-all duration-300 hover:shadow-xl hover:scale-105"
              >
                Volver a MAIA
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BeneficiosMaia;