import { useLanguage } from "@/contexts/LanguageContext";
import { es } from "@/translations/es";
import { en } from "@/translations/en";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const PrivacyPolicy = () => {
  const { language } = useLanguage();
  const t = language === 'es' ? es : en;

  return (
    <div className="min-h-screen bg-maia-gradient">
      <div className="max-w-4xl mx-auto px-6 py-20">
        <Link to="/">
          <Button variant="ghost" className="mb-8 text-maia-blue hover:text-maia-blue-dark">
            <ArrowLeft className="mr-2 h-4 w-4" />
            {t.privacy.back}
          </Button>
        </Link>

        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <h1 className="text-4xl md:text-5xl font-bold text-maia-blue mb-8">
            {t.privacy.title}
          </h1>

          <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
            <p className="text-xl leading-relaxed">
              {t.privacy.intro}
            </p>

            <section>
              <h2 className="text-2xl font-bold text-maia-blue mt-8 mb-4">
                {t.privacy.sections.responsible.title}
              </h2>
              <p className="whitespace-pre-line">{t.privacy.sections.responsible.content}</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-maia-blue mt-8 mb-4">
                {t.privacy.sections.dataCollected.title}
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                {t.privacy.sections.dataCollected.items.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-maia-blue mt-8 mb-4">
                {t.privacy.sections.purpose.title}
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                {t.privacy.sections.purpose.items.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-maia-blue mt-8 mb-4">
                {t.privacy.sections.retention.title}
              </h2>
              <p>{t.privacy.sections.retention.content}</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-maia-blue mt-8 mb-4">
                {t.privacy.sections.legitimation.title}
              </h2>
              <p>{t.privacy.sections.legitimation.content}</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-maia-blue mt-8 mb-4">
                {t.privacy.sections.recipients.title}
              </h2>
              <p>{t.privacy.sections.recipients.content}</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-maia-blue mt-8 mb-4">
                {t.privacy.sections.rights.title}
              </h2>
              <p className="whitespace-pre-line">{t.privacy.sections.rights.content}</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-maia-blue mt-8 mb-4">
                {t.privacy.sections.security.title}
              </h2>
              <p>{t.privacy.sections.security.content}</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-maia-blue mt-8 mb-4">
                {t.privacy.sections.modifications.title}
              </h2>
              <p>{t.privacy.sections.modifications.content}</p>
            </section>

            <p className="text-sm text-gray-600 mt-8 pt-8 border-t border-gray-200">
              {t.privacy.lastUpdated}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
