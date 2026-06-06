import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "sq";

/**
 * Albanian translations keyed by the English source string.
 * If a key is missing, the English fallback is rendered.
 */
const SQ: Record<string, string> = {
  // ===== Nav / Header =====
  "Home": "Ballina",
  "About": "Rreth Nesh",
  "The Mall": "Qendra Tregtare",
  "Residences": "Banesat",
  "Location": "Lokacioni",
  "News": "Lajme",
  "Contact": "Kontakti",
  "Lease a Space →": "Merr me Qira →",
  "Lease a Space": "Merr me Qira",

  // ===== Footer =====
  "Explore": "Eksploro",
  "Leasing & Sales": "Qira & Shitje",
  "A new urban village — where refined residences, an open-air mall, and community life come together under one architectural vision.":
    "Një fshat i ri urban — ku banesat e rafinuara, qendra tregtare në natyrë dhe jeta e komunitetit bashkohen nën një vizion arkitektonik.",
  "Speak with our team about retail leasing, residential reservations and investment opportunities.":
    "Bisedoni me ekipin tonë për qiradhënie, rezervime banesash dhe mundësi investimi.",
  
  "Vinex Park, M2 Highway, Shtime, Kosovo": "Vinex Park, Autostrada M2, Shtime, Kosovë",
  "All rights reserved.": "Të gjitha të drejtat e rezervuara.",
  "Privacy": "Privatësia",
  "Terms": "Kushtet",

  // ===== Home — Hero =====
  "Vinex Park · Shtime": "Vinex Park · Shtime",
  "A new way to": "Një mënyrë e re për të",
  "live": "jetuar",
  ", shop & thrive.": ", blerë dhe lulëzuar.",
  "A mixed-use urban village uniting modern residences, an open-air mall, and the warmth of community life.":
    "Një fshat urban me përdorim të përzier që bashkon banesat moderne, qendrën tregtare në natyrë dhe ngrohtësinë e jetës së komunitetit.",
  "Explore the Complex": "Eksploro Kompleksin",
  "Scroll": "Lëvizni",

  // ===== Home — Stats =====
  "Total m²": "Sipërfaqja totale m²",
  "Stores & Venues": "Dyqane & Lokale",
  "Residential Units": "Njësi Banimi",
  "Completion": "Përfundimi",

  // ===== Home — Sections =====
  "What is Vinex Park": "Çfarë është Vinex Park",
  "One destination, many lives.": "Një destinacion, shumë jetë.",
  "Vinex Park is more than a development — it is a quietly ambitious vision for how a modern city neighbourhood should feel. Walkable, generous with light and greenery, hospitable from morning coffee to evening dinner.":
    "Vinex Park është më shumë se një projekt — është një vizion ambicioz se si duhet të ndihet një lagje moderne. I përshtatshëm për këmbësorë, plot dritë dhe gjelbërim, mikpritës nga kafja e mëngjesit deri te darka e mbrëmjes.",
  "Designed around an open-air village square, the project brings together refined residences, considered retail and the small daily rituals of community life. A place that is yours — whether you live here, work here, or simply come to enjoy a Saturday afternoon.":
    "I projektuar përreth një sheshi fshati në natyrë, projekti bashkon banesat e rafinuara, tregtinë e menduar dhe ritualet e vogla të përditshme të jetës së komunitetit. Një vend që është i juaji — qoftë jetoni këtu, punoni këtu, apo thjesht vini për të shijuar një pasdite të shtune.",
  "Inside the village": "Brenda fshatit",
  "Four worlds, one address.": "Katër botë, një adresë.",
  "Read the full vision": "Lexo vizionin e plotë",
  "The Village Mall": "Qendra Tregtare e Fshatit",
  "Dining & Cafés": "Restorante & Kafe",
  "Services & Wellness": "Shërbime & Mirëqenie",
  "Curated apartments from studios to penthouses, finished to a refined standard.":
    "Apartamente të kuruara nga studio te penthouse, të përfunduara në standard të rafinuar.",
  "An open-air promenade of fashion, lifestyle and concept retail.":
    "Një shëtitore në natyrë e modës, stilit të jetesës dhe tregtisë konceptuale.",
  "From morning espresso to candle-lit dinners along the central plaza.":
    "Nga espresso e mëngjesit te darkat me drita qirinjsh përgjatë sheshit qendror.",
  "A spa, fitness club, clinics and family services — minutes from your door.":
    "Spa, klub fitnesi, klinika dhe shërbime familjare — minuta nga dera juaj.",
  "Discover": "Zbulo",
  "An open-air promenade, made for evenings.": "Një shëtitore në natyrë, e bërë për mbrëmje.",
  "String lights, stone underfoot, a soft hum of conversation. The Village blends international brands with local artisans, restaurants and cafés along a single, walkable spine.":
    "Drita të varura, gur nën këmbë, një zhurmë e butë bisedash. Fshati ndërthur markat ndërkombëtare me artizanë vendorë, restorante dhe kafe përgjatë një boshti të vetëm këmbësor.",
  "Stores": "Dyqane",
  "Restaurants": "Restorante",
  "Explore the mall": "Eksploro qendrën",
  "Latest": "Më të rejat",
  "News & announcements": "Lajme & njoftime",
  "All news": "Të gjitha lajmet",
  "Construction": "Ndërtimi",
  "Leasing": "Qiradhënia",
  "Community": "Komuniteti",
  "Read more": "Lexo më shumë",
  "Phase II structural works completed ahead of schedule":
    "Punët strukturore të Fazës II përfunduan para afatit",
  "First wave of flagship tenants confirmed for The Village":
    "Vala e parë e qiramarrësve flagship u konfirmua për Fshatin",
  "Vinex Park breaks ground on central plaza and water feature":
    "Vinex Park nis ndërtimin e sheshit qendror dhe fontanës",
  "Leasing & Investment": "Qira & Investime",
  "Be part of the next chapter of the city.": "Bëhu pjesë e kapitullit të ardhshëm të qytetit.",
  "Speak with our team about retail leasing, residential reservations, and long-term investment opportunities at Vinex Park.":
    "Bisedoni me ekipin tonë për qiradhënie tregtare, rezervime banesash dhe mundësi investimi afatgjata në Vinex Park.",
  "Contact our team": "Kontakto ekipin tonë",

  // ===== About =====
  "About the project": "Rreth projektit",
  "Built with intention. Designed for life.": "Ndërtuar me qëllim. Projektuar për jetën.",
  "A long-term vision by Vinex — a developer rooted in Kosovo, building for the next generation of urban living.":
    "Një vizion afatgjatë nga Vinex — një zhvillues i rrënjosur në Kosovë, që ndërton për brezin e ardhshëm të jetesës urbane.",
  "Our story": "Historia jonë",
  "A village, reimagined for the modern city.": "Një fshat, i rimenduar për qytetin modern.",
  "Vinex Park was born from a simple question: what if the warmth of an old village square could meet the comfort, design and quality of a contemporary city development?":
    "Vinex Park lindi nga një pyetje e thjeshtë: po sikur ngrohtësia e një sheshi të vjetër fshati të takohej me komoditetin, dizajnin dhe cilësinë e një zhvillimi bashkëkohor qytetar?",
  "The answer is an integrated neighbourhood where residences open onto a walkable mall, where a Saturday morning at the bakery is a few steps from the door, and where children grow up in safe, generous public spaces.":
    "Përgjigja është një lagje e integruar ku banesat hapen drejt një qendre tregtare këmbësore, ku një mëngjes i shtunë në furrë është disa hapa nga dera, dhe ku fëmijët rriten në hapësira publike të sigurta e bujare.",
  "Developed by Vinex — one of Kosovo's most respected construction groups — the project draws on three decades of building experience and a long-standing belief that good buildings make better communities.":
    "I zhvilluar nga Vinex — një nga grupet ndërtimore më të respektuara në Kosovë — projekti mbështetet në tri dekada përvojë ndërtimi dhe besimin e gjatë se ndërtesat e mira krijojnë komunitete më të mira.",
  "Values": "Vlerat",
  "What guides us.": "Çfarë na udhëheq.",
  "Architectural integrity": "Integriteti arkitektonik",
  "Honest materials, considered proportions, designed to age beautifully.":
    "Materiale të sinqerta, proporcione të menduara, të projektuara për të plakur me hijeshi.",
  "Community first": "Komuniteti i pari",
  "Public space treated with the same care as private space.":
    "Hapësira publike e trajtuar me të njëjtin kujdes si hapësira private.",
  "Built to last": "Ndërtuar për të zgjatur",
  "Engineered to international standards by a developer with a long-term view.":
    "I inxhinierizuar sipas standardeve ndërkombëtare nga një zhvillues me këndvështrim afatgjatë.",
  "Timeline": "Kronologjia",
  "From vision to village.": "Nga vizioni te fshati.",
  "Vision & masterplan": "Vizioni & masterplani",
  "Concept approved, master architects selected.": "Koncepti i miratuar, arkitektët kryesorë të zgjedhur.",
  "Groundbreaking": "Fillimi i punimeve",
  "Site preparation and Phase I foundations.": "Përgatitja e terrenit dhe themelet e Fazës I.",
  "Phase I rising": "Faza I në ngritje",
  "Residential cores and mall structure complete.": "Bërthamat e banimit dhe struktura e qendrës të përfunduara.",
  "The Village opens": "Fshati hapet",
  "First retail tenants and residences delivered.": "Qiramarrësit e parë tregtarë dhe banesat e dorëzuara.",
  "Why Vinex Park": "Pse Vinex Park",
  "What sets us apart from other developments.": "Çfarë na dallon nga zhvillimet e tjera.",
  "Integrated village concept": "Koncept i integruar fshati",
  "640 residences, an open-air village mall, dining and lifestyle services — all in one walkable neighbourhood, not isolated towers or standalone retail.":
    "640 banesa, një qendër tregtare fshati në natyrë, restorante dhe shërbime stili jetese — të gjitha në një lagje këmbësore, jo kulla të izoluara ose tregti të vetme.",
  "Human-scale design": "Dizajn në shkallë njerëzore",
  "Courtyards, a central plaza and pedestrian streets create genuine community life instead of anonymous high-rise corridors.":
    "Oborret, sheshi qendror dhe rrugët këmbësore krijojnë një jetë të vërtetë komunitare, në vend të korridoreve anonime të ndërtesave të larta.",
  "Proven developer pedigree": "Përvojë e provuar e zhvilluesit",
  "Built by Vinex, one of Kosovo's most established construction groups with three decades of delivery and a reputation that outlasts market cycles.":
    "I ndërtuar nga Vinex, një nga grupet ndërtimore më të vendosura në Kosovë, me tri dekada përvojë dhe një reputacion që tejkalon ciklet e tregut.",
  "Considered interiors": "Interierë të menduar",
  "A warm, restrained palette of oak, stone and brushed metals with high-performance acoustic and thermal insulation — not generic white-box finishes.":
    "Një paletë e ngrohtë dhe e përmbajtur dushku, guri dhe metale të fërkuara me izolim akustik dhe termik me performancë të lartë — jo përfundime të gjenerisë së bardhë.",
  "Full amenity stack on-site": "Të gjitha komoditetet në vend",
  "Underground parking, gym, spa, pool, 24/7 concierge, smart-home prewiring, sky terraces and landscaped courtyards — everything you need, downstairs.":
    "Parkim nëntokësor, palestër, spa, pishinë, recepsion 24/7, instalim paraprak për shtëpi inteligjente, tarraca në qiell dhe oborre të rregulluara — gjithçka që ju nevojitet, poshtë.",
  "Location, designed in": "Lokacioni, i projektuar brenda",
  "The Prishtina-area site puts daily retail, services and transit literally at your doorstep — so your Saturday morning starts with a short walk, not a long drive.":
    "Vendndodhja në zonën e Prishtinës i vendit tregtinë e përditshme, shërbimet dhe transportin dosido në pragun tuaj — kështu që mëngjesi juaj i shtunë fillon me një shëtitje të shkurtër, jo një udhëtim të gjatë.",

  // ===== Residences =====
  "A quieter life, in the heart of it all.": "Një jetë më e qetë, në zemër të çdo gjëje.",
  "640 considered residences — from compact studios to sky-terraced penthouses — designed for how people actually live.":
    "640 banesa të menduara — nga studiot kompakte te penthouse me tarraca në qiell — të projektuara për mënyrën se si njerëzit jetojnë vërtet.",
  "Living at Vinex Park": "Të jetosh në Vinex Park",
  "Designed around light, air and ease.": "Të projektuara rreth dritës, ajrit dhe lehtësisë.",
  "Every apartment is oriented for daylight, with deep balconies and full-height windows framing either the central plaza, a private courtyard or the wider city skyline.":
    "Çdo apartament është i orientuar drejt dritës së ditës, me ballkone të thella dhe dritare nga dyshemeja te tavani që kornizojnë sheshin qendror, një oborr privat ose siluetën e qytetit.",
  "Interiors are finished in a warm, restrained palette — oak, stone, brushed metals — and engineered with high-performance acoustic and thermal insulation. Quiet, calm, made to last.":
    "Interiert janë të përfunduara në një paletë të ngrohtë e të përmbajtur — dushk, gur, metale të fërkuara — dhe të inxhinierizuara me izolim akustik dhe termik me performancë të lartë. Të qeta, të rehatshme, të bëra për të zgjatur.",
  "Unit explorer": "Eksploruesi i njësive",
  "Find the right home.": "Gjej shtëpinë e duhur.",
  "All units": "Të gjitha njësitë",
  "Studio": "Studio",
  "Penthouse": "Penthouse",
  "Inquire": "Pyet",
  "Amenities": "Komoditetet",
  "Every day, considered.": "Çdo ditë, e menduar.",
  "Underground parking": "Parkim nëntokësor",
  "Two levels of secure resident parking.": "Dy nivele parkimi të sigurt për banorët.",
  "Green courtyards": "Oborre të gjelbra",
  "Landscaped private gardens on every block.": "Kopshte private të rregulluara në çdo bllok.",
  "Fitness & spa": "Fitnes & spa",
  "On-site gym, pool and wellness suites.": "Palestër, pishinë dhe suita mirëqenieje në vend.",
  "24/7 security": "Siguri 24/7",
  "Concierge and integrated access control.": "Recepsion dhe kontroll i integruar i qasjes.",
  "Smart-home ready": "Gati për shtëpi inteligjente",
  "Fibre internet and smart-home prewiring.": "Internet me fibër dhe instalim paraprak për shtëpi inteligjente.",
  "Sky terraces": "Tarraca në qiell",
  "Shared rooftops with panoramic views.": "Çati të përbashkëta me pamje panoramike.",
  "Reserve": "Rezervo",
  "Reserve your place at Vinex Park.": "Rezervo vendin tënd në Vinex Park.",
  "Early reservations have access to the best floors, orientations and pricing.":
    "Rezervimet e hershme kanë qasje në katet, orientimet dhe çmimet më të mira.",
  "Book a private viewing": "Rezervo një vizitë private",

  // ===== Mall =====
  "Where the city slows down.": "Aty ku qyteti ngadalëson.",
  "An open-air promenade of fashion, dining, services and entertainment — a destination, not just a stop.":
    "Një shëtitore në natyrë e modës, kuzhinës, shërbimeve dhe argëtimit — një destinacion, jo thjesht një ndalesë.",
  "Departments": "Departamentet",
  "Everything, walkable.": "Çdo gjë, në këmbë.",
  "All": "Të gjitha",
  "Shopping": "Blerje",
  "Food & Drinks": "Ushqim & Pije",
  "Services": "Shërbime",
  "Entertainment": "Argëtim",
  "View": "Shiko",
  "Mall map": "Harta e qendrës",
  "Find your way.": "Gjej rrugën tënde.",
  "An overview of the central plaza, north and south promenades, and anchor venues.":
    "Një pamje e përgjithshme e sheshit qendror, shëtitoreve veriore e jugore dhe lokaleve kryesore.",
  "Store directory": "Direktoria e dyqaneve",
  "Who you'll find.": "Kë do të gjeni.",
  "Search stores": "Kërko dyqane",
  "No stores match your search.": "Asnjë dyqan nuk përputhet me kërkimin.",
  "Bring your brand to The Village.": "Sill markën tënde në Fshat.",
  "Prime retail units from 40m² to 2,000m² are now available. Speak with our leasing team for a tailored proposal.":
    "Njësi kryesore tregtare nga 40m² deri në 2,000m² tani janë në dispozicion. Bisedoni me ekipin tonë të qiradhënies për një propozim të personalizuar.",
  "Request a leasing pack": "Kërko një paketë qiradhënieje",

  // ===== Location =====
  "At the centre of everything.": "Në qendër të gjithçkaje.",
  "Vinex Park sits where the city's main arteries meet — close to work, school, healthcare and weekend escapes.":
    "Vinex Park ndodhet aty ku takohen arteriet kryesore të qytetit — pranë punës, shkollës, kujdesit shëndetësor dhe arratisjeve të fundjavës.",
  "The neighbourhood": "Lagjja",
  "A short walk from anywhere worth being.": "Disa hapa nga kudo që ia vlen.",
  "A walkable district served by major boulevards, public transit and the M2 highway — with the central plaza of Vinex Park as the natural meeting point.":
    "Një lagje këmbësore e shërbyer nga bulevarde të mëdha, transporti publik dhe autostrada M2 — me sheshin qendror të Vinex Park si pikë natyrale takimi.",
  "City Centre": "Qendra e qytetit",
  "International School": "Shkolla Ndërkombëtare",
  "Regional Hospital": "Spitali Rajonal",
  "Highway M2": "Autostrada M2",
  "Prishtina Airport": "Aeroporti i Prishtinës",
  "Public Transit": "Transporti Publik",
  "10 minutes": "10 minuta",
  "8 minutes": "8 minuta",
  "12 minutes": "12 minuta",
  "35 minutes": "35 minuta",
  "Direct access": "Qasje direkte",
  "On-site stop": "Ndalesë në vend",
  "Getting here": "Si të arrini",
  "Connected by design.": "Të lidhur nga dizajni.",
  "By car": "Me makinë",
  "By transit": "Me transport",
  "On foot": "Në këmbë",
  "Direct access from the M2 highway with two dedicated entry points and ample underground parking.":
    "Qasje direkte nga autostrada M2 me dy pika hyrëse të dedikuara dhe parkim të bollshëm nëntokësor.",
  "A new public transit stop directly outside the complex connects to the city centre every 10 minutes.":
    "Një ndalesë e re e transportit publik pranë kompleksit lidhet me qendrën e qytetit çdo 10 minuta.",
  "Tree-lined pedestrian routes link Vinex Park to surrounding residential and business districts.":
    "Rrugë këmbësore të mbjellura me pemë lidhin Vinex Park me lagjet e banimit dhe afariste përreth.",

  // ===== Contact =====
  "Let's talk.": "Le të flasim.",
  "Whether you're looking to lease a space, reserve a residence, or simply learn more — we'd love to hear from you.":
    "Qoftë po kërkoni të merrni me qira një hapësirë, të rezervoni një banesë, apo thjesht të mësoni më shumë — do të donim t'ju dëgjonim.",
  "Visit": "Vizito",
  "Call": "Telefono",
  "Email": "Email",
  "Hours": "Orari",
  "Vinex Park Sales Pavilion": "Pavijoni i Shitjeve Vinex Park",
  "Sales": "Shitje",
  "Mon – Sat · 09:00 – 19:00": "Hën – Sht · 09:00 – 19:00",
  "Sunday · by appointment": "E Dielë · me takim",
  "General inquiry": "Pyetje e përgjithshme",
  "Leasing & investment": "Qira & investime",
  "Full name": "Emri i plotë",
  "Phone (optional)": "Telefoni (opsional)",
  "Your message": "Mesazhi juaj",
  "Tell us about your brand & space needs": "Na tregoni për markën dhe nevojat tuaja për hapësirë",
  "Send inquiry": "Dërgo pyetjen",
  "Thank you": "Faleminderit",
  "We'll be in touch shortly.": "Do t'ju kontaktojmë së shpejti.",
  "A member of our team will respond within one business day.":
    "Një anëtar i ekipit tonë do t'ju përgjigjet brenda një dite pune.",
  "Name is required": "Emri kërkohet",
  "Enter a valid email": "Vendosni një email të vlefshëm",
  "Tell us a little more": "Na tregoni pak më shumë",

  // ===== News =====
  "News & events": "Lajme & ngjarje",
  "What's happening at Vinex Park.": "Çfarë po ndodh në Vinex Park.",
  "Construction milestones, new tenants, community events and announcements — all in one place.":
    "Gurë kilometrikë të ndërtimit, qiramarrës të rinj, ngjarje komunitare dhe njoftime — të gjitha në një vend.",
  "Mall Events": "Ngjarje në Qendër",
  "New Tenants": "Qiramarrës të Rinj",
  "Promotions": "Promocione",
  "Read article": "Lexo artikullin",
  "Our teams finished the structural shell of Block B two weeks early, paving the way for façade installation in June.":
    "Ekipet tona përfunduan guaskën strukturore të Bllokut B dy javë më herët, duke hapur rrugën për instalimin e fasadës në qershor.",
  "Twelve flagship brands have signed leases, anchoring our fashion and lifestyle promenade.":
    "Dymbëdhjetë marka flagship kanë nënshkruar kontrata, duke ankoruar shëtitoren tonë të modës dhe stilit të jetesës.",
  "The signature plaza, designed as the social heart of the village, has officially entered construction.":
    "Sheshi i firmosur, i projektuar si zemra sociale e fshatit, ka hyrë zyrtarisht në ndërtim.",
  "Spring Market preview weekend announced": "Njoftohet fundjava paraprake e Tregut të Pranverës",
  "A two-day showcase of local makers and food artisans will mark the soft opening of the south promenade.":
    "Një ekspozitë dyditore e prodhuesve vendorë dhe artizanëve të ushqimit do të shënojë hapjen e butë të shëtitores jugore.",
  "Early-reservation pricing extended for residences": "Çmimet e rezervimit të hershëm janë zgjatur për banesat",
  "Founding residents continue to receive preferred pricing through the end of Q2.":
    "Banorët themelues vazhdojnë të marrin çmime të preferuara deri në fund të tremujorit të dytë.",
  "Underground parking levels topped out": "Nivelet e parkimit nëntokësor u përfunduan",
  "Both basement levels are now complete, with mechanical and ventilation systems entering installation.":
    "Të dy nivelet e bodrumit tashmë janë të përfunduara, ndërsa sistemet mekanike dhe të ventilimit po hyjnë në instalim.",

  // ===== 404 =====
  "Error 404": "Gabim 404",
  "Page not found": "Faqja nuk u gjet",
  "The page you're looking for doesn't exist.": "Faqja që po kërkoni nuk ekziston.",
  "Return home": "Kthehu në ballinë",
};

const LangContext = createContext<{
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (s: string) => string;
}>({ lang: "en", setLang: () => {}, t: (s) => s });

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    try {
      const stored = (typeof window !== "undefined" && window.localStorage.getItem("vinex-lang")) as Lang | null;
      if (stored === "en" || stored === "sq") setLangState(stored);
    } catch {}
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    try { window.localStorage.setItem("vinex-lang", l); } catch {}
    if (typeof document !== "undefined") document.documentElement.lang = l === "sq" ? "sq" : "en";
  };

  const t = (s: string) => (lang === "sq" ? (SQ[s] ?? s) : s);

  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>;
}

export const useT = () => useContext(LangContext);
