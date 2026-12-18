import { useEffect, useState } from "react";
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
      { value: "30", label: "Lucrări eligibile (max.)" },
      { value: "3", label: "Laureați (max.)" },
      { value: "9", label: "Cărți oferite ca premii (max.)" },
    ],

    requirementsTitle: "Condiții de participare",

    requirements: [
      "Vârsta minimă: 18 ani.",
      "Limba română, cu diacritice.",
      "Proză scurtă: ficțiune (inclusiv fantastică) sau nonficțiune narativă.",
      "Între 1.500 și 3.000 de cuvinte, fără a include titlul și numele autorului.",
      "O singură lucrare originală și nepublicată per participant, în fiecare ediție.",
      "Document DOCX, Times New Roman, 12 puncte, spațiere între rânduri 1,5.",
      "Manuscrisul trebuie să conțină titlul, numele autorului și textul creației.",
    ],

    aiTitle: "Creativitate și inteligență artificială",

    aiText:
    "Utilizarea inteligenței artificiale în procesul creativ este permisă în condițiile prevăzute de regulament. Autorii care folosesc AI pentru dezvoltarea textului vor transmite versiunea inițială, redactată fără conținut generat de AI, versiunea finală și o scurtă descriere a modului în care au utilizat aceste instrumente. Utilizarea lor exclusiv pentru corectură ortografică, gramaticală sau de punctuație nu impune transmiterea versiunii inițiale.",
    evaluationTitle: "Evaluarea lucrărilor",

    evaluationText:
    "Toate lucrările eligibile vor fi citite și evaluate personal de Mida Malena, autoare, fondatoare și președintă a Asociației Midaway. Selecția se va realiza pe baza valorii literare a creațiilor, fără voturi publice.",

    prizesTitle: "Premii",

    prizesText:
      "Fiecare laureat va primi trei cărți la alegere dintre titlurile disponibile în colecția Editurii Midaway și o diplomă digitală. Premiile vor fi acordate fără ierarhizarea laureaților.",

    shippingText:
    "Expedierea cărților tipărite este gratuită la o adresă din România. Laureații din străinătate pot opta pentru livrarea la o adresă desemnată din România sau pentru cărți în format PDF sau EPUB.",

    registrationTitle: "Cum te înscrii?",

    registrationText:
    "Descarcă formularul de înscriere, completează-l și trimite-l împreună cu manuscrisul și, după caz, documentele suplimentare prevăzute de regulament. Dacă lucrarea este eligibilă, vei primi confirmarea înscrierii prin e-mail.",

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
    label: "A cultural project by the Midaway Association",
    title: "Condei de Midaway",
    slogan: "12 months. 6 themes. One anthology.",

    intro:
    "A creative writing programme for anyone with a story to tell, regardless of their writing experience.",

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
      { value: "30", label: "Eligible submissions (max.)" },
      { value: "3", label: "Winners (max.)" },
      { value: "9", label: "Books awarded as prizes (max.)" },
    ],

    requirementsTitle: "Entry requirements",

    requirements: [
      "Minimum age: 18.",
      "Submissions must be written in Romanian, with diacritics.",
      "Short prose: fiction (including fantasy) or narrative non-fiction.",
      "Between 1,500 and 3,000 words, excluding the title and the author's name.",
      "One original, previously unpublished work per participant in each edition.",
      "DOCX format, Times New Roman, 12 pt, 1.5 line spacing.",
      "The manuscript must include the title, author's name and main text.",
    ],

    aiTitle: "Creativity and artificial intelligence",

    aiText:
    "The use of artificial intelligence in the creative process is permitted under the competition rules. Authors who use AI to develop their work must submit their initial draft, written without AI-generated content, the final version and a brief explanation of how they used these tools. If AI is used solely to correct spelling, grammar or punctuation, the initial draft is not required.",
    evaluationTitle: "Evaluation",

    evaluationText:
    "Mida Malena, author, founder and president of the Midaway Association, will personally read and assess all eligible submissions. Selection is based on literary merit, without public voting.",

    prizesTitle: "Prizes",

    prizesText:
    "Each winner will receive three books of their choice from the titles available from Midaway Publishing House, along with a digital certificate. Winners will not be ranked.",

    shippingText:
    "Printed books are delivered free of charge to an address in Romania. Winners living abroad may have their books delivered to a designated address in Romania or choose digital editions in PDF or EPUB format.",

    registrationTitle: "How to enter",

    registrationText:
    "Download and complete the registration form, then email it along with your manuscript and any additional documents required under the competition rules. If your entry is eligible, you will receive confirmation by email.",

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
    "Winning a prize is neither a requirement nor a guarantee of inclusion in the anthology. Authors retain the rights to their work. Any publication will require their agreement and a separate publishing contract, with no publication fees charged to authors.",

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

