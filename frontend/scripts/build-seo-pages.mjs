import { readFile, mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const dist = join(import.meta.dirname, "..", "dist");
const template = await readFile(join(dist, "index.html"), "utf8");
const pages = {
  tarrahi: {
    title: "طراحی ساختمان | هلدینگ ساختمانی متا",
    description: "خدمات طراحی ساختمان و معماری هلدینگ متا؛ آشنایی با پروژه‌های طراحی و بخش‌های تخصصی آن‌ها.",
    heading: "طراحی ساختمان در هلدینگ متا",
    summary: "پروژه‌های طراحی و معماری هلدینگ ساختمانی متا",
  },
  nezarat: {
    title: "نظارت بر پروژه‌های ساختمانی | هلدینگ متا",
    description: "خدمات نظارت و مهندسی هلدینگ ساختمانی متا؛ مشاهده پروژه‌های نظارت ساختمانی.",
    heading: "نظارت بر پروژه‌های ساختمانی",
    summary: "پروژه‌های نظارت و خدمات مهندسی هلدینگ متا",
  },
  ejra: {
    title: "اجرای پروژه‌های ساختمانی | هلدینگ متا",
    description: "خدمات اجرای ساختمان هلدینگ متا؛ مشاهده پروژه‌های اجرایی و ساخت‌وساز.",
    heading: "اجرای پروژه‌های ساختمانی",
    summary: "پروژه‌های اجرایی و ساخت‌وساز هلدینگ متا",
  },
  about: {
    title: "درباره هلدینگ ساختمانی متا | طراحی، نظارت و اجرا",
    description: "با هلدینگ ساختمانی متا و فعالیت‌های آن در طراحی، نظارت و اجرای پروژه‌های ساختمانی آشنا شوید.",
    heading: "درباره هلدینگ ساختمانی متا",
    summary: "طراحی، نظارت و اجرای پروژه‌های ساختمانی",
  },
  contact: {
    title: "تماس با هلدینگ ساختمانی متا",
    description: "برای مشاوره، همکاری یا پرسش درباره طراحی، نظارت و اجرای پروژه‌های ساختمانی با هلدینگ متا تماس بگیرید.",
    heading: "تماس با هلدینگ متا",
    summary: "برای مشاوره و همکاری با ما در تماس باشید.",
  },
};

const escapeHtml = (value) => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const seoDir = join(dist, "seo");
await mkdir(seoDir, { recursive: true });

for (const [path, page] of Object.entries(pages)) {
  const html = template
    .replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(page.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${escapeHtml(page.description)}" />`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="https://metaholding.co/${path}" />`)
    .replace(/<div id="root">[\s\S]*?<\/div>/, `<div id="root"><main lang="fa" dir="rtl"><h1>${escapeHtml(page.heading)}</h1><p>${escapeHtml(page.summary)}</p><nav aria-label="بخش‌های وب‌سایت"><a href="/">هلدینگ متا</a> <a href="/tarrahi">طراحی</a> <a href="/nezarat">نظارت</a> <a href="/ejra">اجرا</a> <a href="/about">درباره ما</a> <a href="/contact">تماس با ما</a></nav></main></div>`);
  await writeFile(join(seoDir, `${path}.html`), html);
}
