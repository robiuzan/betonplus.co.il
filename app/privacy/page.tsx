import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { Section } from "@/components/ui";
import JsonLd from "@/components/JsonLd";
import { site } from "@/lib/site";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata: Metadata = pageMetadata({
  title: "מדיניות פרטיות",
  description: "מדיניות הפרטיות של אתר בטון פלוס — איזה מידע נאסף, כיצד נעשה בו שימוש וזכויותיכם.",
  path: "/privacy/",
});

const prose =
  "max-w-3xl mx-auto [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:mb-2 [&_p]:text-muted [&_p]:leading-relaxed [&_p]:mb-3 [&_ul]:list-disc [&_ul]:ps-6 [&_ul]:text-muted [&_li]:mb-1";

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "מדיניות פרטיות", path: "/privacy/" }])} />
      <PageHero title="מדיניות פרטיות" crumbs={[{ name: "מדיניות פרטיות", href: "/privacy/" }]} />
      <Section>
        <article className={prose}>
          <p>
            פרטיותכם חשובה ל{site.name}. מדיניות זו מסבירה איזה מידע נאסף באתר {site.domain} וכיצד
            אנו עושים בו שימוש. {/* 🔶 confirm legal entity & DPO if applicable */}
          </p>

          <p>עודכן לאחרונה: 15 בדצמבר 2026.</p>

          <h2>איזה מידע נאסף</h2>
          <p>
            כאשר אתם פונים אלינו דרך טופס יצירת הקשר, אנו אוספים את הפרטים שאתם מוסרים מרצונכם: שם,
            מספר טלפון, עיר/אזור ותיאור העבודה. בנוסף עשוי להיאסף מידע טכני אנונימי על השימוש באתר
            (כגון סוג דפדפן ועמודים שנצפו) לצורכי שיפור השירות.
          </p>

          <h2>איך הגעתם אלינו</h2>
          <p>
            עם הפרטים שמילאתם נשלחים גם העמוד באתר שממנו שלחתם את הטופס, האתר שהפנה אתכם אלינו אם יש
            כזה, ותגיות קמפיין שבכתובת הקישור, למשל utm_source. אם הגעתם ממודעה, נשלח גם מזהה הקליק
            שלה. כך אנחנו יודעים אילו עמודים וערוצים מביאים לקוחות ועל איזה שירות או אזור מדובר.
          </p>

          <h2>השימוש במידע</h2>
          <ul>
            <li>יצירת קשר ומתן מענה לפנייתכם והכנת הצעת מחיר.</li>
            <li>שיפור האתר והשירות.</li>
            <li>עמידה בדרישות חוקיות במידת הצורך.</li>
          </ul>

          <h2>העברת מידע לצדדים שלישיים</h2>
          <p>
            {/*
              The processor MUST match components/ContactForm.tsx. This said FormSubmit
              while the form posted to Web3Forms — naming the wrong processor in a privacy
              notice is a disclosure defect, not a typo. If the endpoint ever changes,
              change this sentence in the same commit.
            */}
            טופס הפנייה נשלח בשתי דרכים במקביל. שירות צד שלישי (Web3Forms) שולח אותו לכתובת הדוא״ל
            שלנו, ובנוסף הוא נשמר ב-WebSquad, מערכת ניהול הפניות שלנו. ספקי השירות שלנו הם Web3Forms
            (שליחת הטופס בדוא״ל), WebSquad (מערכת ניהול הפניות שלנו) ו-Cloudflare (אחסון האתר ובדיקת
            ההגנה מרובוטים). חלק מהספקים שומרים מידע מחוץ לישראל, למשל בארה״ב. איננו מוכרים או
            משכירים את המידע שלכם. ייתכן שימוש בכלי ניתוח תנועה (כגון Google Analytics) למטרות
            סטטיסטיות.
            {/* 🔶 confirm analytics provider / GA4 */}
          </p>
          <p>
            הטופס מופעל מול בדיקת הגנה מרובוטים של Cloudflare, Turnstile. הבדיקה נטענת כשמתחילים
            למלא את הטופס, בדרך כלל עוברת בלי שתרגישו, ובודקת מנתונים טכניים של הדפדפן והחיבור
            שהפנייה נשלחת על ידי אדם.
          </p>

          <h2>כמה זמן נשמר המידע</h2>
          <p>
            פרטי הקשר שמסרתם נשמרים 36 חודשים מהפנייה האחרונה. אם ביצענו עבורכם עבודה, נשמור רשומות
            עסקיות כנדרש בחוק. עותקים שנשלחו בדוא״ל נשארים בתיבת הדואר עד שנמחקו.
          </p>

          <h2>עוגיות (Cookies)</h2>
          <p>
            האתר עשוי לעשות שימוש בעוגיות לצורך תפעול תקין ומדידה. ניתן לחסום עוגיות דרך הגדרות
            הדפדפן.
          </p>

          <h2>זכויותיכם</h2>
          <p>
            אתם רשאים לפנות אלינו בבקשה לעיין במידע שנאסף עליכם, לתקנו או למחקו, בכתובת{" "}
            <span className="ltr">{site.email}</span> או בטלפון{" "}
            <span className="ltr">{site.phoneDisplay}</span>, ונשיב תוך 30 יום. אינכם חייבים למסור
            לנו מידע, אבל בלי שם ומספר טלפון לא נוכל לחזור אליכם. אפשר גם לפנות לרשות להגנת הפרטיות.
          </p>

          <h2>יצירת קשר</h2>
          <p>
            בכל שאלה בנוגע למדיניות זו ניתן לפנות אל {site.name} בטלפון{" "}
            <span className="ltr">{site.phoneDisplay}</span> או בדוא״ל{" "}
            <span className="ltr">{site.email}</span>.
          </p>
        </article>
      </Section>
    </>
  );
}
