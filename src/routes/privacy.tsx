import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { useT } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy — Vinex Park" },
      { name: "description", content: "How Vinex Park handles the information you send through this website." },
      { property: "og:title", content: "Privacy — Vinex Park" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/privacy` }],
  }),
  component: PrivacyPage,
});

type Section = { h: string; p: string[] };
type Copy = { eyebrow: string; title: string; updated: string; sections: Section[] };

// Describes what this website actually does. Have it reviewed before relying on it as a legal document.
const COPY: Record<"en" | "sq", Copy> = {
  en: {
    eyebrow: "Privacy",
    title: "How we handle your information.",
    updated: "Last updated: November 2026",
    sections: [
      {
        h: "Who we are",
        p: ["This website is run by Vinex sh.p.k., Rr. Preshevës, 61000 Viti, Kosovo. Email: vinexshpk@gmail.com. Phone: +383 44 874 177."],
      },
      {
        h: "Inquiries you send us",
        p: [
          "When you use the contact or leasing form we collect your name, email address, message, the type of inquiry and the language you used, plus your phone number if you give it. We use this only to reply to your inquiry.",
          "Inquiries are stored in a private database that is not open to the public. We do not use them for advertising and we do not sell them.",
        ],
      },
      {
        h: "The “Ask Vinex Park” assistant",
        p: ["Questions you type into the assistant are sent to an AI service so it can write an answer. Please do not include personal details such as your phone number or address in your question."],
      },
      {
        h: "Cookies and storage",
        p: ["The website stores your language choice on your device so it can remember it next time. We do not use advertising or analytics cookies."],
      },
      {
        h: "Third-party services",
        p: [
          "Some content is loaded from other providers, who may receive your IP address when it loads: Google Maps on the Location page and Google Fonts for the website’s typefaces. If you tap the WhatsApp button, your chat continues on WhatsApp under its own terms.",
        ],
      },
      {
        h: "Your choices",
        p: ["You can ask us to show you, correct or delete an inquiry you sent by emailing vinexshpk@gmail.com. We keep inquiries for as long as we need them to respond and follow up."],
      },
    ],
  },
  sq: {
    eyebrow: "Privatësia",
    title: "Si i trajtojmë informacionet tuaja.",
    updated: "Përditësuar së fundi: nëntor 2026",
    sections: [
      {
        h: "Kush jemi",
        p: ["Kjo faqe interneti drejtohet nga Vinex sh.p.k., Rr. Preshevës, 61000 Viti, Kosovë. Email: vinexshpk@gmail.com. Telefon: +383 44 874 177."],
      },
      {
        h: "Kërkesat që na dërgoni",
        p: [
          "Kur përdorni formularin e kontaktit ose të qiradhënies, mbledhim emrin, adresën e email-it, mesazhin, llojin e kërkesës dhe gjuhën që keni përdorur, si dhe numrin e telefonit nëse e jepni. I përdorim vetëm për t’iu përgjigjur kërkesës suaj.",
          "Kërkesat ruhen në një bazë të dhënash private që nuk është e hapur për publikun. Nuk i përdorim për reklama dhe nuk i shesim.",
        ],
      },
      {
        h: "Asistenti “Pyet Vinex Park”",
        p: ["Pyetjet që shkruani te asistenti dërgohen te një shërbim i inteligjencës artificiale që të shkruajë përgjigjen. Ju lutemi mos përfshini të dhëna personale, si numrin e telefonit ose adresën, në pyetje."],
      },
      {
        h: "Cookies dhe ruajtja",
        p: ["Faqja ruan zgjedhjen tuaj të gjuhës në pajisjen tuaj që ta kujtojë herën tjetër. Nuk përdorim cookies për reklama ose analitikë."],
      },
      {
        h: "Shërbime të palëve të treta",
        p: [
          "Disa përmbajtje ngarkohen nga ofrues të tjerë, të cilët mund të marrin adresën tuaj IP kur ngarkohen: Google Maps në faqen e Vendndodhjes dhe Google Fonts për shkronjat e faqes. Nëse shtypni butonin e WhatsApp-it, biseda vazhdon në WhatsApp sipas kushteve të tij.",
        ],
      },
      {
        h: "Zgjedhjet tuaja",
        p: ["Mund të kërkoni të shihni, korrigjoni ose fshini një kërkesë që keni dërguar duke shkruar në vinexshpk@gmail.com. Kërkesat i ruajmë për aq kohë sa na duhen për t’u përgjigjur dhe për ndjekjen."],
      },
    ],
  },
};

function PrivacyPage() {
  const { lang } = useT();
  const c = COPY[lang];
  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} />
      <section className="container-luxe pb-24">
        <div className="max-w-3xl space-y-10">
          <p className="text-sm text-foreground/55">{c.updated}</p>
          {c.sections.map((s) => (
            <div key={s.h}>
              <h2 className="font-display text-2xl">{s.h}</h2>
              {s.p.map((para) => (
                <p key={para} className="mt-3 text-foreground/75 leading-relaxed">
                  {para}
                </p>
              ))}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