// Ediția I — publică lista în site doar în ziua anunțului.
// Pentru fiecare laureat, adaugă un rând fără //, în ordine alfabetică.
// Folosește numele public sau pseudonimul ales de autor.
const diplome = [];

const laureati = diplome
  .filter(d => d.autor.trim() && d.titlu.trim() && d.serie.trim())
  .sort((a, b) => a.autor.localeCompare(b.autor, "ro"));

function isClosed() {
  return currentEdition.closedEarly || Date.now() >= Date.parse(currentEdition.closesAt);
}

function CondeiPage() {
  const [closed, setClosed] = useState(isClosed);
  useEffect(() => {
    if (closed) return;
    const timer = setInterval(() => {
      if (isClosed()) setClosed(true);
    }, 1000);
    return () => clearInterval(timer);
  }, [closed]);
  const { lang = "ro" } = useParams();
  const t = condeiContent[lang] || condeiContent.ro;

  const published = closed && laureati.length > 0;
  const en = lang === "en";

  const projectsPath =
    lang === "en" ? "projects" : "proiecte";

  return (
    <>
      <Seo
        lang={lang}
        path={"/" + projectsPath + "/condei-de-midaway"}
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

            {published ? (
              <section
                id="rezultate"
                aria-labelledby="laureati-title"
                style={{
                  background: "#fff",
                  border: "1px solid #e5e1d9",
                  borderRadius: "20px",
                  padding: "clamp(16px, 4vw, 32px)",
                  textAlign: "center",
                  overflowWrap: "anywhere",
                  scrollMarginTop: "8rem",
                }}
              >
                <h3 id="laureati-title" style={{ color: "#86303b" }}>
                  {en ? "First edition winners" : "Laureații ediției I"}
                </h3>
                <ul style={{ listStyle: "none", padding: 0, margin: "1rem 0" }}>
                {laureati.map(({ autor, titlu, serie }) => (
  <li
    key={serie}
    id={serie}
    style={{
      padding: "0.65rem 0",
      scrollMarginTop: "8rem"
    }}
  >
    <strong style={{ color: "#176b61" }}>
      {autor}
    </strong>

    <br />

    <em>
      {en ? "“" + titlu + "”" : "„" + titlu + "”"}
    </em>

    <br />

    <small
      style={{
        color: "#86570e",
        fontFamily: "Arial, sans-serif"
      }}
    >
      {en ? "Certificate ID " : "Seria diplomei "}
      {serie}
    </small>
  </li>
))}
                </ul>
                {laureati.length > 1 && (
                  <small>
                    {en
                      ? "Listed alphabetically, without ranking."
                      : "În ordine alfabetică, fără ierarhizare."}
                  </small>
                )}
              </section>
            ) : closed ? (
              <div id="rezultate" style={{ scrollMarginTop: "8rem" }}>
                <h3>{en ? "Entries are closed" : "Înscrierile s-au încheiat"}</h3>
                <p>{t.resultsText}</p>
              </div>
            ) : (
              <ContestCountdown lang={lang} {...currentEdition} />
            )}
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

            {!closed && (
              <a href="#inscriere" className="primary-button">
                {t.registrationTitle}
              </a>
            )}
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
        {!closed && (
          <>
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
          </>
        )}

        <h3>{t.documentsTitle}</h3>

        <div className="condei-documents">
          {documentFiles.map((file, index) => (
            <a
              key={file}
              href={"/condei/" + file}
              download
              className="condei-document-link"
            >
              {t.documents[index]} ↓
            </a>
          ))}
        </div>
      </section>

      {!closed && (
        <section className="section section-soft" id="rezultate">
          <h2>{t.resultsTitle}</h2>
          <p>{t.resultsText}</p>
        </section>
      )}

      <section className="section">
        <h2>{t.anthologyTitle}</h2>
        <p>{t.anthologyText}</p>
      </section>

      <section className="section section-soft">
        <p className="project-label">{t.partnersTitle}</p>
        <h2>
  {lang === "ro" ? "Editura Midaway" : "Midaway Publishing House"}
</h2>

        <p>{t.partnersText}</p>
      </section>

      <section className="section">
        <Link
          to={"/" + lang + "/" + projectsPath}
          className="primary-button"
        >
          {t.back}
        </Link>
      </section>
    </>
  );
}

export default CondeiPage;