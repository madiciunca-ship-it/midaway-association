import { Link, useParams } from "react-router-dom";

function Footer() {
  const { lang = "ro" } = useParams();

  return (
    <footer className="footer">
      <div>
        © 2026 ASOCIAȚIA MIDAWAY
      </div>

      <div>
        <Link to={`/${lang}/privacy`}>
          {lang === "ro"
            ? "Confidențialitate și cookie-uri"
            : "Privacy and cookies"}
        </Link>
      </div>

      <div>
        Contact:{" "}
        <a href="mailto:office@midaway.ro">
          office@midaway.ro
        </a>
      </div>
    </footer>
  );
}

export default Footer;