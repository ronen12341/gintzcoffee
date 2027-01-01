/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // מכונות פיליפס הוסרו מהאתר לבקשת רונן (1.1.27) — לעולם לא להעלות אותן שוב
      { source: "/machines/kedma-philips-:model", destination: "/machines/automatic", permanent: true },
      // אוחד לדף העסקי הראשי (28.12.26) — התחרה איתו על "מכונת קפה למשרד"
      { source: "/business-solutions/medium-office", destination: "/business-solutions", permanent: true },
      { source: "/review", destination: "https://search.google.com/local/writereview?placeid=ChIJf9wewde0AhURFRrLScMmlmQ", permanent: false },
      // --- הפניות 301 מהאתר הישן (עמודי .html שעדיין מאונדקסים בגוגל) ---
      { source: "/About.html", destination: "/", permanent: true },
      { source: "/%D7%A7%D7%A4%D7%94%D7%9C%D7%A2%D7%A1%D7%A7%D7%99%D7%9D.html", destination: "/business-solutions", permanent: true },
      { source: "/%D7%A7%D7%A4%D7%94%D7%9C%D7%A2%D7%A1%D7%A7%D7%99%D7%9D-1.html", destination: "/business-solutions", permanent: true },
      // Distinct variant Google is still ranking for "קפה לעסקים" (950 impressions per
      // Search Console) — a dot before the "1" instead of a hyphen, so it wasn't
      // caught by the rule above and was falling through to the generic ".html"
      // catch-all (redirecting to "/" instead of the topically-matching page).
      { source: "/%D7%A7%D7%A4%D7%94%D7%9C%D7%A2%D7%A1%D7%A7%D7%99%D7%9D.1.html", destination: "/business-solutions", permanent: true },
      { source: "/JURA-WE8.html", destination: "/machines", permanent: true },
      { source: "/%D7%9E%D7%9B%D7%95%D7%A0%D7%95%D7%AA-%D7%A7%D7%A4%D7%94-%D7%A8%D7%90%D7%A9-%D7%90%D7%97%D7%93.html", destination: "/machines", permanent: true },
      { source: "/%D7%9E%D7%9B%D7%95%D7%A0%D7%95%D7%AA-%D7%90%D7%A1%D7%A4%D7%A8%D7%A1%D7%95.html", destination: "/machines", permanent: true },
      // --- הפניות 301 ממוקדות לפי דוח Search Console (31 עמודים שהיו מופנים לדף הבית) ---
      { source: "/%D7%9E%D7%9B%D7%95%D7%A0%D7%AA-NIVONA-520-%D7%A2%D7%9D-%D7%A7%D7%A4%D7%95%D7%A6-%D7%99%D7%A0%D7%98%D7%95%D7%A8-%D7%9E%D7%95%D7%91%D7%A0%D7%94-3-%D7%A7%D7%99%D7%9C%D7%95%D7%92%D7%A8%D7%9D-%D7%A7%D7%A4%D7%94-%D7%91%D7%90%D7%A1%D7%A4%D7%A7%D7%94-%D7%97%D7%95%D7%93%D7%A9%D7%99%D7%AA-%D7%A7%D7%91%D7%95%D7%A2%D7%94-%D7%95%D7%94%D7%9E%D7%9B%D7%95%D7%A0%D7%94-%D7%A9%D7%9C%D7%9B%D7%9D-%D7%9C%D7%AA%D7%9E%D7%99%D7%93.html", destination: "/business-solutions", permanent: true },
      { source: "/1-%D7%A7%D7%99%D7%9C%D7%95%D7%92%D7%A8%D7%9D-%D7%A7%D7%A4%D7%94-%D7%9E%D7%9B%D7%95%D7%A0%D7%AA-%D7%90%D7%A1%D7%A4%D7%A8%D7%A1%D7%95-%D7%9E%D7%A1%D7%95%D7%92-%D7%A4%D7%A1%D7%A7%D7%9C-%D7%9E%D7%97%D7%99%D7%A8-220-%D7%A9-%D7%97-%D7%9C%D7%97%D7%95%D7%93%D7%A9.html", destination: "/business-solutions", permanent: true },
      { source: "/500-%D7%92%D7%A8%D7%9D-%D7%A7%D7%A4%D7%94-%D7%9E%D7%9B%D7%95%D7%A0%D7%AA-%D7%90%D7%A1%D7%A4%D7%A8%D7%A1%D7%95-%D7%9E%D7%A1%D7%95%D7%92-%D7%A4%D7%A1%D7%A7%D7%9C-%D7%A2%D7%9D-%D7%9E%D7%A7%D7%A6%D7%99%D7%A3-%D7%97%D7%99%D7%A6%D7%95%D7%A0%D7%99-%D7%9E%D7%97%D7%99%D7%A8-210-%D7%A9-%D7%97-%D7%9C%D7%97%D7%95%D7%93%D7%A9.html", destination: "/business-solutions", permanent: true },
      { source: "/%D7%9E%D7%9B%D7%95%D7%A0%D7%94-%D7%9C%D7%90-%D7%A9%D7%9C%D7%99-%D7%9B%D7%9E%D7%95%D7%AA-%D7%9B%D7%95%D7%A1%D7%95%D7%AA.html", destination: "/business-solutions", permanent: true },
      { source: "/%D7%9E%D7%9B%D7%95%D7%A0%D7%94-%D7%A9%D7%9C%D7%99.html", destination: "/business-solutions", permanent: true },
      { source: "/3-%D7%A7%D7%99%D7%9C%D7%95%D7%92%D7%A8%D7%9D-%D7%A7%D7%A4%D7%94-%D7%9E%D7%9B%D7%95%D7%A0%D7%AA-%D7%90%D7%A1%D7%A4%D7%A8%D7%A1%D7%95-%D7%9E%D7%A1%D7%95%D7%92-%D7%A4%D7%A1%D7%A7%D7%9C-%D7%9E%D7%97%D7%99%D7%A8-390-%D7%A9-%D7%97-%D7%9C%D7%97%D7%95%D7%93%D7%A9.html", destination: "/business-solutions", permanent: true },
      { source: "/50-%D7%A2%D7%95%D7%91%D7%93%D7%99%D7%9D-8-%D7%A7%D7%99%D7%9C%D7%95-1030.html", destination: "/business-solutions", permanent: true },
      { source: "/%D7%9E%D7%9B%D7%95%D7%A0%D7%AA-%D7%A7%D7%A4%D7%94-%D7%99%D7%95%D7%A8%D7%94-ENA-8-%D7%93%D7%95%D7%A8-3.html", destination: "/machines/machine-ena8", permanent: true },
      { source: "/%D7%AA%D7%A7%D7%A0%D7%95%D7%9F.html", destination: "/terms", permanent: true },
      { source: "/%D7%94%D7%A6%D7%94%D7%A8%D7%AA-%D7%A0%D7%92%D7%99%D7%A9%D7%95%D7%AA.html", destination: "/accessibility", permanent: true },
      { source: "/Contact.html", destination: "/contact", permanent: true },
      { source: "/%D7%A7%D7%A4%D7%94-Platinum-%D7%9E%D7%A9%D7%A7%D7%9C-500-%D7%92%D7%A8%D7%9D.html", destination: "/beans/platinum-blend", permanent: true },
      { source: "/%D7%A7%D7%A4%D7%94-%D7%92%D7%99%D7%A0%D7%A5-Premium-%D7%9E%D7%A9%D7%A7%D7%9C-500-%D7%92%D7%A8%D7%9D-100-%D7%A2%D7%A8%D7%91%D7%99%D7%A7%D7%94.html", destination: "/beans/premium-blend", permanent: true },
      { source: "/%D7%A7%D7%95%D7%A1%D7%98%D7%94-%D7%A8%D7%99%D7%A7%D7%94-Costa-Rice-%D7%A2%D7%A8%D7%91%D7%99%D7%A7%D7%94-100-500-%D7%92%D7%A8%D7%9D.html", destination: "/beans/costa-rica", permanent: true },
      { source: "/%D7%9E%D7%9B%D7%95%D7%A0%D7%AA-%D7%A7%D7%A4%D7%94-%D7%A1%D7%95%D7%A4%D7%A8-%D7%90%D7%95%D7%98%D7%95%D7%9E%D7%98%D7%99%D7%AA-6-%D7%A7-%D7%92-%D7%A7%D7%A4%D7%94-%D7%9E%D7%AA%D7%90%D7%99%D7%9D-%D7%9C%D7%9E%D7%A9%D7%A8%D7%93-%D7%A2%D7%9D-%D7%9B-50-%D7%A2%D7%95%D7%91%D7%93%D7%99%D7%9D-%D7%9E%D7%97%D7%99%D7%A8-119-%D7%A9%D7%A7%D7%9C%D7%99%D7%9D-%D7%9C%D7%A7%D7%99%D7%9C%D7%95%D7%92%D7%A8%D7%9D.html", destination: "/business-solutions", permanent: true },
      { source: "/%D7%9B%D7%9E%D7%95%D7%AA-%D7%9B%D7%95%D7%A1%D7%95%D7%AA.html", destination: "/cups", permanent: true },
      { source: "/%D7%9E%D7%A6%D7%99%D7%90%D7%95%D7%9F-%D7%9E%D7%9B%D7%95%D7%A0%D7%95%D7%AA-%D7%9E%D7%A9%D7%95%D7%9E%D7%A9%D7%95%D7%AA.html", destination: "/bargains", permanent: true },
      { source: "/%D7%91%D7%A8%D7%96%D7%99%D7%9C-%D7%A1%D7%A8%D7%93%D7%95-100-%D7%A2%D7%A8%D7%91%D7%99%D7%A7%D7%94-500-%D7%92%D7%A8%D7%9D-Brazil-Cerado.html", destination: "/beans/brazil-cerrado", permanent: true },
      { source: "/ECM-Barista-professional-coffee-machine-%D7%90%D7%99-%D7%A1%D7%99-%D7%90%D7%9D-%D7%91%D7%90%D7%A8%D7%99%D7%A1%D7%98%D7%94-%D7%9E%D7%9B%D7%95%D7%A0%D7%AA-%D7%A7%D7%A4%D7%94-%D7%9E%D7%A7%D7%A6%D7%95%D7%A2%D7%99%D7%AA.html", destination: "/machines", permanent: true },
      { source: "/3-%D7%A7%D7%99%D7%9C%D7%95%D7%92%D7%A8%D7%9D-%D7%A7%D7%A4%D7%94-%D7%9E%D7%9B%D7%95%D7%A0%D7%AA-%D7%90%D7%A1%D7%A4%D7%A8%D7%A1%D7%95-%D7%9E%D7%A1%D7%95%D7%92-%D7%A4%D7%A1%D7%A7%D7%9C-%D7%A2%D7%9D-%D7%9E%D7%A7%D7%A6%D7%99%D7%A3-%D7%97%D7%99%D7%A6%D7%95%D7%A0%D7%99-%D7%9E%D7%97%D7%99%D7%A8-410-%D7%A9-%D7%97-%D7%9C%D7%97%D7%95%D7%93%D7%A9.html", destination: "/business-solutions", permanent: true },
      { source: "/1-5.html", destination: "/", permanent: true },
      { source: "/%D7%9E%D7%91%D7%A6%D7%A2-300-%D7%A7%D7%A4%D7%A1%D7%95%D7%9C%D7%95%D7%AA.html", destination: "/", permanent: true },
      { source: "/%D7%A7%D7%A4%D7%94-Silver-%D7%9E%D7%A9%D7%A7%D7%9C-500-%D7%92%D7%A8%D7%9D.html", destination: "/beans/silver-blend", permanent: true },
      { source: "/%D7%A7%D7%95%D7%9C%D7%95%D7%9E%D7%91%D7%99%D7%94-Colombia-%D7%A2%D7%A8%D7%91%D7%99%D7%A7%D7%94-100-500-%D7%92%D7%A8%D7%9D.html", destination: "/beans/colombia-supremo", permanent: true },
      { source: "/%D7%99%D7%93%D7%A0%D7%99%D7%AA-1.html", destination: "/", permanent: true },
      { source: "/%D7%91%D7%A8%D7%96%D7%99%D7%9C-%D7%A1%D7%A8%D7%93%D7%95-100-%D7%A2%D7%A8%D7%91%D7%99%D7%A7%D7%94-Brazil-Cerado.html", destination: "/beans/brazil-cerrado", permanent: true },
      { source: "/%D7%9E%D7%9B%D7%95%D7%A0%D7%95%D7%AA-%D7%A7%D7%A4%D7%94-%D7%A9%D7%A0%D7%99-%D7%A8%D7%90%D7%A9%D7%99%D7%9D.html", destination: "/machines", permanent: true },
      { source: "/%D7%9E%D7%9B%D7%95%D7%A0%D7%AA-%D7%90%D7%A1%D7%A4%D7%A8%D7%A1%D7%95.html", destination: "/machines", permanent: true },
      { source: "/%D7%A7%D7%A4%D7%94-Gold-%D7%9E%D7%A9%D7%A7%D7%9C-500-%D7%92%D7%A8%D7%9D.html", destination: "/beans/espresso-blend", permanent: true },
      { source: "/1-5-%D7%A7%D7%99%D7%9C%D7%95%D7%92%D7%A8%D7%9D-%D7%A7%D7%A4%D7%94-%D7%9E%D7%9B%D7%95%D7%A0%D7%AA-%D7%90%D7%A1%D7%A4%D7%A8%D7%A1%D7%95-%D7%9E%D7%A1%D7%95%D7%92-%D7%A4%D7%A1%D7%A7%D7%9C-%D7%9E%D7%97%D7%99%D7%A8-260-%D7%A9-%D7%97-%D7%9C%D7%97%D7%95%D7%93%D7%A9.html", destination: "/business-solutions", permanent: true },
      { source: "/%D7%9B%D7%95%D7%A1%D7%95%D7%AA-%D7%A0%D7%99%D7%99%D7%A8-%D7%94%D7%9E%D7%A9%D7%9A.html", destination: "/cups", permanent: true },
      { source: "/%D7%9E%D7%9B%D7%95%D7%A0%D7%AA-%D7%90%D7%A1%D7%A4%D7%A8%D7%A1%D7%95-%D7%A1%D7%95%D7%A4%D7%A8-%D7%90%D7%95%D7%98%D7%95%D7%9E%D7%98%D7%99%D7%AA-510-%D7%A9%D7%A7%D7%9C%D7%99%D7%9D-%D7%9C%D7%97%D7%95%D7%93%D7%A9-%D7%A2%D7%91%D7%95%D7%A8-%D7%A7%D7%A4%D7%94-%D7%9C%D7%A9%D7%A0%D7%94-%D7%95%D7%9E%D7%9B%D7%95%D7%A0%D7%94.html", destination: "/business-solutions", permanent: true },
      { source: "/%D7%A7%D7%95%D7%A1%D7%98%D7%94-%D7%A8%D7%99%D7%A7%D7%94-Costa-Rice-%D7%A2%D7%A8%D7%91%D7%99%D7%A7%D7%94-100.html", destination: "/beans/costa-rica", permanent: true },
      { source: "/2000-%D7%9B%D7%95%D7%A1%D7%95%D7%AA-%D7%A0%D7%99%D7%99%D7%A8-%D7%A2%D7%9D-%D7%94%D7%93%D7%A4%D7%A1%D7%94.html", destination: "/cups", permanent: true },
      { source: "/%D7%94%D7%90%D7%95%D7%A1-%D7%91%D7%9C%D7%A0%D7%93-House-Blend.html", destination: "/beans/single-origin-ethiopia", permanent: true },
      { source: "/Profitec-PROT64-%D7%9E%D7%98%D7%97%D7%A0%D7%AA-%D7%A7%D7%A4%D7%94-%D7%A4%D7%A8%D7%95%D7%A4%D7%99%D7%98%D7%A7.html", destination: "/machines", permanent: true },
      // --- הפניות 301 נוספות מהאתר הישן (עמודים אמיתיים שעדיין לא היו ממופים) ---
      { source: "/%D7%91%D7%9C%D7%95%D7%92.html", destination: "/blog", permanent: true },
      { source: "/%D7%90%D7%AA%D7%99%D7%95%D7%A4%D7%99%D7%94-%D7%A1%D7%99%D7%93%D7%9E%D7%95-Ethiopia-Sidamo-%D7%A2%D7%A8%D7%91%D7%99%D7%A7%D7%94-100-500-%D7%92%D7%A8%D7%9D.html", destination: "/beans/ethiopia", permanent: true },
      { source: "/%D7%A7%D7%95%D7%9C%D7%95%D7%9E%D7%91%D7%99%D7%94-Colombia-%D7%A2%D7%A8%D7%91%D7%99%D7%A7%D7%94-100.html", destination: "/beans/colombia-supremo", permanent: true },
      { source: "/%D7%92%D7%95%D7%9C%D7%93-GOLD.html", destination: "/beans/espresso-blend", permanent: true },
      { source: "/%D7%A7%D7%A4%D7%94-%D7%92%D7%99%D7%A0%D7%A5-%D7%A7%D7%A4%D7%94-%D7%92%D7%95%D7%9C%D7%93-Gold-%D7%9E%D7%A9%D7%A7%D7%9C-250-%D7%92%D7%A8%D7%9D-%D7%A7%D7%A4%D7%94-%D7%98%D7%97%D7%95%D7%9F.html", destination: "/beans/espresso-blend", permanent: true },
      { source: "/%D7%A7%D7%A4%D7%94-%D7%92%D7%99%D7%A0%D7%A5-House-Blend-%D7%9E%D7%A9%D7%A7%D7%9C-250-%D7%92%D7%A8%D7%9D.html", destination: "/beans/single-origin-ethiopia", permanent: true },
      { source: "/%D7%A4%D7%A8%D7%99%D7%9E%D7%99%D7%95%D7%9D-Premium.html", destination: "/beans/premium-blend", permanent: true },
      { source: "/%D7%A4%D7%A8%D7%99%D7%9E%D7%99%D7%95%D7%9D-%D7%A4%D7%9C%D7%95%D7%A1-Premium.html", destination: "/beans/premium-plus-blend", permanent: true },
      { source: "/%D7%A7%D7%A4%D7%94%D7%92%D7%99%D7%A0%D7%A5Premium%D7%9E%D7%A9%D7%A7%D7%9C1%D7%A7%D7%99%D7%9C%D7%95%D7%92%D7%A8%D7%9D100%D7%A2%D7%A8%D7%91%D7%99%D7%A7%D7%94.html", destination: "/beans/premium-blend", permanent: true },
      { source: "/%D7%A7%D7%A4%D7%94-%D7%92%D7%99%D7%A0%D7%A5-Premium-%D7%9E%D7%A9%D7%A7%D7%9C-1-%D7%A7%D7%99%D7%9C%D7%95%D7%92%D7%A8%D7%9D-100-%D7%A2%D7%A8%D7%91%D7%99%D7%A7%D7%94.html", destination: "/beans/premium-blend", permanent: true },
      { source: "/Premiumplus500.html", destination: "/beans/premium-plus-blend", permanent: true },
      { source: "/%D7%A7%D7%A4%D7%94-Platinum-%D7%9E%D7%A9%D7%A7%D7%9C-1-%D7%A7%D7%99%D7%9C%D7%95%D7%92%D7%A8%D7%9D.html", destination: "/beans/platinum-blend", permanent: true },
      { source: "/%D7%A7%D7%A4%D7%94-Silver-%D7%9E%D7%A9%D7%A7%D7%9C-1-%D7%A7%D7%99%D7%9C%D7%95%D7%92%D7%A8%D7%9D.html", destination: "/beans/silver-blend", permanent: true },
      { source: "/%D7%A1%D7%98-%D7%98%D7%A2%D7%99%D7%9E%D7%95%D7%AA-%D7%A7%D7%A4%D7%94.html", destination: "/beans", permanent: true },
      { source: "/%D7%A7%D7%A4%D7%A1%D7%95%D7%9C%D7%95%D7%AA.html", destination: "/beans", permanent: true },
      { source: "/%D7%9B%D7%95%D7%A1%D7%95%D7%AA-%D7%9E%D7%9E%D7%95%D7%AA%D7%92%D7%95%D7%AA-%D7%9C%D7%A2%D7%A1%D7%A7%D7%99%D7%9D.html", destination: "/cups", permanent: true },
      { source: "/%D7%9B%D7%95%D7%A1%D7%95%D7%AA-%D7%A0%D7%99%D7%99%D7%A8%D7%9E%D7%9E%D7%95%D7%AA%D7%92%D7%95%D7%AA.html", destination: "/cups", permanent: true },
      { source: "/3000-%D7%9B%D7%95%D7%A1%D7%95%D7%AA-%D7%A0%D7%99%D7%99%D7%A8-%D7%A2%D7%9D-%D7%94%D7%93%D7%A4%D7%A1%D7%94.html", destination: "/cups", permanent: true },
      { source: "/500-%D7%9B%D7%95%D7%A1%D7%95%D7%AA-%D7%A0%D7%99%D7%99%D7%A8-%D7%A2%D7%9D-%D7%94%D7%93%D7%A4%D7%A1%D7%94.html", destination: "/cups", permanent: true },
      { source: "/5000-%D7%9B%D7%95%D7%A1%D7%95%D7%AA-%D7%A0%D7%99%D7%99%D7%A8-%D7%A2%D7%9D-%D7%94%D7%93%D7%A4%D7%A1%D7%94.html", destination: "/cups", permanent: true },
      { source: "/10000-%D7%9B%D7%95%D7%A1%D7%95%D7%AA-%D7%A0%D7%99%D7%99%D7%A8-%D7%A2%D7%9D-%D7%94%D7%93%D7%A4%D7%A1%D7%94.html", destination: "/cups", permanent: true },
      { source: "/%D7%A4%D7%AA%D7%A8%D7%95%D7%9F-%D7%9B%D7%95%D7%9C%D7%9C-%D7%9C%D7%91%D7%AA%D7%99-%D7%A7%D7%A4%D7%94.html", destination: "/business-solutions", permanent: true },
      { source: "/%D7%A4%D7%AA%D7%A8%D7%95%D7%A0%D7%95%D7%AA-%D7%A7%D7%A4%D7%94-%D7%9C%D7%91%D7%AA%D7%99-%D7%A7%D7%A4%D7%94.html", destination: "/business-solutions", permanent: true },
      { source: "/%D7%A7%D7%A4%D7%94-%D7%9C%D7%9E%D7%A9%D7%A8%D7%931.html", destination: "/business-solutions", permanent: true },
      { source: "/%D7%A7%D7%A4%D7%94-%D7%9C%D7%A2%D7%A1%D7%A7%D7%99%D7%9D-%D7%98%D7%A4%D7%A1%D7%99-%D7%94%D7%96%D7%9E%D7%A0%D7%94.html", destination: "/business-solutions", permanent: true },
      { source: "/JURA-E8.html", destination: "/machines/jura-e8", permanent: true },
      { source: "/JURA-X8.html", destination: "/bargains/used-jura-x8", permanent: true },
      { source: "/Melitta-Solo.html", destination: "/machines/melitta-solo-silver", permanent: true },
      { source: "/CafeRomatica-1030-Nivona-%D7%9B%D7%95%D7%9C%D7%9C-3-%D7%A7%D7%99%D7%9C%D7%95-%D7%A7%D7%A4%D7%94-%D7%92%D7%99%D7%A0%D7%A5.html", destination: "/bargains", permanent: true },
      { source: "/NIVONA-CafeRomatica-520-%D7%9B%D7%95%D7%9C%D7%9C-3-%D7%A7%D7%99%D7%9C%D7%95%D7%92%D7%A8%D7%9D-%D7%A7%D7%A4%D7%94-%D7%92%D7%99%D7%A0%D7%A5-%D7%9E%D7%AA%D7%A0%D7%94.html", destination: "/bargains", permanent: true },
      { source: "/NIVONA-CafeRomatica-758.html", destination: "/bargains", permanent: true },
      // --- הפניות נוספות מדוח 404 טרי (24.8.2026) — תוכן אמיתי שעדיין לא מופה ---
      { source: "/NIVONA-520.html", destination: "/business-solutions", permanent: true },
      { source: "/%D7%9B%D7%95%D7%A1%D7%95%D7%AA-%D7%A0%D7%99%D7%99%D7%A8-%D7%9E%D7%95%D7%93%D7%A4%D7%A1%D7%95%D7%AA.html", destination: "/cups", permanent: true },
      { source: "/%D7%9E%D7%95%D7%A6%D7%A8%D7%99-%D7%A7%D7%A4%D7%94.html", destination: "/beans", permanent: true },
      { source: "/%D7%A7%D7%A4%D7%94-%D7%92%D7%99%D7%A0%D7%A5-Premium.html", destination: "/beans/premium-blend", permanent: true },
      { source: "/%D7%A7%D7%A4%D7%94-%D7%92%D7%99%D7%A0%D7%A5-GOLD.html", destination: "/beans/espresso-blend", permanent: true },
      // הצעות מנוי/השכרה חודשית ישנות (מכונה + קפה במחיר קבוע לחודש)
      { source: "/%D7%9E%D7%9B%D7%95%D7%A0%D7%AA-%D7%90%D7%A1%D7%A4%D7%A8%D7%A1%D7%95-%D7%A4%D7%A1%D7%A7%D7%9C-%D7%9E%D7%A7%D7%A6%D7%99%D7%A3-%D7%97%D7%99%D7%A6%D7%95%D7%A0%D7%99-290-%D7%A9%D7%A7%D7%9C%D7%99%D7%9D-%D7%9C%D7%97%D7%95%D7%93%D7%A9-%D7%A2%D7%91%D7%95%D7%A8-%D7%A7%D7%A4%D7%94-%D7%9C%D7%A9%D7%A0%D7%94-%D7%95%D7%9E%D7%9B%D7%95%D7%A0%D7%94.html", destination: "/business-solutions/rental", permanent: true },
      { source: "/1-%D7%A7%D7%99%D7%9C%D7%95%D7%92%D7%A8%D7%9D-%D7%A7%D7%A4%D7%94-%D7%9E%D7%9B%D7%95%D7%A0%D7%AA-%D7%90%D7%A1%D7%A4%D7%A8%D7%A1%D7%95-%D7%9E%D7%A1%D7%95%D7%92-%D7%A4%D7%A1%D7%A7%D7%9C-%D7%A2%D7%9D-%D7%9E%D7%A7%D7%A6%D7%99%D7%A3-%D7%97%D7%99%D7%A6%D7%95%D7%A0%D7%99-%D7%9E%D7%97%D7%99%D7%A8-230-%D7%A9-%D7%97-%D7%9C%D7%97%D7%95%D7%93%D7%A9.html", destination: "/business-solutions/rental", permanent: true },
      { source: "/%D7%9E%D7%9B%D7%95%D7%A0%D7%AA-%D7%90%D7%A1%D7%A4%D7%A8%D7%A1%D7%95-%D7%A4%D7%A1%D7%A7%D7%9C-%D7%9E%D7%A7%D7%A6%D7%99%D7%A3-%D7%97%D7%99%D7%A6%D7%95%D7%A0%D7%99-320-%D7%A9%D7%A7%D7%9C%D7%99%D7%9D-%D7%9C%D7%97%D7%95%D7%93%D7%A9-%D7%A2%D7%91%D7%95%D7%A8-%D7%A7%D7%A4%D7%94-%D7%9C%D7%A9%D7%A0%D7%94-%D7%95%D7%9E%D7%9B%D7%95%D7%A0%D7%94.html", destination: "/business-solutions/rental", permanent: true },
      { source: "/3-%D7%A7%D7%99%D7%9C%D7%95%D7%92%D7%A8%D7%9D-%D7%A7%D7%A4%D7%94-%D7%9E%D7%9B%D7%95%D7%A0%D7%AA-%D7%90%D7%A1%D7%A4%D7%A8%D7%A1%D7%95-%D7%9E%D7%A1%D7%95%D7%92-NIVONA-%D7%A9%D7%95%D7%95%D7%A6%D7%A8%D7%99%D7%AA-%D7%A2%D7%9D-%D7%9E%D7%A7%D7%A6%D7%99%D7%A3-%D7%90%D7%95%D7%98%D7%95%D7%9E%D7%98%D7%99-%D7%9E%D7%95%D7%91%D7%A0%D7%94-%D7%9E%D7%97%D7%99%D7%A8-490-%D7%A9-%D7%97-%D7%9C%D7%97%D7%95%D7%93%D7%A9.html", destination: "/business-solutions/rental", permanent: true },
      { source: "/%D7%9E%D7%9B%D7%95%D7%A0%D7%AA-%D7%90%D7%A1%D7%A4%D7%A8%D7%A1%D7%95-%D7%A1%D7%95%D7%A4%D7%A8-%D7%90%D7%95%D7%98%D7%95%D7%9E%D7%98%D7%99%D7%AA-380-%D7%A9%D7%A7%D7%9C%D7%99%D7%9D-%D7%9C%D7%97%D7%95%D7%93%D7%A9-%D7%A2%D7%91%D7%95%D7%A8-%D7%A7%D7%A4%D7%94-%D7%9C%D7%A9%D7%A0%D7%94-%D7%95%D7%9E%D7%9B%D7%95%D7%A0%D7%94.html", destination: "/business-solutions/rental", permanent: true },
      { source: "/1-%D7%A7%D7%99%D7%9C%D7%95%D7%92%D7%A8%D7%9D-%D7%A7%D7%A4%D7%94-%D7%9E%D7%97%D7%99%D7%A8-120-%D7%A9-%D7%97-%D7%9C%D7%97%D7%95%D7%93%D7%A9.html", destination: "/business-solutions/rental", permanent: true },
      { source: "/1-5-%D7%A7%D7%99%D7%9C%D7%95%D7%92%D7%A8%D7%9D-%D7%A7%D7%A4%D7%94-%D7%9E%D7%9B%D7%95%D7%A0%D7%AA-%D7%90%D7%A1%D7%A4%D7%A8%D7%A1%D7%95-%D7%9E%D7%A1%D7%95%D7%92-%D7%A4%D7%A1%D7%A7%D7%9C-%D7%A2%D7%9D-%D7%9E%D7%A7%D7%A6%D7%99%D7%A3-%D7%97%D7%99%D7%A6%D7%95%D7%A0%D7%99-%D7%9E%D7%97%D7%99%D7%A8-280-%D7%A9-%D7%97-%D7%9C%D7%97%D7%95%D7%93%D7%A9.html", destination: "/business-solutions/rental", permanent: true },
      { source: "/%D7%9E%D7%9B%D7%95%D7%A0%D7%AA-%D7%90%D7%A1%D7%A4%D7%A8%D7%A1%D7%95-%D7%A2%D7%9D-%D7%A7%D7%A4%D7%95%D7%A6-%D7%99%D7%A0%D7%98%D7%95%D7%A8-295-%D7%A9%D7%A7%D7%9C%D7%99%D7%9D-%D7%9C%D7%97%D7%95%D7%93%D7%A9-%D7%A2%D7%91%D7%95%D7%A8-%D7%A7%D7%A4%D7%94-%D7%9C%D7%A9%D7%A0%D7%94-%D7%95%D7%9E%D7%9B%D7%95%D7%A0%D7%94.html", destination: "/business-solutions/rental", permanent: true },
      { source: "/3-%D7%A7%D7%99%D7%9C%D7%95%D7%92%D7%A8%D7%9D-%D7%A7%D7%A4%D7%94-%D7%9E%D7%97%D7%99%D7%A8-280-%D7%A9-%D7%97-%D7%9C%D7%97%D7%95%D7%93%D7%A9-%D7%9E%D7%A1%D7%A4%D7%99%D7%A7-%D7%9C-%D7%91%D7%99%D7%9F-400-300-%D7%9B%D7%95%D7%A1%D7%95%D7%AA-%D7%A7%D7%A4%D7%94.html", destination: "/business-solutions/rental", permanent: true },
      { source: "/%D7%9E%D7%9B%D7%95%D7%A0%D7%AA-%D7%90%D7%A1%D7%A4%D7%A8%D7%A1%D7%95-%D7%A1%D7%95%D7%A4%D7%A8-%D7%90%D7%95%D7%98%D7%95%D7%9E%D7%98%D7%99%D7%AA-350-%D7%A9%D7%A7%D7%9C%D7%99%D7%9D-%D7%9C%D7%97%D7%95%D7%93%D7%A9-%D7%A2%D7%91%D7%95%D7%A8-%D7%A7%D7%A4%D7%94-%D7%9C%D7%A9%D7%A0%D7%94-%D7%95%D7%9E%D7%9B%D7%95%D7%A0%D7%94.html", destination: "/business-solutions/rental", permanent: true },
      { source: "/1-5-%D7%A7%D7%99%D7%9C%D7%95%D7%92%D7%A8%D7%9D-%D7%A7%D7%A4%D7%94-%D7%9E%D7%9B%D7%95%D7%A0%D7%AA-%D7%90%D7%A1%D7%A4%D7%A8%D7%A1%D7%95-%D7%9E%D7%A1%D7%95%D7%92-NIVONA-%D7%A9%D7%95%D7%95%D7%A6%D7%A8%D7%99%D7%AA-%D7%A1%D7%95%D7%A4%D7%A8-%D7%90%D7%95%D7%98%D7%95%D7%9E%D7%98%D7%99%D7%AA-%E2%80%93-%D7%A7%D7%A4%D7%94-%D7%94%D7%A4%D7%95%D7%9A-%D7%91%D7%9C%D7%97%D7%99%D7%A6%D7%AA-%D7%9B%D7%A4%D7%AA%D7%95%D7%A8-%D7%90%D7%97%D7%AA-%D7%9E%D7%97%D7%99%D7%A8-480-%D7%A9-%D7%97-%D7%9C%D7%97%D7%95%D7%93%D7%A9.html", destination: "/business-solutions/rental", permanent: true },
      { source: "/500-%D7%92%D7%A8%D7%9D-%D7%A7%D7%A4%D7%94-%D7%9E%D7%97%D7%99%D7%A8-100-%D7%A9-%D7%97-%D7%9C%D7%97%D7%95%D7%93%D7%A9.html", destination: "/business-solutions/rental", permanent: true },
      { source: "/%D7%9E%D7%9B%D7%95%D7%A0%D7%AA-%D7%A7%D7%A4%D7%94-%D7%A1%D7%95%D7%A4%D7%A8-%D7%90%D7%95%D7%98%D7%95%D7%9E%D7%98%D7%99%D7%AA-%D7%9E%D7%99%D7%A0%D7%99%D7%9E%D7%95%D7%9D-4-%D7%A7-%D7%92-%D7%A7%D7%A4%D7%94-%D7%9C%D7%97%D7%95%D7%93%D7%A9-%D7%9E%D7%AA%D7%90%D7%99%D7%9D-%D7%9C%D7%A9%D7%99%D7%9E%D7%95%D7%A9-%D7%A9%D7%9C-%D7%91%D7%99%D7%9F-25-40-%D7%9B%D7%95%D7%A1%D7%95%D7%AA-%D7%91%D7%99%D7%95%D7%9D.html", destination: "/business-solutions/rental", permanent: true },
      { source: "/%D7%94%D7%A6%D7%A2%D7%95%D7%AA-%D7%92%D7%93%D7%95%D7%9C%D7%95%D7%AA-1.html", destination: "/business-solutions", permanent: true },
      // מכונות/מטחנות מקצועיות ישנות שכבר לא במלאי — הכתובת הכי קרובה שקיימת היום
      { source: "/%D7%9E%D7%9B%D7%95%D7%A0%D7%AA-%D7%A7%D7%A4%D7%94-%D7%9C%D7%91%D7%99%D7%AA.html", destination: "/machines", permanent: true },
      { source: "/Bezzera-BB012-Coffee-Grinder-%D7%9E%D7%98%D7%97%D7%A0%D7%AA-%D7%A7%D7%A4%D7%94-%D7%91%D7%96%D7%A8%D7%94-%D7%A2%D7%9D-%D7%9E%D7%97%D7%9C%D7%A7-%D7%9E%D7%A0%D7%95%D7%AA.html", destination: "/machines", permanent: true },
      { source: "/%D7%9E%D7%98%D7%97%D7%A0%D7%AA-%D7%A7%D7%A4%D7%94-%D7%9C%D7%94-%D7%A4%D7%91%D7%95%D7%A0%D7%99-La-Pavoni-KUBE-MILL.html", destination: "/machines", permanent: true },
      { source: "/Bezzera-Elisse-PM-3GR-Professional-Coffee-Machine-%D7%9E%D7%9B%D7%95%D7%A0%D7%AA-%D7%A7%D7%A4%D7%94-%D7%9E%D7%A7%D7%A6%D7%95%D7%A2%D7%99%D7%AA-%D7%91%D7%96%D7%A8%D7%94.html", destination: "/machines", permanent: true },
      { source: "/WIZARD-1.html", destination: "/machines", permanent: true },
      { source: "/La-Marzocco-Linea-Mini-%D7%9E%D7%9B%D7%95%D7%A0%D7%AA-%D7%A7%D7%A4%D7%94-%D7%9E%D7%A7%D7%A6%D7%95%D7%A2%D7%99%D7%AA-%D7%9C%D7%94-%D7%9E%D7%A8%D7%96%D7%95%D7%A7%D7%95.html", destination: "/machines/kedma-lamarzocco-linea-mini", permanent: true },
      { source: "/%D7%9E%D7%9B%D7%95%D7%A0%D7%94-%D7%A7%D7%A4%D7%94-%D7%9E%D7%A7%D7%A6%D7%95%D7%A2%D7%99%D7%AA-%D7%91%D7%96%D7%A8%D7%94-BEZZERA-B2016-DE-1GR.html", destination: "/machines", permanent: true },
      { source: "/Bezzera-Strega-S-Professional-Coffee-Machine-%D7%9E%D7%9B%D7%95%D7%A0%D7%AA-%D7%A7%D7%A4%D7%94-%D7%9E%D7%A7%D7%A6%D7%95%D7%A2%D7%99%D7%AA-%D7%91%D7%96%D7%A8%D7%94-1.html", destination: "/machines", permanent: true },
      { source: "/ECM-Casa-Speciale-Coffee-Grinder-%D7%9E%D7%98%D7%97%D7%A0%D7%AA-%D7%A7%D7%A4%D7%94-%D7%90%D7%99-%D7%A1%D7%99-%D7%90%D7%9D-%D7%A7%D7%90%D7%A1%D7%94-%D7%A1%D7%A4%D7%A6%D7%99%D7%90%D7%9C.html", destination: "/machines", permanent: true },
      { source: "/ECM-S-Automatik-64-Coffee-Grinder-%D7%9E%D7%98%D7%97%D7%A0%D7%AA-%D7%A7%D7%A4%D7%94-%D7%90%D7%99-%D7%A1%D7%99-%D7%90%D7%9D.html", destination: "/machines", permanent: true },
      { source: "/%D7%9E%D7%9B%D7%95%D7%A0%D7%AA-%D7%A7%D7%A4%D7%94-%D7%9E%D7%A7%D7%A6%D7%95%D7%A2%D7%99%D7%AA-ECM-SYNCHRONIKA.html", destination: "/machines", permanent: true },
      { source: "/Bezzera-BB012-Coffee-Grinder-TM-%D7%9E%D7%98%D7%97%D7%A0%D7%AA-%D7%A7%D7%A4%D7%94-%D7%91%D7%96%D7%A8%D7%94.html", destination: "/machines", permanent: true },
      { source: "/ECM-Classika-PID-professional-coffee-machine-%D7%90%D7%99-%D7%A1%D7%99-%D7%90%D7%9D-%D7%A7%D7%9C%D7%90%D7%A1%D7%99%D7%A7%D7%94-%D7%A4%D7%99-%D7%90%D7%99-%D7%93%D7%99-%D7%9E%D7%9B%D7%95%D7%A0%D7%AA-%D7%A7%D7%A4%D7%94-%D7%9E%D7%A7%D7%A6%D7%95%D7%A2%D7%99%D7%AA.html", destination: "/machines", permanent: true },
      { source: "/Bezzera-BB005-Coffee-Grinder-%D7%9E%D7%98%D7%97%D7%A0%D7%AA-%D7%A7%D7%A4%D7%94-%D7%91%D7%96%D7%A8%D7%94.html", destination: "/machines", permanent: true },
      { source: "/%D7%9E%D7%98%D7%97%D7%A0%D7%95%D7%AA-%D7%A7%D7%A4%D7%94-1.html", destination: "/machines", permanent: true },
      { source: "/%D7%9E%D7%9B%D7%95%D7%A0%D7%AA-%D7%90%D7%A1%D7%A4%D7%A8%D7%A1%D7%95-%D7%9E%D7%93%D7%92%D7%9D-Pascale-Coffee-Tea.html", destination: "/machines", permanent: true },
      { source: "/Bezzera-3G-B2013-Professional-Coffee-Machine-%D7%9E%D7%9B%D7%95%D7%A0%D7%AA-%D7%A7%D7%A4%D7%94-%D7%9E%D7%A7%D7%A6%D7%95%D7%A2%D7%99%D7%AA-%D7%91%D7%96%D7%A8%D7%94.html", destination: "/machines", permanent: true },
      { source: "/Bezzera-BZ10-Professional-Coffee-Machine-%D7%9E%D7%9B%D7%95%D7%A0%D7%AA-%D7%A7%D7%A4%D7%94-%D7%9E%D7%A7%D7%A6%D7%95%D7%A2%D7%99%D7%AA-%D7%91%D7%96%D7%A8%D7%94.html", destination: "/machines", permanent: true },
      { source: "/Ditting-KFR-1203-%D7%9E%D7%98%D7%97%D7%A0%D7%AA-%D7%A7%D7%A4%D7%94-%D7%97%D7%A9%D7%9E%D7%9C%D7%99%D7%AA-%D7%93%D7%99%D7%98%D7%99%D7%A0%D7%92-%D7%A9%D7%97%D7%95%D7%A8%D7%94.html", destination: "/machines", permanent: true },
      { source: "/%D7%9E%D7%9B%D7%95%D7%A0%D7%AA-%D7%A7%D7%A4%D7%94-%D7%9E%D7%A7%D7%A6%D7%95%D7%A2%D7%99%D7%AA-%D7%A2%D7%9D-%D7%9E%D7%98%D7%97%D7%A0%D7%94-Isomac-Zaffiro-Bis-%D7%A2%D7%A8%D7%9B%D7%AA-%D7%9E%D7%AA%D7%A0%D7%95%D7%AA.html", destination: "/machines", permanent: true },
      { source: "/%D7%9E%D7%9B%D7%95%D7%A0%D7%AA-%D7%A7%D7%A4%D7%94-%D7%9E%D7%A7%D7%A6%D7%95%D7%A2%D7%99%D7%AA-BEZZERA-MATRIX-MN-MANUAL-DOSAGE-1-GR.html", destination: "/machines", permanent: true },
      { source: "/ECM-Casa-Coffee-Grinder-%D7%9E%D7%98%D7%97%D7%A0%D7%AA-%D7%A7%D7%A4%D7%94-%D7%90%D7%99-%D7%A1%D7%99-%D7%90%D7%9D-%D7%A7%D7%90%D7%A1%D7%94.html", destination: "/machines", permanent: true },
      // --- הפניות נוספות ממפת ה-404 המלאה (135 כתובות, ייצוא 21.8.2026) ---
      { source: "/%D7%9E%D7%9B%D7%95%D7%A0%D7%95%D7%AA-%D7%A7%D7%A4%D7%94-%D7%A9%D7%9C%D7%95%D7%A9%D7%94-%D7%A8%D7%90%D7%A9%D7%99%D7%9D.html", destination: "/machines", permanent: true },
      { source: "/%D7%A7%D7%A4%D7%94-%D7%92%D7%99%D7%A0%D7%A5-HOUSE-BLEND.html", destination: "/beans/single-origin-ethiopia", permanent: true },
      { source: "/%D7%A7%D7%A4%D7%94-House-Blend-%D7%9E%D7%A9%D7%A7%D7%9C-500-%D7%92%D7%A8%D7%9D.html", destination: "/beans/single-origin-ethiopia", permanent: true },
      { source: "/%D7%A1%D7%98-50-%D7%A7%D7%A4%D7%A1%D7%95%D7%9C%D7%95%D7%AA-%D7%9B%D7%95%D7%9C%D7%9C-%D7%93%D7%9E%D7%99-%D7%9E%D7%A9%D7%9C%D7%95%D7%97-%D7%9E%D7%91%D7%A6%D7%A2.html", destination: "/beans", permanent: true },
      { source: "/%D7%90%D7%95%D7%98%D7%95%D7%9E%D7%98%D7%99%D7%AA.html", destination: "/machines", permanent: true },
      // רשת ביטחון: כל עמוד .html ישן אחר מופנה לדף הבית במקום 404
      { source: "/:path((?!google).*\\.html)", destination: "/", permanent: true },
      // --- שינויי slug למוצרים (מזהים אקראיים/שבורים -> slugs ידידותיים ל-SEO) ---
      { source: "/machines/machine-%20LeLitPL042EMI", destination: "/machines/machine-lelit-pl042emi", permanent: true },
      { source: "/machines/machine-\\+LeLitPL042EMI", destination: "/machines/machine-lelit-pl042emi", permanent: true },
      { source: "/machines/machine-mpwn3y4d", destination: "/machines/machine-wmf950s", permanent: true },
      { source: "/bargains/used-mptoa8d4", destination: "/bargains/used-nivona-572", permanent: true },
      { source: "/bargains/used-mptomi3u", destination: "/bargains/used-nivona-573", permanent: true },
      { source: "/bargains/used-mptov7k3", destination: "/bargains/used-melitta-solo", permanent: true },
      { source: "/bargains/used-mrkgmn3g", destination: "/bargains/used-jura-x8", permanent: true },
      { source: "/bargains/used-mrkgrcrp", destination: "/bargains/used-jura-e8", permanent: true },
      { source: "/bargains/used-mrkgx716", destination: "/bargains/used-milk-fridge", permanent: true },
      // דלונגי: דגמים שאינם במחירון ה-PDF הוסרו מהאתר
      { source: "/machines/coffeeman-delonghi-dedica-maestro-plus", destination: "/machines", permanent: true },
      { source: "/machines/coffeeman-delonghi-la-specialista-arte-evo", destination: "/machines", permanent: true },
      // The 3 "slug uniformity" rules that used to live here (uppercase ->
      // lowercase variants of machine-marax / machine-pl41em / used-b2016gr1)
      // were removed: Next.js matches redirect sources case-insensitively,
      // so each one also matched — and redirected to — its own already-
      // lowercase destination, an infinite 308 loop (ERR_TOO_MANY_REDIRECTS)
      // on these 3 real, currently-linked, currently-indexed product pages.
      // Verified live with `next build && next start` + curl.
    ];
  },
  images: {
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "api.jura.com",
      },
      {
        protocol: "https",
        hostname: "cdn.shopify.com",
      },
      {
        protocol: "https",
        hostname: "www.costco.co.uk",
      },
      {
        protocol: "https",
        hostname: "us.jura.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "www.jura.co.il",
      },
      {
        protocol: "https",
        hostname: "www.coffeeman.co.il",
      },
      {
        // Kedma Coffee (espresso-center.co.il) product photos — Melitta Solo colours
        protocol: "https",
        hostname: "d3m9l0v76dty0.cloudfront.net",
      },
      {
        protocol: "https",
        hostname: "www.gilcups.com",
      },
      {
        // Stern's (sterns.co.il) product photos — Expobar EX3
        protocol: "https",
        hostname: "www.sterns.co.il",
      },
      {
        // Kedma Coffee (espresso-center.co.il) product photos
        protocol: "https",
        hostname: "d3m9l0v76dty0.cloudfront.net",
      },
    ],
  },
};

export default nextConfig;
