import { useParams, Link } from "react-router-dom";
import Seo from "../components/Seo.jsx";
import "./CondeiPage.css";
import ContestCountdown from "../components/ContestCountdown.jsx";

const condeiContent = {
  ro: {
    label: "Un proiect cultural al Asociației Midaway",
    title: "Condei de Midaway",
    slogan: "12 luni. 6 teme. O antologie.",

    intro:
      "Un program de creație literară dedicat celor care au o poveste de spus, indiferent de experiența lor literară.",

    programmeText:
      "Pe parcursul a douăsprezece luni ne propunem să organizăm șase concursuri literare, fiecare cu o temă diferită, iar la final să realizăm o antologie care să reunească o selecție dintre creațiile primite.",

    editionLabel: "Ediția I",
    editionTitle: "Un Crăciun care schimbă ceva",
    dates: "1–21 decembrie 2026",

    themeText:
      "Vă invităm să scrieți o poveste originală, inspirată din realitate sau construită în întregime din imaginație, în care Crăciunul să joace un rol semnificativ în desfășurarea acțiunii.",

    themeSecond:
      "Nu căutăm neapărat povești despre un Crăciun perfect și nu impunem un final fericit.",

    freeEntry: "Participare gratuită",

    stats: [
      { value: "30", label: "Lucrări eligibile" },
      { value: "3", label: "Laureați maximum" },
      { value: "9", label: "Cărți oferite ca premii" },
    ],

    requirementsTitle: "Condiții de participare",

    requirements: [
      "Vârsta minimă: 18 ani.",
      "Limba română, cu diacritice.",
      "Proză scurtă: ficțiune sau nonficțiune narativă.",
      "Între 1.500 și 3.000 de cuvinte.",
      "O singură lucrare originală și nepublicată per participant.",
      "Document DOCX, Times New Roman, 12 puncte, spațiere 1,5.",
      "Manuscrisul trebuie să conțină titlul, numele autorului și textul creației.",
    ],

    aiTitle: "Creativitate și inteligență artificială",

    aiText:
      "Utilizarea inteligenței artificiale în procesul creativ este permisă în condițiile prevăzute de regulament. Autorii care folosesc AI pentru dezvoltarea textului vor transmite atât versiunea originală, cât și versiunea finală.",

    evaluationTitle: "Evaluarea lucrărilor",

    evaluationText:
      "Toate lucrările eligibile vor fi citite și evaluate personal de Mida Malena, autoare și fondatoare a Asociației Midaway. Selecția se va realiza pe baza valorii literare a creațiilor, fără voturi publice.",

    prizesTitle: "Premii",

    prizesText:
      "Fiecare laureat va primi trei cărți la alegere dintre titlurile disponibile în colecția Editurii Midaway și o diplomă digitală. Premiile vor fi acordate fără ierarhizarea laureaților.",

    shippingText:
      "Expedierea cărților tipărite este gratuită la o adresă din România. Laureații din străinătate pot opta pentru cărți în format PDF sau EPUB.",

    registrationTitle: "Cum te înscrii?",

    registrationText:
      "Descarcă formularul de înscriere, completează-l și trimite-l împreună cu manuscrisul la adresa de e-mail indicată mai jos.",

    deadline:
      "Înscrierile se încheie pe 21 decembrie 2026, la ora 23:59, ora României, sau la atingerea limitei de 30 de lucrări eligibile.",

    emailLabel: "Adresa de e-mail",
    subjectLabel: "Subiectul mesajului",
    subject: "Condei de Midaway – Ediția I – Titlul lucrării",

    documentsTitle: "Documentele concursului",

    documents: [
      "Regulamentul general",
      "Anexa nr. 1 – Ediția I",
      "Formularul de înscriere",
      "Informarea GDPR",
    ],

    resultsTitle: "Rezultate",

    resultsText:
      "Laureații primei ediții vor fi anunțați aici, pe 25 decembrie 2026.",

    anthologyTitle: "Antologia Condei de Midaway",

    anthologyText:
      "Selecția editorială pentru antologie este independentă de premierea din cadrul concursurilor. Autorii își păstrează drepturile asupra creațiilor, iar eventuala publicare se va realiza cu acordul acestora, în baza unui contract distinct, fără taxe de publicare.",

    partnersTitle: "Partener editorial",

    partnersText:
      "Programul este deschis colaborării cu parteneri și sponsori care doresc să susțină creația literară și realizarea antologiei.",

    back: "Înapoi la proiecte",
    posterAlt: "Afișul concursului Condei de Midaway – Ediția I",
  },

  en: {
    label: "A cultural project by Midaway Association",
    title: "Condei de Midaway",
    slogan: "12 months. 6 themes. One anthology.",

    intro:
      "A creative writing programme for everyone with a story to tell, regardless of their literary experience.",

    programmeText:
      "Over twelve months, we aim to organise six literary competitions, each with a different theme, and publish an anthology featuring a selection of the submitted works.",

    editionLabel: "Edition I",
    editionTitle: "A Christmas That Changes Something",
    dates: "1–21 December 2026",

    themeText:
      "We invite you to write an original story, inspired by real life or entirely fictional, in which Christmas plays a meaningful role.",

    themeSecond:
      "We are not necessarily looking for stories about a perfect Christmas, nor do we require a happy ending.",

    freeEntry: "Free entry",

    stats: [
      { value: "30", label: "Eligible submissions" },
      { value: "3", label: "Maximum winners" },
      { value: "9", label: "Books awarded as prizes" },
    ],

    requirementsTitle: "Entry requirements",

    requirements: [
      "Minimum age: 18.",
      "Submissions must be written in Romanian, with diacritics.",
      "Short prose: fiction or narrative non-fiction.",
      "Between 1,500 and 3,000 words.",
      "One original, previously unpublished work per participant.",
      "DOCX format, Times New Roman, 12 pt, 1.5 line spacing.",
      "The manuscript must include the title, author's name and main text.",
    ],

    aiTitle: "Creativity and artificial intelligence",

    aiText:
      "The use of artificial intelligence in the creative process is permitted under the competition rules. Authors using AI to develop their work must submit both the original and final versions.",

    evaluationTitle: "Evaluation",

    evaluationText:
      "All eligible submissions will be personally read and evaluated by Mida Malena, author and founder of Midaway Association. Selection is based on literary merit, without public voting.",

    prizesTitle: "Prizes",

    prizesText:
      "Each winner will receive three books of their choice from the available Midaway Publishing House collection and a digital certificate. Winners will not be ranked.",

    shippingText:
      "Printed books are delivered free of charge to an address in Romania. International winners may choose digital editions in PDF or EPUB format.",

    registrationTitle: "How to enter",

    registrationText:
      "Download and complete the registration form, then send it together with your manuscript to the email address below.",

    deadline:
      "Submissions close on 21 December 2026 at 23:59 Romanian time, or earlier if the limit of 30 eligible submissions is reached.",

    emailLabel: "Email address",
    subjectLabel: "Email subject",
    subject: "Condei de Midaway – Ediția I – Titlul lucrării",

    documentsTitle: "Competition documents",

    documents: [
      "General regulations (RO)",
      "Annex 1 – Edition I (RO)",
      "Registration form (RO)",
      "Privacy notice (RO)",
    ],

    resultsTitle: "Results",

    resultsText:
      "The winners of the first edition will be announced here on 25 December 2026.",

    anthologyTitle: "The Condei de Midaway anthology",

    anthologyText:
      "Editorial selection for the anthology is independent of the competition prizes. Authors retain their rights, and publication will only take place with their agreement, under a separate publishing contract, without publication fees.",

    partnersTitle: "Publishing partner",

    partnersText:
      "The programme welcomes partners and sponsors interested in supporting literary creativity and the publication of the anthology.",

    back: "Back to projects",
    posterAlt: "Condei de Midaway competition poster – Edition I",
  },
};

