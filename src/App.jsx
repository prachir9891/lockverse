import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Header } from "./components/Header";
import { ContactModal } from "./components/ContactModal";
import { HomePage } from "./pages/HomePage";
import { AndroidKeysPage } from "./pages/AndroidKeysPage";
import { IphoneMdmPage } from "./pages/IphoneMdmPage";
import { AndroidTvPage } from "./pages/AndroidTvPage";
import { EvScooterPage } from "./pages/EvScooterPage";
import { GoogleDlcPage } from "./pages/GoogleDlcPage";
import { AboutPage } from "./pages/AboutPage";
import { PricingPage } from "./pages/PricingPage";
import { FaqPage } from "./pages/FaqPage";
import { WhiteLabelSuitePage } from "./pages/WhiteLabelSuitePage";
import { AndroidServicePage } from "./pages/AndroidServicePage";
import { IphoneServicePage } from "./pages/IphoneServicePage";
import { AndroidTvServicePage } from "./pages/AndroidTvServicePage";
import { EvServicePage } from "./pages/EvServicePage";
import { BlogPage } from "./pages/BlogPage";
import { BlogDetailPage } from "./pages/BlogDetailPage";
import { ContactPage } from "./pages/ContactPage";
import { PrivacyPolicyPage } from "./pages/PrivacyPolicyPage";
import { DisclaimerPage } from "./pages/DisclaimerPage";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

export default function App() {
  const [contact, setContact] = useState({ open: false, product: "Android Keys" });
  const [selectedPlatform, setSelectedPlatform] = useState("android");

  const openContact = (product = "Android Keys") => {
    setContact({ open: true, product });
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <Header onOpenContact={openContact} onSelectPlatform={setSelectedPlatform} />
        <div className="flex-1">
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  onOpenContact={openContact}
                  selectedPlatform={selectedPlatform}
                  onSelectPlatform={setSelectedPlatform}
                />
              }
            />
            <Route
              path="/devices/android"
              element={<AndroidKeysPage onOpenContact={openContact} onSelectPlatform={setSelectedPlatform} />}
            />
            <Route
              path="/devices/iphone"
              element={<IphoneMdmPage onOpenContact={openContact} onSelectPlatform={setSelectedPlatform} />}
            />
            <Route
              path="/devices/tv"
              element={<AndroidTvPage onOpenContact={openContact} onSelectPlatform={setSelectedPlatform} />}
            />
            <Route
              path="/devices/ev"
              element={<EvScooterPage onOpenContact={openContact} onSelectPlatform={setSelectedPlatform} />}
            />
            <Route
              path="/devices/dlc"
              element={<GoogleDlcPage onOpenContact={openContact} onSelectPlatform={setSelectedPlatform} />}
            />
            <Route
              path="/about"
              element={<AboutPage onOpenContact={openContact} onSelectPlatform={setSelectedPlatform} />}
            />
            <Route
              path="/pricing"
              element={<PricingPage onOpenContact={openContact} onSelectPlatform={setSelectedPlatform} />}
            />
            <Route
              path="/faq"
              element={<FaqPage onOpenContact={openContact} onSelectPlatform={setSelectedPlatform} />}
            />
            <Route
              path="/services/white-label"
              element={<WhiteLabelSuitePage onOpenContact={openContact} onSelectPlatform={setSelectedPlatform} />}
            />
            <Route
              path="/services/android"
              element={<AndroidServicePage onOpenContact={openContact} onSelectPlatform={setSelectedPlatform} />}
            />
            <Route
              path="/services/iphone"
              element={<IphoneServicePage onOpenContact={openContact} onSelectPlatform={setSelectedPlatform} />}
            />
            <Route
              path="/services/tv"
              element={<AndroidTvServicePage onOpenContact={openContact} onSelectPlatform={setSelectedPlatform} />}
            />
            <Route
              path="/services/ev"
              element={<EvServicePage onOpenContact={openContact} onSelectPlatform={setSelectedPlatform} />}
            />
            <Route
              path="/blog"
              element={<BlogPage onOpenContact={openContact} onSelectPlatform={setSelectedPlatform} />}
            />
            <Route
              path="/blog/:slug"
              element={<BlogDetailPage onOpenContact={openContact} onSelectPlatform={setSelectedPlatform} />}
            />
            <Route
              path="/contact"
              element={<ContactPage onOpenContact={openContact} onSelectPlatform={setSelectedPlatform} />}
            />
            <Route
              path="/privacy-policy"
              element={<PrivacyPolicyPage onOpenContact={openContact} onSelectPlatform={setSelectedPlatform} />}
            />
            <Route
              path="/disclaimer"
              element={<DisclaimerPage onOpenContact={openContact} onSelectPlatform={setSelectedPlatform} />}
            />
            <Route
              path="*"
              element={
                <HomePage
                  onOpenContact={openContact}
                  selectedPlatform={selectedPlatform}
                  onSelectPlatform={setSelectedPlatform}
                />
              }
            />
          </Routes>
        </div>
        <ContactModal
          open={contact.open}
          defaultProduct={contact.product}
          onClose={() => setContact((s) => ({ ...s, open: false }))}
        />
      </div>
    </BrowserRouter>
  );
}
