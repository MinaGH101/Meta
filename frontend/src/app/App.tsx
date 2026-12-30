import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router";
import { AppProviders } from "./context";
import { LandingPage } from "./components/LandingPage";
import { TarahiPage } from "./components/TarahiPage"
import { NezaratPage } from "./components/NezaratPage";
import { EjraPage } from "./components/EjraPage";
import { AboutPage } from "./components/AboutPage";
import { ContactPage } from "./components/ContactPage";
import { ProfilePage } from "./components/ProfilePage";
import { AuthPage } from "./components/AuthPage";
import { AdminPage } from "./components/AdminPage";

const pageMeta: Record<string, { title: string; description: string }> = {
  "/": { title: "هلدینگ ساختمانی متا | طراحی، نظارت و اجرای پروژه‌های ساختمانی", description: "هلدینگ ساختمانی متا ارائه‌دهنده خدمات طراحی، نظارت و اجرای پروژه‌های ساختمانی در ایران. با خدمات و پروژه‌های هلدینگ متا آشنا شوید." },
  "/tarrahi": { title: "طراحی ساختمان | هلدینگ ساختمانی متا", description: "خدمات طراحی ساختمان و معماری هلدینگ متا؛ آشنایی با پروژه‌های طراحی و بخش‌های تخصصی آن‌ها." },
  "/nezarat": { title: "نظارت بر پروژه‌های ساختمانی | هلدینگ متا", description: "خدمات نظارت و مهندسی هلدینگ ساختمانی متا؛ مشاهده پروژه‌های نظارت ساختمانی." },
  "/ejra": { title: "اجرای پروژه‌های ساختمانی | هلدینگ متا", description: "خدمات اجرای ساختمان هلدینگ متا؛ مشاهده پروژه‌های اجرایی و ساخت‌وساز." },
  "/about": { title: "درباره هلدینگ ساختمانی متا | طراحی، نظارت و اجرا", description: "با هلدینگ ساختمانی متا و فعالیت‌های آن در طراحی، نظارت و اجرای پروژه‌های ساختمانی آشنا شوید." },
  "/contact": { title: "تماس با هلدینگ ساختمانی متا", description: "برای مشاوره، همکاری یا پرسش درباره طراحی، نظارت و اجرای پروژه‌های ساختمانی با هلدینگ متا تماس بگیرید." },
};

function SeoHead() {
  const { pathname } = useLocation();
  useEffect(() => {
    const path = pathname === "/" ? "/" : pathname.replace(/\/$/, "");
    const meta = pageMeta[path];
    document.title = meta?.title ?? "هلدینگ متا";
    document.querySelector<HTMLMetaElement>('meta[name="description"]')?.setAttribute("content", meta?.description ?? "");
    document.querySelector<HTMLMetaElement>('meta[name="robots"]')?.setAttribute("content", meta ? "index, follow" : "noindex, nofollow");
    document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.setAttribute("href", `https://metaholding.co${meta ? path : "/"}`);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <AppProviders>
      <BrowserRouter>
        <SeoHead />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/tarrahi" element={<TarahiPage section="tarrahi" />} />
          <Route path="/nezarat" element={<NezaratPage section="nezarat" />} />
          <Route path="/ejra" element={<EjraPage section="ejra" />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/admin" element={<AdminPage />} />
        </Routes>
      </BrowserRouter>
    </AppProviders>
  );
}
