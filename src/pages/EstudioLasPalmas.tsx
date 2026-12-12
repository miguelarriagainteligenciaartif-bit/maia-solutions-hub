import { useEffect } from "react";
import { Download, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const pdfUrl = "/estudios/estudio-sector-las-palmas-2026-12-12.pdf";
const pageTitle = "Estudio sobre atención al cliente en inmobiliarias y clínicas de Las Palmas — MAIA-LLC";
const pageDescription = "Estudio sectorial de MAIA-LLC sobre atención al cliente, respuesta a consultas y gestión de citas en inmobiliarias y clínicas de Las Palmas de Gran Canaria, basado en ~1.000 reseñas públicas de Google Maps recogidas el 12 de diciembre de 2026.";

const keyData = [
  { value: "11 de 14", detail: "agencias inmobiliarias analizadas con reseñas por consultas o visitas sin respuesta." },
  { value: "21 de 128", detail: "reseñas negativas de inmobiliarias que citan de forma explícita la falta de respuesta." },
  { value: "169", detail: "reseñas negativas de clínicas dentales y estéticas analizadas: el foco está en la gestión de citas y presupuestos, no en el trato médico." },
  { value: "75 %", detail: "de las reseñas negativas reciben respuesta de las clínicas, frente al 15–30 % de otros sectores locales." },
];

export default function EstudioLasPalmas() {
  useEffect(() => {
    const previousTitle = document.title;
    const existingDescription = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const previousDescription = existingDescription?.getAttribute("content");
    const description = existingDescription ?? document.createElement("meta");
    description.name = "description";
    description.content = pageDescription;
    if (!existingDescription) document.head.appendChild(description);
    document.title = pageTitle;

    return () => {
      document.title = previousTitle;
      if (!existingDescription) description.remove();
      else if (previousDescription === null || previousDescription === undefined) description.removeAttribute("content");
      else description.content = previousDescription;
    };
  }, []);

  return (
    <main className="estudio-las-palmas" lang="es">
      <style>{`
        .estudio-las-palmas {
          --study-navy: 209.03 58.49% 10.39%;
          --study-cyan: 197.8807947 64.806867% 54.31372549%;
          --study-paper: 0 0% 100%;
          --study-ink: 209.03 58.49% 10.39%;
          --study-muted: 210 15% 35%;
          --study-line: 210 20% 86%;
          --study-tint: 200 30% 97%;
          min-height: 100vh;
          background: hsl(var(--study-paper));
          color: hsl(var(--study-ink));
          font-family: Calibri, Carlito, sans-serif;
          font-size: 18px;
          line-height: 1.6;
          letter-spacing: 0;
        }
        .estudio-las-palmas h1, .estudio-las-palmas h2, .estudio-las-palmas .study-value {
          font-family: Cambria, Georgia, serif;
          letter-spacing: 0;
        }
        .estudio-las-palmas .study-container { width: min(1120px, calc(100% - 48px)); margin-inline: auto; }
        .estudio-las-palmas .study-header { background: hsl(var(--study-navy)); color: hsl(var(--study-paper)); padding: 64px 0; border-bottom: 4px solid hsl(var(--study-cyan)); }
        .estudio-las-palmas .study-label { color: hsl(var(--study-cyan)); font-size: 13px; font-weight: 700; margin-bottom: 24px; }
        .estudio-las-palmas h1 { max-width: 960px; font-size: 48px; line-height: 1.15; font-weight: 700; margin-bottom: 24px; }
        .estudio-las-palmas .study-subtitle { max-width: 850px; font-size: 20px; margin-bottom: 32px; }
        .estudio-las-palmas .study-actions { display: flex; flex-wrap: wrap; gap: 12px; }
        .estudio-las-palmas .study-download, .estudio-las-palmas .study-open { min-height: 48px; height: auto; padding: 12px 20px; font-size: 16px; white-space: normal; text-align: center; }
        .estudio-las-palmas .study-download { background: hsl(var(--study-cyan)); color: hsl(var(--study-navy)); font-weight: 700; }
        .estudio-las-palmas .study-download:hover { background: hsl(var(--study-paper)); }
        .estudio-las-palmas .study-open { background: transparent; color: hsl(var(--study-paper)); border: 1px solid hsl(var(--study-cyan)); }
        .estudio-las-palmas .study-open:hover { background: hsl(var(--study-paper) / 0.1); }
        .estudio-las-palmas .study-download:focus-visible, .estudio-las-palmas .study-open:focus-visible { outline: 3px solid hsl(var(--study-cyan)); outline-offset: 4px; box-shadow: none; }
        .estudio-las-palmas .study-section { padding: 48px 0; }
        .estudio-las-palmas h2 { font-size: 30px; line-height: 1.25; font-weight: 700; margin-bottom: 24px; }
        .estudio-las-palmas .study-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; }
        .estudio-las-palmas .study-card { background: hsl(var(--study-tint)); border: 1px solid hsl(var(--study-line)); border-top: 3px solid hsl(var(--study-cyan)); border-radius: 6px; padding: 24px 20px; }
        .estudio-las-palmas .study-value { font-size: 36px; line-height: 1.2; font-weight: 700; margin-bottom: 16px; }
        .estudio-las-palmas .study-card p { font-size: 17px; }
        .estudio-las-palmas .study-methodology { margin-top: 32px; color: hsl(var(--study-muted)); max-width: 960px; }
        .estudio-las-palmas .study-viewer { border-top: 1px solid hsl(var(--study-line)); padding-bottom: 48px; }
        .estudio-las-palmas iframe { display: block; width: 100%; height: 80vh; border: 1px solid hsl(var(--study-line)); background: hsl(var(--study-tint)); }
        .estudio-las-palmas .study-fallback { margin-top: 16px; }
        .estudio-las-palmas .study-fallback a, .estudio-las-palmas .study-footer a { color: hsl(var(--study-ink)); text-decoration: underline; text-underline-offset: 4px; }
        .estudio-las-palmas .study-footer { border-top: 1px solid hsl(var(--study-line)); padding: 28px 0; font-size: 16px; }
        @media (max-width: 900px) {
          .estudio-las-palmas .study-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .estudio-las-palmas h1 { font-size: 40px; }
        }
        @media (max-width: 540px) {
          .estudio-las-palmas .study-container { width: calc(100% - 32px); }
          .estudio-las-palmas .study-header { padding: 40px 0; }
          .estudio-las-palmas h1 { font-size: 32px; }
          .estudio-las-palmas h2 { font-size: 26px; }
          .estudio-las-palmas .study-subtitle { font-size: 18px; }
          .estudio-las-palmas .study-grid { grid-template-columns: minmax(0, 1fr); }
          .estudio-las-palmas .study-actions > a { width: 100%; }
          .estudio-las-palmas .study-section { padding: 32px 0; }
        }
      `}</style>

      <header className="study-header">
        <div className="study-container">
          <p className="study-label">ESTUDIO SECTORIAL · DICIEMBRE 2026</p>
          <h1>Estudio sobre atención al cliente en inmobiliarias y clínicas de Las Palmas</h1>
          <p className="study-subtitle">Lo que muestran ~1.000 reseñas públicas de Google Maps sobre atención al cliente, respuesta a consultas y gestión de citas en Las Palmas de Gran Canaria (12 de diciembre de 2026).</p>
          <div className="study-actions">
            <Button asChild className="study-download">
              <a href={pdfUrl} download><Download aria-hidden="true" />Descargar PDF</a>
            </Button>
            <Button asChild variant="outline" className="study-open">
              <a href={pdfUrl} target="_blank" rel="noopener"><ExternalLink aria-hidden="true" />Ver en el navegador</a>
            </Button>
          </div>
        </div>
      </header>

      <section className="study-section study-container" aria-labelledby="study-data-title">
        <h2 id="study-data-title">Datos clave (agregados del sector)</h2>
        <div className="study-grid">
          {keyData.map(({ value, detail }) => (
            <article className="study-card" key={value}>
              <div className="study-value">{value}</div>
              <p>{detail}</p>
            </article>
          ))}
        </div>
        <p className="study-methodology">Muestra de 84 negocios de Las Palmas de Gran Canaria y ~1.000 reseñas de Google Maps recogidas el 12 de diciembre de 2026, orientada deliberadamente a reseñas negativas para detectar patrones de fricción. Se han omitido todos los nombres de empresas locales, clientes y empleados.</p>
      </section>

      <section className="study-section study-viewer study-container" aria-labelledby="study-pdf-title">
        <h2 id="study-pdf-title">Estudio completo</h2>
        <iframe src={pdfUrl} title="Estudio sectorial MAIA-LLC Las Palmas" />
        <p className="study-fallback"><a href={pdfUrl} download>Descargar el estudio en PDF</a></p>
      </section>

      <footer className="study-footer">
        <p className="study-container">Miguel Ángel Arriaga Bringas · Gerente · MAIA-LLC · Las Palmas de Gran Canaria · <a href="tel:+34659597995">+34 659 597 995</a></p>
      </footer>
    </main>
  );
}