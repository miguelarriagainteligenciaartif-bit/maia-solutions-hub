import { useParams, Link, Navigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { es } from '@/translations/es';
import { en } from '@/translations/en';
import { LanguageSelector } from '@/components/LanguageSelector';
import Footer from '@/components/Footer';
import RealCasesLink from '@/components/RealCasesLink';
import { useBlogArticle, useBlogArticles } from '@/hooks/useBlogArticles';
import { ArrowLeft } from 'lucide-react';

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const { language } = useLanguage();
  const t = language === 'es' ? es : en;

  const { data: article, isLoading, error } = useBlogArticle(slug);
  const { data: allArticles } = useBlogArticles();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="animate-pulse text-maia-blue text-xl">
          {language === 'es' ? 'Cargando artículo...' : 'Loading article...'}
        </div>
      </div>
    );
  }

  if (error || !article) return <Navigate to="/blog" replace />;

  const relatedArticles = allArticles?.filter((a) => a.slug !== slug).slice(0, 3) || [];

  const content = language === 'es' ? article.content_es : article.content_en;
  const title = language === 'es' ? article.title_es : article.title_en;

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
            <Link to="/blog">
              <Button variant="ghost" size="sm" className="text-maia-blue">
                <ArrowLeft className="w-4 h-4 mr-1" />
                Blog
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Image */}
      <div className="w-full h-64 md:h-96 overflow-hidden">
        <img
          src={article.image_url || '/placeholder.svg'}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Article Content */}
      <article className="max-w-3xl mx-auto px-6 py-12">
        <div className="mb-8">
          <p className="text-sm text-gray-500 mb-3">
            {new Date(article.date).toLocaleDateString(language === 'es' ? 'es-ES' : 'en-US', {
              year: 'numeric', month: 'long', day: 'numeric'
            })}
            {' · '}
            {article.author}
          </p>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-blue-900 leading-tight">
            {title}
          </h1>
        </div>

        <div className="prose prose-lg max-w-none">
          {content.map((paragraph, index) => (
            <p key={index} className="text-gray-700 leading-relaxed mb-6 text-lg">
              {paragraph}
            </p>
          ))}
        </div>

        {/* CTA inline */}
        <div className="mt-12 p-8 bg-maia-gradient rounded-2xl text-center">
          <h3 className="text-2xl font-bold text-blue-900 mb-4">
            {t.testimonials.cta}
          </h3>
          <Link to="/contacto">
            <Button size="lg" className="bg-maia-blue hover:bg-maia-blue-dark text-white px-8 py-4 text-lg font-semibold rounded-xl">
              {t.testimonials.ctaButton}
            </Button>
          </Link>
        </div>
      </article>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="py-16 px-6 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl font-bold text-blue-900 mb-8 text-center">
              {language === 'es' ? 'Artículos relacionados' : 'Related articles'}
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {relatedArticles.map((related) => (
                <Link key={related.slug} to={`/blog/${related.slug}`} className="group">
                  <article className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group-hover:-translate-y-1">
                    <div className="h-44 overflow-hidden">
                      <img
                        src={related.image_url || '/placeholder.svg'}
                        alt={language === 'es' ? related.title_es : related.title_en}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="text-lg font-bold text-maia-blue mb-2 line-clamp-2">
                        {language === 'es' ? related.title_es : related.title_en}
                      </h3>
                      <span className="text-maia-blue text-sm font-semibold group-hover:underline">
                        {t.blog.cta} →
                      </span>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
};

export default BlogPost;
