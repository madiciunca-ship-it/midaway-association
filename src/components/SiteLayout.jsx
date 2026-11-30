import { Outlet } from "react-router-dom";
import Header from "./Header";
import PageArrows from "./PageArrows";
import ScrollToTop from "./ScrollToTop.jsx";
import Footer from "./Footer";
import AnalyticsConsent from "./AnalyticsConsent.jsx";

function SiteLayout() {
  return (
    <>
      <ScrollToTop />

      <Header />

      <Outlet />

      <Footer />

      <PageArrows />

      <AnalyticsConsent />
    </>
  );
}

export default SiteLayout;