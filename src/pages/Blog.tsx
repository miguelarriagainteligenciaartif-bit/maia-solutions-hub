import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { es } from '@/translations/es';
import { en } from '@/translations/en';
import { LanguageSelector } from '@/components/LanguageSelector';
import Footer from '@/components/Footer';
import RealCasesLink from '@/components/RealCasesLink';
import { useBlogArticles } from '@/hooks/useBlogArticles';
import { ArrowLeft } from 'lucide-react';

const Blog = () => {
  const { language } = useLanguage();
  const t = language === 'es' ? es : en;
  const { data: articles, isLoading } = useBlogArticles();

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <img
              src="/lovable-uploads/5950e532-4893-4880-bdb6-83898f6cb1e2.png"
              alt="MAIA Logo"
              className="w-12 h-12 sm:w-16 sm:h-16 object-contain"
            />
            <span className="text-xl font-bold text-maia-blue">MAIA</span>
          </Link>
          <div className="flex items-center justify-end flex-wrap gap-2 sm:gap-4">
            <RealCasesLink />
            <LanguageSelector />
            <Link to="/">
              <Button variant="ghost" size="sm" className="text-maia-blue">
                <ArrowLeft className="w-4 h-4 mr-1" />
                {language === 'es' ? 'Inicio' : 'Home'}
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="py-16 px-6 bg-maia-gradient">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">
            {t.blog.title}
          </h1>
          <p className="text-xl text-blue-800 max-w-3xl mx-auto">
            {t.blog.subtitle}
          </p>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 animate-pulse">
                  <div className="h-52 bg-gray-200" />
                  <div className="p-6 space-y-3">
                    <div className="h-4 bg-gray-200 rounded w-1/3" />
                    <div className="h-6 bg-gray-200 rounded" />
                    <div className="h-4 bg-gray-200 rounded w-2/3" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {articles?.map((article) => (
                <Link key={article.slug} to={`/blog/${article.slug}`} className="group">
                  <article className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group-hover:-translate-y-2 border border-gray-100">
                    <div className="h-52 overflow-hidden">
                      <img
                        src={article.image_url || '/placeholder.svg'}
                        alt={language === 'es' ? article.title_es : article.title_en}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-6">
                      <p className="text-sm text-gray-500 mb-2">
                        {new Date(article.date).toLocaleDateString(language === 'es' ? 'es-ES' : 'en-US', {
                          year: 'numeric', month: 'long', day: 'numeric'
                        })}
                      </p>
                      <h2 className="text-xl font-bold text-maia-blue mb-3 group-hover:text-maia-blue-dark transition-colors">
                        {language === 'es' ? article.title_es : article.title_en}
                      </h2>
                      <p className="text-gray-600 mb-4 line-clamp-3">
                        {language === 'es' ? article.excerpt_es : article.excerpt_en}
                      </p>
                      <span className="text-maia-blue font-semibold text-sm group-hover:underline">
                        {t.blog.cta} →
                      </span>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-6 bg-blue-950">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            {t.ctaFomo.title}
          </h2>
          <p className="text-xl text-blue-200 mb-8">{t.ctaFomo.subtitle}</p>
          <Link to="/contacto">
            <Button size="lg" className="bg-white text-blue-950 hover:bg-blue-100 px-8 py-4 text-lg font-bold rounded-xl">
              {t.ctaFomo.cta}
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Blog;
