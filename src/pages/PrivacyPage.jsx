import { useParams } from "react-router-dom";
import Seo from "../components/Seo.jsx";

const privacyContent = {
  ro: {
    title: "Confidențialitate și cookie-uri",
    updated: "Ultima actualizare: 30 noiembrie 2026",

    sections: [
      {
        title: "Operatorul datelor",
        text: "Asociația MIDAWAY, CIF 53490930, cu sediul social în Cocorăștii Colț, Calea București, nr. 31, județul Prahova, este responsabilă pentru prelucrarea datelor personale în cadrul site-ului midaway.com."
      },
      {
        title: "Datele prelucrate",
        text: "Site-ul poate prelucra date tehnice necesare funcționării și securității sale. Dacă ne contactezi prin e-mail, prelucrăm datele de contact și informațiile pe care ni le comunici, în scopul gestionării solicitării tale."
      },
      {
        title: "Google Analytics",
        text: "Cu acordul tău, utilizăm Google Analytics 4 pentru a înțelege modul în care este utilizat site-ul. Acest serviciu poate colecta informații despre paginile accesate, durata vizitelor, dispozitivul utilizat, sursa traficului și localizarea geografică aproximativă. Utilizăm aceste informații în scopuri statistice, nu pentru publicitate personalizată."
      },
      {
        title: "Cookie-uri și consimțământ",
        text: "Cookie-urile statistice Google Analytics (_ga și _ga_ZGEPYEYD78) sunt opționale și sunt activate numai după exprimarea consimțământului. Durata lor standard poate ajunge până la doi ani, în funcție de setările serviciului și ale browserului. Preferința ta este memorată local în browser și poate fi modificată oricând prin butonul Setări cookie-uri."
      },
      {
        title: "Temeiurile prelucrării",
        text: "Prelucrarea datelor statistice se bazează pe consimțământ. Funcționarea și securitatea site-ului, precum și gestionarea corespondenței, se bazează pe interesul legitim al asociației sau, după caz, pe demersurile precontractuale și obligațiile legale aplicabile."
      },
      {
        title: "Destinatarii și păstrarea datelor",
        text: "Datele pot fi prelucrate de furnizorii serviciilor de găzduire, e-mail și analiză statistică, în măsura necesară furnizării acestor servicii. Eventualele transferuri internaționale sunt supuse garanțiilor aplicabile conform GDPR. Păstrăm datele numai atât timp cât este necesar scopurilor pentru care sunt prelucrate, ținând cont de setările serviciilor utilizate și de obligațiile legale. Datele individuale privind utilizatorii și evenimentele din Google Analytics sunt configurate pentru o perioadă de păstrare de două luni."
      },
      {
        title: "Drepturile tale",
        text: "În condițiile GDPR, beneficiezi de dreptul de acces, rectificare, ștergere, restricționare, portabilitate și opoziție, precum și de dreptul de a-ți retrage consimțământul. Poți depune o plângere la ANSPDCP (www.dataprotection.ro)."
      },
      {
        title: "Participarea la proiectele asociației",
        text: "Informațiile specifice privind prelucrarea datelor participanților la concursuri și alte proiecte sunt comunicate prin documentele dedicate fiecărui program."
      }
    ],
    contact: "Pentru întrebări privind protecția datelor, ne poți contacta la:"
  },

  en: {
    title: "Privacy and cookies",
    updated: "Last updated: 30 November 2026",

    sections: [
      {
        title: "Data controller",
        text: "Asociația MIDAWAY, tax identification number 53490930, registered at Calea București 31, Cocorăștii Colț, Prahova County, Romania, is responsible for processing personal data on midaway.com."
      },
      {
        title: "Data we process",
        text: "The website may process technical data necessary for its operation and security. If you contact us by email, we process your contact details and the information you provide in order to respond to your enquiry."
      },
      {
        title: "Google Analytics",
        text: "With your consent, we use Google Analytics 4 to understand how our website is used. The service may collect information about pages visited, visit duration, devices, traffic sources and approximate geographical location. We use this information for statistical purposes, not personalised advertising."
      },
      {
        title: "Cookies and consent",
        text: "Google Analytics cookies (_ga and _ga_ZGEPYEYD78) are optional and are activated only after you give your consent. Their standard lifespan may be up to two years, depending on service and browser settings. Your preference is stored locally in your browser and can be changed at any time using the Cookie settings button."
      },
      {
        title: "Legal basis for processing",
        text: "Analytics data is processed on the basis of consent. Website operation, security and correspondence are based on the association's legitimate interests or, where applicable, pre-contractual steps and legal obligations."
      },
      {
        title: "Recipients and data retention",
        text: "Data may be processed by hosting, email and analytics service providers as necessary to provide their services. International data transfers are subject to applicable GDPR safeguards. We retain data only for as long as necessary for its intended purposes, taking into account service settings and legal obligations. User-level and event-level data in Google Analytics are configured for a retention period of two months."
      },
      {
        title: "Your rights",
        text: "Under the GDPR, you have rights of access, rectification, erasure, restriction, portability and objection, as applicable, as well as the right to withdraw consent. You may lodge a complaint with the Romanian data protection authority, ANSPDCP (www.dataprotection.ro)."
      },
      {
        title: "Participation in association projects",
        text: "Further information about the processing of participants' data in competitions and other projects is provided in the documents specific to each programme."
      }
    ],
    contact: "For questions about data protection, please contact us at:"
  }
};

function PrivacyPage() {
  const { lang = "ro" } = useParams();
  const t = privacyContent[lang] || privacyContent.ro;

  return (
    <>
      <Seo
        lang={lang}
        path="/privacy"
        title={`${t.title} | Midaway`}
        description={t.title}
      />

      <main className="section privacy-page">
        <h1 className="page-title">{t.title}</h1>

        <p>{t.updated}</p>

        {t.sections.map((section) => (
          <article key={section.title}>
            <h2>{section.title}</h2>
            <p>{section.text}</p>
          </article>
        ))}

        <p>
          {t.contact}{" "}
          <a href="mailto:office@midaway.ro">
            office@midaway.ro
          </a>
        </p>
      </main>
    </>
  );
}

export default PrivacyPage;