const documentFiles = [
  "regulament-general.pdf",
  "anexa-1.pdf",
  "formular-inscriere.docx",
  "informare-gdpr.pdf",
];

const currentEdition = {
  opensAt: "2026-12-01T00:00:00+02:00",
  closesAt: "2026-12-22T00:00:00+02:00",
  closedEarly: false,
};

function CondeiPage() {
  const { lang = "ro" } = useParams();
  const t = condeiContent[lang] || condeiContent.ro;

  const projectsPath =
    lang === "en" ? "projects" : "proiecte";

  return (
    <>
      <Seo
        lang={lang}
        path={`/${projectsPath}/condei-de-midaway`}
        title={
          lang === "en"
            ? "Condei de Midaway | Literary Competition"
            : "Condei de Midaway | Concurs de creație literară"
        }
        description={
          lang === "en"
            ? "A Romanian-language creative writing programme by Midaway Association. Six themes, six competitions and one anthology."
            : "Condei de Midaway – program de creație literară al Asociației Midaway. Șase concursuri, șase teme și o antologie."
        }
      />

      <section className="section condei-intro">
        <p className="project-label">{t.label}</p>

        <h1 className="page-title">{t.title}</h1>

        <p className="section-slogan">{t.slogan}</p>

        <p className="page-intro">{t.intro}</p>

        <p>{t.programmeText}</p>
      </section>

      <section className="section section-soft condei-edition">
        <div className="condei-edition-grid">

          <div className="condei-poster-wrap">
            <img
              src="/condei/condei-editia-1.webp"
              alt={t.posterAlt}
              className="condei-poster"
            />
          </div>

          <div className="condei-edition-content">
            <p className="project-label">{t.editionLabel}</p>

            <h2>{t.editionTitle}</h2>

            <p className="condei-dates">{t.dates}</p>

            <ContestCountdown
  lang={lang}
  {...currentEdition}
/>
            <p>{t.themeText}</p>
            <p>{t.themeSecond}</p>

            <p className="condei-free-entry">{t.freeEntry}</p>

            <div className="condei-stats">
              {t.stats.map((stat) => (
                <div className="condei-stat" key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>

            <a href="#inscriere" className="primary-button">
              {t.registrationTitle}
            </a>
          </div>

        </div>
      </section>

      <section className="section">
        <h2>{t.requirementsTitle}</h2>

        <ul className="condei-requirements">
          {t.requirements.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className="section-break">
          <h3>{t.aiTitle}</h3>
          <p>{t.aiText}</p>
        </div>
      </section>

      <section className="section section-soft">
        <h2>{t.evaluationTitle}</h2>
        <p>{t.evaluationText}</p>

        <div className="section-break">
          <h3>{t.prizesTitle}</h3>
          <p>{t.prizesText}</p>
          <p>{t.shippingText}</p>
        </div>
      </section>

      <section id="inscriere" className="section condei-registration">
        <h2>{t.registrationTitle}</h2>

        <p>{t.registrationText}</p>

        <p>
          <strong>{t.emailLabel}:</strong>{" "}
          <a href="mailto:office@midaway.ro">
            office@midaway.ro
          </a>
        </p>

        <p>
          <strong>{t.subjectLabel}:</strong> {t.subject}
        </p>

        <p>{t.deadline}</p>

        <h3>{t.documentsTitle}</h3>

        <div className="condei-documents">
          {documentFiles.map((file, index) => (
            <a
              key={file}
              href={`/condei/${file}`}
              download
              className="condei-document-link"
            >
              {t.documents[index]} ↓
            </a>
          ))}
        </div>
      </section>

      <section className="section section-soft" id="rezultate">
        <h2>{t.resultsTitle}</h2>
        <p>{t.resultsText}</p>
      </section>

      <section className="section">
        <h2>{t.anthologyTitle}</h2>
        <p>{t.anthologyText}</p>
      </section>

      <section className="section section-soft">
        <p className="project-label">{t.partnersTitle}</p>
        <h2>Editura Midaway</h2>

        <p>{t.partnersText}</p>
      </section>

      <section className="section">
        <Link
          to={`/${lang}/${projectsPath}`}
          className="primary-button"
        >
          {t.back}
        </Link>
      </section>
    </>
  );
}

export default CondeiPage;