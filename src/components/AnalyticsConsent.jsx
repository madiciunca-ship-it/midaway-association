import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

const GA_ID = "G-ZGEPYEYD78";
const STORAGE_KEY = "midaway-analytics-consent";

function loadAnalytics() {
  if (document.getElementById("midaway-analytics")) return;

  window[`ga-disable-${GA_ID}`] = false;
  window.dataLayer = window.dataLayer || [];

  window.gtag = function () {
    window.dataLayer.push(arguments);
  };

  window.gtag("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });

  window.gtag("consent", "update", {
    analytics_storage: "granted",
  });

  window.gtag("js", new Date());

  window.gtag("config", GA_ID, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });

  const script = document.createElement("script");

  script.id = "midaway-analytics";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;

  document.head.appendChild(script);
}

function AnalyticsConsent() {
  const { lang = "ro" } = useParams();

  const [choice, setChoice] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch {
      return null;
    }
  });

  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    if (choice === "accepted") {
      loadAnalytics();
    }
  }, [choice]);

  function saveChoice(value) {
    let saved = false;

    try {
      localStorage.setItem(STORAGE_KEY, value);
      saved = true;
    } catch {
      // Consent remains valid for the current session.
    }

    if (value === "rejected") {
      window[`ga-disable-${GA_ID}`] = true;

      ["_ga", "_ga_ZGEPYEYD78"].forEach((name) => {
        ["", "; domain=.midaway.com"].forEach((domain) => {
          document.cookie =
            `${name}=; Max-Age=0; path=/${domain}`;
        });
      });
    }

    setChoice(value);
    setSettingsOpen(false);

    if (saved && choice === "accepted" && value === "rejected") {
      window.location.reload();
    }
  }

  return (
    <>
      {(!choice || settingsOpen) && (
        <aside className="analytics-banner">
          <p>
            {lang === "ro"
              ? "Folosim cookie-uri statistice Google Analytics pentru a înțelege cum este utilizat site-ul. Acestea sunt opționale."
              : "We use optional Google Analytics cookies to understand how visitors use our website."}
          </p>

          <p>
  <Link to={`/${lang}/privacy`}>
    {lang === "ro"
      ? "Confidențialitate și cookie-uri"
      : "Privacy and cookies"}
  </Link>
</p>
          <div className="analytics-buttons">
            <button onClick={() => saveChoice("accepted")}>
              {lang === "ro" ? "Accept" : "Accept"}
            </button>

            <button onClick={() => saveChoice("rejected")}>
              {lang === "ro" ? "Refuz" : "Decline"}
            </button>
          </div>
        </aside>
      )}

      {choice && !settingsOpen && (
        <button
          className="analytics-settings"
          onClick={() => setSettingsOpen(true)}
        >
          {lang === "ro" ? "Setări cookie-uri" : "Cookie settings"}
        </button>
      )}
    </>
  );
}

export default AnalyticsConsent;