import { useParams, Link } from "react-router-dom";
import Seo from "../components/Seo.jsx";

const projectsContent = {
  ro: {
    title: "Proiecte",
    intro:
      "Aici prind formă proiectele Asociației Midaway: inițiative editoriale, culturale și interculturale care duc poveștile mai departe.",

    projectLabel: "Proiect în prim-plan",
    projectTitle: "Condei de Midaway",
    projectSlogan: "12 luni. 6 teme. O antologie.",

    projectText:
      "Un program de creație literară dedicat celor care au o poveste de spus. Șase concursuri literare, șase teme diferite și perspectiva publicării unei antologii.",

    projectEdition: "Ediția I – Un Crăciun care schimbă ceva",
    projectDates: "1–21 decembrie 2026 · Participare gratuită",

    cta: "Descoperă concursul",
  },

  en: {
    title: "Projects",
    intro:
      "This is where Midaway Association projects take shape: editorial, cultural, and intercultural initiatives designed to carry stories further.",

    projectLabel: "Featured project",
    projectTitle: "Condei de Midaway",
    projectSlogan: "12 months. 6 themes. One anthology.",

    projectText:
      "A creative writing programme for those who have a story to tell. Six literary competitions, six different themes, and the prospect of publishing an anthology.",

    projectEdition: "Edition I – A Christmas That Changes Something",
    projectDates:
      "1–21 December 2026 · Free entry · Romanian-language submissions",

    cta: "Discover the competition",
  },
};

function ProjectsPage() {
  const { lang = "ro" } = useParams();
  const t = projectsContent[lang] || projectsContent.ro;

  return (
    <>
      <Seo
        lang={lang}
        path="/proiecte"
        title={
          lang === "ro"
            ? "Proiecte | Asociația Midaway"
            : "Projects | Midaway Association"
        }
        description={
          lang === "ro"
            ? "Descoperă proiectele Asociației Midaway: inițiative literare, editoriale, culturale și interculturale."
            : "Discover Midaway Association's literary, editorial, cultural and intercultural initiatives."
        }
      />

      <section className="section projects-intro">
        <h1 className="page-title">{t.title}</h1>

        <p className="page-intro">{t.intro}</p>
      </section>

      <section className="section section-soft project-card">
        <p className="project-label">{t.projectLabel}</p>

        <h2>{t.projectTitle}</h2>

        <p className="section-slogan">{t.projectSlogan}</p>

        <p>{t.projectText}</p>

        <h3>{t.projectEdition}</h3>

        <p>{t.projectDates}</p>

        <Link
  to={`/${lang}/${lang === "ro" ? "proiecte" : "projects"}/condei-de-midaway`}
  className="primary-button"
>
  {t.cta}
</Link>
      </section>
    </>
  );
}

export default ProjectsPage;