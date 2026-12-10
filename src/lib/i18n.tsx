import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "sq";

/**
 * Albanian translations keyed by the English source string.
 * If a key is missing, the English fallback is rendered.
 */
const SQ: Record<string, string> = {
  "Park": "Parku",
  "Infrastructure": "Infrastruktura",
  "A city park in the centre of Viti.": "Parku i qytetit në qendër të Vitis.",
  "Green space, play and recreation designed into Vinex Park from the start.": "Hapësira të gjelbra, lojëra dhe argëtim, të projektuara në Vinex Park që në fillim.",
  "Basketball court": "Fushë basketbolli",
  "Playgrounds": "Këndet e lojërave",
  "Yes": "Po",
  "Park & recreation": "Parku dhe hapësirat e argëtimit",
  "Room to play, between the blocks.": "Hapësirë për lojë, mes blloqeve.",
  "Between the residential blocks sits a park and recreation courtyard with a basketball court and playgrounds.": "Mes blloqeve të banimit gjendet një oborr me park dhe hapësira argëtimi, me fushë basketbolli dhe kënde lojërash.",
  "Beyond the courtyard, the city park gives Viti a new green heart, right next to your home.": "Përtej oborrit, parku i qytetit i jep Vitisë një zemër të re të gjelbër, pranë shtëpisë suaj.",
  "Centre of Viti": "Qendra e Vitisë",
  "Courtyard": "Oborri",
  "Between the blocks": "Mes blloqeve",
  "Sport": "Sporti",
  "Children": "Fëmijët",
  "Recreation courtyard": "Oborri i argëtimit",
  "Basketball court and playgrounds in the Vinex Park courtyard": "Fusha e basketbollit dhe këndet e lojërave në oborrin e Vinex Park",
  "Live next to the park.": "Jetoni pranë parkut.",
  "Built for easier everyday living.": "E ndërtuar për një jetë të përditshme më të lehtë.",
  "Heat pumps, a waste lift on every floor and parking with storage — designed into every block.": "Pompa termike, lift i mbeturinave në çdo kat dhe parkim me depo — të projektuara në çdo bllok.",
  "Heat pump per residence": "Pompë termike për banesë",
  "Heat pump": "Pompa termike",
  "Inside a Vinex Park block.": "Brenda një blloku të Vinex Park.",
  "A section through Block 1: nine residential floors, penthouses on floor 10 and parking underground.": "Prerje e Bllokut 1: nëntë kate banimi, penthouse në katin 10 dhe parkim nëntokësor.",
  "Show in the drawing": "Shfaq në vizatim",
  "Penthouses on floor 10": "Penthouse në katin 10",
  "Floor 10 of Block 1 holds only penthouses, each with a pool.": "Kati 10 i Bllokut 1 ka vetëm penthouse, secili me pishinë.",
  "Section through Block 1": "Prerje e Bllokut 1",
  "Ground floor": "Përdhesa",
  "Diagram, not to scale.": "Skemë, jo në shkallë.",
  "A section through Block 1: nine residential floors, penthouses on floor 10, heat pumps on the roof and parking underground.": "Prerje e Bllokut 1: nëntë kate banimi, penthouse në katin 10, pompat termike në çati dhe parkim nëntokësor.",
  "Every residence has its own heat pump, installed on the roof of the block.": "Çdo banesë ka pompën e vet termike, të instaluar në çatinë e bllokut.",
  "Heat pumps on the roof": "Pompat termike në çati",
  "Shops, homes and park on one ground.": "Dyqane, banesa dhe park në të njëjtin rrafsh.",
  "Qendra Tregtare shares one ground plane with the residential blocks and the city park, with shared parking underground.": "Qendra Tregtare ndan të njëjtin rrafsh me blloqet e banimit dhe parkun e qytetit, me parkim të përbashkët nëntokësor.",
  "Steps from the residences": "Disa hapa nga banesat",
  "Parking for visitors": "Parkim për vizitorët",
  "Spaces for lease": "Hapësira me qira",
  "Retail and commercial spaces are available for lease. Tenant mix and opening dates are being finalised.": "Hapësirat tregtare dhe komerciale jepen me qira. Përzgjedhja e qiramarrësve dhe datat e hapjes po finalizohen.",
  "Next to the city park": "Pranë parkut të qytetit",
  "Ask about leasing": "Pyetni për qiradhënien",
  "For lease": "Me qira",
  "Section through the complex: residences, Qendra Tregtare and the city park": "Prerje e kompleksit: banesat, Qendra Tregtare dhe parku i qytetit",
  "Choose your apartment in Block 1.": "Zgjidhni banesën në Bllokun 1.",
  "Tap a type on the floor plan. Each type repeats on floors 1 to 9.": "Prekni një tip në planimetri. Çdo tip përsëritet në katet 1 deri në 9.",
  "Choose a type on the plan to see its size and floors.": "Zgjidhni një tip në planimetri për të parë sipërfaqen dhe katet.",
  "Block 1 floor plan": "Planimetria e Bllokut 1",
  "Based on the catalogue's position diagrams. Diagram, not to scale.": "Bazuar në skemat e pozicionit në katalog. Skemë, jo në shkallë.",
  "Apartment types": "Tipet e banesave",
  "Choose your apartment in Block 3.": "Zgjidhni banesën në Bllokun 3.",
  "Tap a type on the floor plan to see its size and plans.": "Prekni një tip në planimetri për të parë sipërfaqen dhe planet.",
  "Choose a type on the plan to see its size.": "Zgjidhni një tip në planimetri për të parë sipërfaqen.",
  "Based on the architect's drawings for Block 3. Diagram, not to scale.": "Bazuar në vizatimet e arkitektit për Bllokun 3. Skemë, jo në shkallë.",
  "Block 3 floor plan": "Planimetria e Bllokut 3",
  "Block 3 apartment types published": "U publikuan tipet e banesave të Bllokut 3",
  "Seven apartment types for Block 3, from a 63.70 m² 1-bedroom to a 130.29 m² 3-bedroom, each with a furnished layout and a technical plan.": "Shtatë tipe banesash për Bllokun 3, nga një banesë 1-dhomëshe prej 63.70 m² te një banesë 3-dhomëshe prej 130.29 m², secila me plan të mobiluar dhe plan teknik.",
  "December 2026": "Dhjetor 2026",
  "Choose your apartment in Block 2.": "Zgjidhni banesën në Bllokun 2.",
  "Assembled from the plans of the three types. Diagram, not to scale.": "Përbërë nga planimetritë e tre tipeve. Skemë, jo në shkallë.",
  "Corridor": "Korridori",
  "Stairs": "Shkallët",
  "Site plan": "Plani i kompleksit",
  "Block 2 floor plan": "Planimetria e Bllokut 2",
  "Swipe to see Block 2 and Block 3": "Rrëshqitni për të parë Bllokun 2 dhe Bllokun 3",
  "Previous block": "Blloku i mëparshëm",
  "Next block": "Blloku tjetër",
  "Underground parking, shared across the complex": "Parkim nëntokësor, i përbashkët për gjithë kompleksin",
  "Floors with waste lift": "Kate me lift mbeturinash",
  "Waste lift & heat pumps": "Lifti i mbeturinave dhe pompa termike",
  "Comfort and cleanliness on every floor.": "Komoditet dhe pastërti në çdo kat.",
  "Every residence has its own heat pump for efficient heating and cooling.": "Çdo banesë ka pompën e vet termike për ngrohje dhe ftohje efikase.",
  "A waste lift on every floor keeps waste out of the stairs and corridors.": "Lifti i mbeturinave në çdo kat i mban mbeturinat larg shkallëve dhe korridoreve.",
  "Car parking area with storage units at Vinex Park": "Zona e parkimit me depo në Vinex Park",
  "Parking": "Parkimi",
  "Parking, storage and bikes.": "Parkim, depo dhe biçikleta.",
  "Car parking area": "Zona e parkimit të veturave",
  "Storage units": "Depo",
  "Bicycle parking": "Parkim për biçikleta",
  "Questions about the building?": "Keni pyetje për ndërtesën?",
  "Retail laid out next to the residential blocks and city park.": "Dyqane të vendosura pranë blloqeve të banimit dhe parkut të qytetit.",
  "All residences": "Të gjitha banesat",
  "Price": "Çmimi",
  "On request": "Me kërkesë",
  "To be confirmed": "Për t'u konfirmuar",
  "Features": "Karakteristikat",
  "Request price": "Kërko çmimin",
  "Next type": "Tipi tjetër",
  "View details": "Shiko detajet",
  "Shopping centre within the complex": "Qendra Tregtare brenda kompleksit",
  "Prices are shared on request. Contact our team for current pricing and floor plans.": "Çmimet jepen me kërkesë. Kontaktoni ekipin tonë për çmimet aktuale dhe planimetritë.",
  // ===== Catalog-grounded copy (Vinex Park Katalogu 2026) =====
  "Vinex Park · Viti, Kosovo": "Vinex Park · Viti, Kosovë",
  "Viti, Kosovo": "Viti, Kosovë",
  "The team behind Vinex Park.": "Ekipi pas Vinex Park.",
  "November 2026": "Nëntor 2026",
  "Construction update: November 2026": "Ecuria e ndërtimit: nëntor 2026",
  "Block 1's structure is complete and finishing works inside and outside are under way. Block 2 is under construction, Block 3 is at foundation stage and Blocks 4–7 are planned.": "Struktura e Bllokut 1 ka përfunduar dhe punimet përfundimtare brenda dhe jashtë janë në vazhdim. Blloku 2 është në ndërtim, Blloku 3 në fazën e themeleve, ndërsa Blloqet 4–7 janë të planifikuara.",
  "See construction progress": "Shiko ecurinë e ndërtimit",
  "Where innovation meets nature.": "Ku inovacioni takohet me natyrën!",
  "A mixed-use development uniting modern residences, a city park and an integrated shopping centre — in the heart of Viti.":
    "Një zhvillim me përdorim të përzier që bashkon banesat moderne, parkun e qytetit dhe qendrën tregtare të integruar — në zemër të Vitis.",
  "Residential blocks": "Blloqe banimi",
  "Blocks": "Blloqe",
  "Floors": "Kate",
  "Unit types": "Tipe banesash",
  "Catalog": "Katalogu",
  "Browse residences": "Shfleto banesat",
  "About the project": "Rreth projektit",
  "Watch video tour": "Shiko turin me video",
  "Your recent questions from this chat are included.": "Pyetjet tuaja të fundit nga kjo bisedë përfshihen.",
  "Thank you — our team will contact you soon.": "Faleminderit — ekipi ynë do t'ju kontaktojë së shpejti.",
  "Cancel": "Anulo",
  "Send details": "Dërgo të dhënat",
  "Questions asked": "Pyetjet e bëra",
  "Request from the website assistant.": "Kërkesë nga asistenti i faqes.",
  "Leave your details and our team will contact you.": "Lini të dhënat tuaja dhe ekipi ynë do t'ju kontaktojë.",
  "Where is Vinex Park?": "Ku ndodhet Vinex Park?",
  "What is near Vinex Park?": "Çfarë ka afër Vinex Park?",
  "Where is the shopping centre?": "Ku ndodhet qendra tregtare?",
  "What is the smallest apartment?": "Cila është banesa më e vogël?",
  "What does this apartment include?": "Çfarë përfshin kjo banesë?",
  "How can I get the price for this apartment?": "Si mund ta marr çmimin për këtë banesë?",
  "How big is this apartment?": "Sa e madhe është kjo banesë?",
  "How can I get the price for this penthouse?": "Si mund ta marr çmimin për këtë penthouse?",
  "Tell me about this penthouse.": "Më trego për këtë penthouse.",
  "Hello, I have a question about Vinex Park:": "Përshëndetje, kam një pyetje për Vinex Park:",
  "Continue on WhatsApp": "Vazhdo në WhatsApp",
  "See all in the unit explorer": "Shiko të gjitha në eksploruesin e njësive",
  "The assistant is busy right now. Please try again in a moment or call +383 44 874 177.": "Asistenti është i zënë tani. Ju lutemi provoni përsëri pas pak ose telefononi +383 44 874 177.",
  "Answers come from the project's published information.": "Përgjigjet bazohen në informacionin e publikuar të projektit.",
  "Tell me about the penthouses.": "Më trego për penthouse-t.",
  "Which apartments have 3 bedrooms?": "Cilat banesa kanë 3 dhoma gjumi?",
  "Conversation with the Vinex Park assistant": "Biseda me asistentin e Vinex Park",
  "New conversation": "Bisedë e re",
  "Assistant": "Asistenti",
  "You": "Ju",
  "Stop": "Ndalo",
  "Send": "Dërgo",
  "Thinking…": "Po mendoj…",
  "Getting contact details…": "Po marr kontaktet…",
  "Looking up units…": "Po kërkoj banesat…",
  "Instant answers from the project information.": "Përgjigje të menjëhershme nga informacioni i projektit.",
  "Floor 10 holds only the penthouses: two types, each with a pool. Their sizes are separate from the apartment range.": "Kati i 10-të ka vetëm penthouse: dy tipe, secili me pishinë. Sipërfaqet e tyre janë të veçanta nga ato të banesave.",
  "Penthouses (floor 10)": "Penthouse (kati 10)",
  "Penthouse sizes": "Sipërfaqet e penthouse-ve",
  "Penthouse floor": "Kati i penthouse-ve",
  "Apartment size range": "Diapazoni i sipërfaqes së banesave",
  "Apartment size (m²)": "Sipërfaqja e banesave (m²)",
  "Residential floors": "Kate banimi",
  "Category": "Kategoria",
  "With pool": "Me pishinë",
  "Pool": "Pishinë",
  "Floor": "Kati",
  "Floor plan of the penthouse": "Planimetria e penthouse-it",
  "Open full floor plan": "Hap planimetrinë e plotë",
  "Two penthouse types, each with a pool.": "Dy tipe penthouse, secili me pishinë.",
  "Ask on WhatsApp": "Pyetni në WhatsApp",
  "Prices are shared per apartment, on request. Request this unit and our team will send you the current price by phone, WhatsApp or email.": "Çmimet jepen për çdo banesë, me kërkesë. Kërkoni këtë banesë dhe ekipi ynë do t'ju dërgojë çmimin aktual me telefon, WhatsApp ose email.",
  "Hello, I would like the price for": "Përshëndetje, dëshiroj çmimin për",
  "I would like to receive the price and details for": "Dëshiroj të marr çmimin dhe detajet për",
  "Nearby, on the western side of the project.": "Në afërsi, në anën perëndimore të projektit.",
  "Primary and lower secondary school, next to the park.": "Shkollë fillore dhe e mesme e ulët, pranë parkut.",
  "Next to the project, on its southern side.": "Pranë projektit, në anën jugore.",
  "Family medical centre": "Qendra mjekësore e familjes",
  "School 1–9": "Shkollë 1–9",
  "The park, school and medical centre around Vinex Park.": "Parku, shkolla dhe qendra mjekësore rreth Vinex Park.",
  "What is nearby": "Çfarë është afër",
  "Why Vinex Park": "Pse Vinex Park",
  "Reasons to choose Vinex Park.": "Arsyet për të zgjedhur Vinex Park.",
  "A central location in Viti, with the park, shops and parking built in, and the everyday comforts designed into every home.": "Vendndodhje qendrore në Viti, me parkun, dyqanet dhe parkimin të integruara, dhe komoditetet e përditshme të projektuara në çdo banesë.",
  "In the centre of Viti": "Në zemër të Vitisë",
  "City park on site": "Park i qytetit në vend",
  "Parku i Qytetit is part of the project as a public green space.": "Parku i Qytetit është pjesë e projektit, si hapësirë e gjelbër publike.",
  "Integrated shopping centre": "Qendra tregtare e integruar",
  "Qendra Tregtare is built into the same development as the residences.": "Qendra Tregtare është e ndërtuar në të njëjtin projekt me banesat.",
  "Underground parking": "Parkim nëntokësor",
  "Parking below the buildings, keeping the ground level open.": "Parkim nën ndërtesat, që hapësira e jashtme të mbetet e lirë.",
  "Individual heat pump": "Pompë termike individuale",
  "Every residence has its own heat pump for heating and cooling.": "Çdo banesë ka pompën e vet termike për ngrohje dhe ftohje.",
  "Waste lift on every floor": "Lift i mbeturinave në çdo kat",
  "Waste is taken away from each floor, without carrying it through the building.": "Mbeturinat largohen nga çdo kat, pa u mbajtur nëpër ndërtesë.",
  "Rooftop terrace": "Tarracë në çati",
  "A rooftop terrace is part of the project.": "Tarracë në çati është pjesë e projektit.",
  "Masterplan": "Masterplani",
  "Aerial tour of the Vinex Park masterplan": "Tur ajror i masterplanit të Vinex Park",
  "One destination, designed end-to-end.": "Një destinacion, i projektuar nga fillimi në fund.",
  "Vinex Park is an integrated neighbourhood by Vinex sh.p.k. — residences, a public park and a shopping centre planned together as a single place.":
    "Vinex Park është një lagje e integruar nga Vinex sh.p.k. — banesa, një park publik dhe një qendër tregtare të planifikuara së bashku si një vend i vetëm.",
  "7 residential blocks are planned on a shared ground plane, with the city park and Qendra Tregtare woven through the masterplan.":
    "7 blloqe banimi janë të planifikuara mbi një plan të përbashkët, me parkun e qytetit dhe Qendrën Tregtare të ndërthurura në masterplan.",
  "Location": "Lokacioni",
  "Address": "Adresa",
  "Unit size range": "Diapazoni i sipërfaqes",
  "Shopping centre": "Qendra tregtare",
  "Integrated on-site": "E integruar në vend",
  "City park": "Parku i qytetit",
  "Parku i Qytetit": "Parku i Qytetit",
  "Unit mix": "Tipet e banesave",
  "17 plans in Blocks 1, 2 and 3.": "17 plane në Blloqet 1, 2 dhe 3.",
  "From 1-bedroom homes of 61 m² to 3-bedroom residences of 137 m². In Blocks 1 and 2, every type runs across floors 1 to 9.":
    "Nga banesa 1-dhomëshe prej 61 m² te banesa 3-dhomëshe prej 137 m². Në Blloqet 1 dhe 2, çdo tip shtrihet nga kati 1 te kati 9.",
  "Full unit explorer": "Eksploruesi i plotë i njësive",
  "Block": "Blloku",
  "Type": "Tipi",
  "Rooms": "Dhomat",
  "Area": "Sipërfaqja",
  "Block 1": "Blloku 1",
  "Block 2": "Blloku 2",
  "Construction progress": "Ecuria e ndërtimit",
  "Where each block stands.": "Ku është secili bllok.",
  "Status as of November 2026": "Gjendja në nëntor 2026",
  "Block 3": "Blloku 3",
  "Blocks 4–7": "Blloqet 4–7",
  "Structure complete; finishing works inside and outside under way": "Struktura e përfunduar; punimet përfundimtare brenda dhe jashtë në vazhdim",
  "Under construction": "Në ndërtim",
  "Foundation stage": "Në fazën e themeleve",
  "Planned": "Të planifikuara",
  "1-bedroom": "1 dhomësh",
  "2-bedroom": "2 dhomësh",
  "3-bedroom": "3 dhomësh",
  "In the centre of Viti.": "Në qendër të Vitis.",
  "Vinex Park sits on Rr. Preshevës in Viti, with the city park positioned at the heart of the development.":
    "Vinex Park ndodhet në Rr. Preshevës në Viti, me parkun e qytetit të vendosur në zemër të zhvillimit.",
  "On-site": "Në vend",
  "Integrated": "E integruar",
  "Setting": "Konteksti",
  "Sustainability & specs": "Qëndrueshmëria & specifikat",
  "Engineered for the long term.": "I projektuar për afatgjatë.",
  "Every residence is equipped for efficient, modern living — with individual heat pumps and a waste lift on every floor.":
    "Çdo banesë është e pajisur për një jetesë eficiente dhe moderne — me pompa termike individuale dhe lift të mbeturinave në çdo kat.",
  "Heating & cooling": "Ngrohja & ftohja",
  "Individual heat pump per residence": "Pompë termike individuale për çdo banesë",
  "Waste system": "Sistemi i mbeturinave",
  "Public space": "Hapësirë publike",
  "City park integrated on-site": "Park i qytetit i integruar në vend",
  "Mixed use": "Përdorim i përzier",
  "Residences + shopping centre": "Banesa + qendër tregtare",
  "Construction": "Ndërtimi",
  "Modern, durable materials": "Materiale moderne dhe të qëndrueshme",
  "Reservations": "Rezervimet",
  "Speak with our team.": "Bisedoni me ekipin tonë.",

  // Residences page
  "A quieter life, in the heart of Viti.": "Një jetë më e qetë, në zemër të Vitis.",
  "17 apartment types in Blocks 1, 2 and 3. In Blocks 1 and 2, each plan is available on every floor from 1 to 9.":
    "17 tipe banesash në Blloqet 1, 2 dhe 3. Në Blloqet 1 dhe 2, çdo plan është i disponueshëm në çdo kat nga 1 në 9.",
  "Size (m²)": "Sipërfaqja (m²)",
  "In Blocks 1 and 2, every plan runs across all nine floors, so every type is available with the orientation and view that suit you.":
    "Në Blloqet 1 dhe 2, çdo plan shtrihet në të nëntë katet, kështu që çdo tip është i disponueshëm me orientimin dhe pamjen që ju përshtatet.",
  "Each residence comes with its own heat pump, and every floor has a dedicated waste lift — small details that make daily life simpler.":
    "Çdo banesë vjen me pompën e vet termike, dhe çdo kat ka një lift të mbeturinave të dedikuar — detaje të vogla që e bëjnë jetën e përditshme më të thjeshtë.",
  "1-bedroom from": "1-dhomësh nga",
  "2-bedroom range": "Diapazoni 2-dhomësh",
  "3-bedroom range": "Diapazoni 3-dhomësh",
  "Heating": "Ngrohja",
  "Individual heat pumps": "Pompa termike individuale",
  "One per residence": "Një për çdo banesë",
  "Waste lift": "Lift i mbeturinave",
  "Every floor": "Çdo kat",
  "Within the complex": "Brenda kompleksit",
  "The conveniences built into the project from day one.":
    "Komoditetet e ndërtuara në projekt që nga dita e parë.",
  "Speak with our team to arrange a viewing or request the full catalog.":
    "Bisedoni me ekipin tonë për të organizuar një vizitë ose për të kërkuar katalogun e plotë.",
  "units shown": "njësi të shfaqura",

  // About
  "A long-term investment by Vinex sh.p.k. in Viti — modern, sustainable spaces in harmony with nature.":
    "Një investim afatgjatë i Vinex sh.p.k. në Viti — hapësira moderne dhe të qëndrueshme në harmoni me natyrën.",
  "About Vinex": "Rreth Vinex",
  "Sustainable construction, modern design.": "Ndërtim i qëndrueshëm, dizajn modern.",
  "At Vinex Park we take pride in delivering exceptional, sustainable construction. With many years of experience in the industry, we specialise in high-quality, innovative buildings that meet our clients' needs and the demands of modern design.":
    "Në Vinex Park, ne krenohemi për ofrimin e zgjidhjeve të jashtëzakonshme dhe të qëndrueshme të ndërtimit. Me shumë vite përvojë në industrinë e ndërtimit, ne jemi të specializuar në krijimin e ndërtesave me cilësi të lartë, inovative që plotësojnë nevojat e klientëve tanë dhe kërkesat e dizajnit modern.",
  "Our team of architects, engineers and skilled construction professionals works closely with every client to make sure each project is delivered on time, on budget and to the highest standards of quality — whether commercial, residential or industrial.":
    "Ekipi ynë i arkitektëve, inxhinierëve dhe profesionistëve të aftë të ndërtimit punon ngushtë me çdo klient për të siguruar që çdo projekt të përfundojë në kohë, brenda buxhetit dhe me standardet më të larta të cilësisë — qoftë ndërtim komercial, rezidencial apo industrial.",
  "From the initial design phase through to final construction, we focus on personalised service, advanced technologies and sustainable building practices, so our projects stand the test of time. At Vinex, we don't just build buildings — we create spaces that inspire and support communities and businesses in harmony with nature.":
    "Nga faza fillestare e projektimit deri në ndërtimin përfundimtar, ne fokusohemi në ofrimin e shërbimeve të personalizuara, teknologjive më të avancuara dhe praktikave të qëndrueshme të ndërtimit, që projektet tona t'i qëndrojnë testit të kohës. Në Vinex, ne nuk ndërtojmë vetëm ndërtesa — ne krijojmë hapësira që frymëzojnë dhe mbështesin komunitetet dhe bizneset në harmoni me natyrën.",
  "Investor": "Investitori",
  "Project": "Projekti",
  "What sets the project apart.": "Çfarë e dallon projektin.",
  "Six commitments that show up in the floor plans, the technical specs and the public spaces.":
    "Gjashtë angazhime që shfaqen në planet e kateve, specifikat teknike dhe hapësirat publike.",
  "Every residence is equipped with its own heat pump for efficient, independent heating and cooling.":
    "Çdo banesë është e pajisur me pompën e vet termike për ngrohje dhe ftohje eficiente, të pavarur.",
  "A dedicated waste lift on each floor — a small detail that makes daily life noticeably easier.":
    "Një lift i dedikuar i mbeturinave në çdo kat — një detaj i vogël që e bën jetën e përditshme dukshëm më të lehtë.",
  "Integrated city park": "Park i qytetit i integruar",
  "The Parku i Qytetit sits at the centre of the development, not at its edge — a public green heart for Viti.":
    "Parku i Qytetit ndodhet në qendër të zhvillimit, jo në buzë — një zemër e gjelbër publike për Vitin.",
  "Shopping centre on-site": "Qendër tregtare në vend",
  "A shopping centre is built into the complex, so daily needs are minutes from your door.":
    "Një qendër tregtare është e ndërtuar në kompleks, kështu që nevojat e përditshme janë minuta nga dera juaj.",
  "7-block masterplan": "Masterplan me 7 blloqe",
  "7 residential blocks planned. Block 1 and Block 2 have nine floors each, and Blocks 1 to 3 offer 17 apartment types from 61 to 137 m².":
    "7 blloqe banimi të planifikuara. Blloku 1 dhe Blloku 2 kanë nëntë kate secili, ndërsa Blloqet 1 deri në 3 ofrojnë 17 tipe banesash nga 61 deri në 137 m².",
  "Built by Vinex sh.p.k.": "Ndërtuar nga Vinex sh.p.k.",
  "Delivered by an experienced Kosovar construction group with a long-standing focus on quality and durability.":
    "I realizuar nga një grup ndërtimor kosovar me përvojë, me një fokus të gjatë në cilësi dhe qëndrueshmëri.",
  "Request the 2026 catalog or arrange a visit.": "Kërko katalogun 2026 ose cakto një vizitë.",
  "Speak with the team": "Bisedo me ekipin",

  // Location
  "In the heart of Viti.": "Në zemër të Vitis.",
  "Vinex Park sits on Rr. Preshevës in the centre of Viti, with the city park designed into the development itself.":
    "Vinex Park ndodhet në Rr. Preshevës, në qendër të Vitis, me parkun e qytetit të projektuar brenda vetë zhvillimit.",
  "City": "Qyteti",
  "Country": "Shteti",
  "Postal code": "Kodi postar",
  "A park at the centre of the city.": "Një park në qendër të qytetit.",
  "Vinex Park brings together residences, public green space and a shopping centre on a single site in central Viti — a walkable everyday environment.":
    "Vinex Park bashkon banesat, hapësirën publike të gjelbër dhe një qendër tregtare në një vend të vetëm në qendër të Vitis — një ambient të përditshëm këmbësor.",
  "Central Viti": "Qendër e Vitis",
  "Parku i Qytetit on-site": "Parku i Qytetit në vend",
  "Find us on the map.": "Na gjeni në hartë.",
  "Everything, on one address.": "Çdo gjë, në një adresë.",
  "The Parku i Qytetit is integrated into the masterplan as a public green space at the centre of Viti.":
    "Parku i Qytetit është i integruar në masterplan si një hapësirë publike e gjelbër në qendër të Vitis.",
  "Qendra Tregtare sits within the complex, putting everyday retail steps from the residences.":
    "Qendra Tregtare ndodhet brenda kompleksit, duke vendosur tregtinë e përditshme disa hapa larg banesave.",
  "7 residential blocks are planned around the park and shopping centre. Blocks 1, 2 and 3 offer 17 apartment types to choose from.":
    "7 blloqe banimi janë të planifikuara rreth parkut dhe qendrës tregtare. Blloqet 1, 2 dhe 3 ofrojnë 17 tipe banesash për të zgjedhur.",

  // Mall / Qendra Tregtare
  "Qendra Tregtare": "Qendra Tregtare",
  "Everyday life, downstairs.": "Jeta e përditshme, poshtë.",
  "A shopping centre built into the Vinex Park masterplan — daily needs and casual visits without leaving the complex.":
    "Një qendër tregtare e ndërtuar në masterplanin e Vinex Park — nevojat e përditshme dhe vizitat e rastit pa dalë nga kompleksi.",
  "With residences": "Me banesat",
  "About Qendra Tregtare": "Rreth Qendrës Tregtare",
  "A village-scale shopping centre.": "Një qendër tregtare në shkallë fshati.",
  "Qendra Tregtare is woven into the Vinex Park masterplan rather than placed beside it — so the residential blocks, the city park and the retail spaces share a single ground plane.":
    "Qendra Tregtare është e ndërthurur në masterplanin e Vinex Park, jo e vendosur pranë tij — kështu që blloqet e banimit, parku i qytetit dhe hapësirat tregtare ndajnë një plan të vetëm.",
  "Tenant mix, opening dates and leasing details are being finalised. Get in touch with our team for the latest information.":
    "Përbërja e qiramarrësve, datat e hapjes dhe detajet e qiradhënies po finalizohen. Kontaktoni ekipin tonë për informacionet më të reja.",
  "Within Vinex Park complex": "Brenda kompleksit Vinex Park",
  "Residential blocks & city park": "Blloqet e banimit & parku i qytetit",
  "Tenant mix": "Përbërja e qiramarrësve",
  "In planning": "Në planifikim",
  "Adjacent to": "Pranë",
  "Bring your brand to Qendra Tregtare.": "Sill markën tënde në Qendrën Tregtare.",
  "Talk to our team about availability, unit sizes and opening timelines.":
    "Bisedo me ekipin tonë për disponueshmërinë, madhësitë e njësive dhe afatet e hapjes.",

  // News
  "Project updates and announcements — all in one place.":
    "Përditësime të projektit dhe njoftime — të gjitha në një vend.",
  "Vinex Park Catalog 2026 published": "Katalogu i Vinex Park 2026 është publikuar",
  "The 2026 catalog presents ten apartment types in Block 1 and Block 2, with the city park and shopping centre at the heart of the development.":
    "Katalogu 2026 paraqet dhjetë tipe banesash në Bllokun 1 dhe Bllokun 2, me parkun e qytetit dhe qendrën tregtare në zemër të zhvillimit.",

  // Contact
  "Vinex Park Sales Office": "Zyra e Shitjes Vinex Park",
  "Manager": "Menaxheri",
  "Architect": "Arkitekti",
  "Construction engineer": "Inxhinieri i ndërtimit",
  "Details": "Detajet",

  // ===== Nav / Header =====
  "Home": "Ballina",
  "About": "Rreth Nesh",
  "The Mall": "Qendra Tregtare",
  "Residences": "Banesat",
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
  
  "All rights reserved.": "Të gjitha të drejtat e rezervuara.",
  "Call us": "Na telefononi",
  "Quick contact": "Kontakt i shpejtë",
  "Compare": "Krahaso",
  "Compare units": "Krahaso njësitë",
  "Clear": "Pastro",
  "Select one more unit to compare.": "Zgjidhni edhe një njësi për ta krahasuar.",
  "Sort by": "Rendit sipas",
  "Default order": "Renditja standarde",
  "Area: small to large": "Sipërfaqja: nga më e vogla",
  "Area: large to small": "Sipërfaqja: nga më e madhja",
  "All blocks": "Të gjithë blloqet",
  "Difference": "Ndryshimi",
  "vs": "kundrejt",
  "No units match these filters.": "Asnjë njësi nuk i përshtatet këtyre filtrave.",
  "The park at Vinex": "Parku në Vinex",
  "Underground parking for every resident and for visitors to the shopping centre.": "Parkingje nëntokësore për çdo banorë dhe vizitorët në Qendrën Tregtare.",
  "In the heart of Viti": "Në zemër të Vitisë",
  "Sports court and play areas — built into the courtyard between blocks.": "Fusha e sportit dhe këndet e argëtimit — të integruara në oborrin mes blloqeve.",
  "Ready for a new way of living?": "A jeni gati për një stil të ri banimi?",
  "A public green heart designed into the masterplan.": "Një zemër e gjelbër publike e projektuar brenda masterplanit.",
  "Aerial render of Qendra Tregtare at Vinex Park": "Pamje ajrore e Qendrës Tregtare në Vinex Park",
  "Aerial view of the city park inside Vinex Park": "Pamje ajrore e parkut të qytetit brenda Vinex Park",
  "Block render": "Pamje e bllokut",
  "Choose your apartment": "Zgjidhni banesën tuaj",
  "From the whole complex to your home.": "Nga i gjithë kompleksi, te shtëpia juaj.",
  "Façade": "Fasada",
  "Façade of the residential blocks at Vinex Park": "Fasada e blloqeve të banimit në Vinex Park",
  "Gallery": "Galeria",
  "Green balconies wrap each residence, with the courtyard set inside the complex.": "Ballkonet e gjelbra rrethojnë çdo banesë, ndërsa oborri ndodhet brenda kompleksit.",
  "Green planted balconies frame each residence on every floor.": "Ballkonet e gjelbra me bimë rrethojnë çdo banesë në çdo kat.",
  "Map": "Harta",
  "Next image": "Imazhi tjetër",
  "Previous image": "Imazhi i mëparshëm",
  "Read": "Lexo",
  "Renders of the residences, the city park and the shopping centre.": "Pamje të banesave, parkut të qytetit dhe qendrës tregtare.",
  "Rooftop terrace render at Vinex Park": "Pamje e tarracës në çati në Vinex Park",
  "Rr. Preshevës, 61000 Viti, Kosovo": "Rr. Preshevës, 61000 Viti, Kosovë",
  "See Vinex Park.": "Shihni Vinex Park.",
  "Shared rooftop terrace at Vinex Park": "Tarraca e përbashkët në çati në Vinex Park",
  "Sports & play": "Sport dhe lojë",
  "Sports court and playground at Vinex Park": "Fusha e sportit dhe lojërat për fëmijë në Vinex Park",
  "Status": "Statusi",
  "Available": "E disponueshme",
  "Reserved": "E rezervuar",
  "Sold": "E shitur",
  "Street-level aerial of the Vinex Park residential blocks": "Pamje ajrore në nivel rruge e blloqeve të banimit në Vinex Park",
  "Street-level render of the Vinex Park residential blocks": "Pamje në nivel rruge e blloqeve të banimit në Vinex Park",
  "The Vinex Park façade rising in the centre of Viti": "Fasada e Vinex Park që ngrihet në qendër të Vitisë",
  "The city park at the centre of Vinex Park, Viti": "Parku i qytetit në qendër të Vinex Park, Viti",
  "The project": "Projekti",
  "Underground parking for residents and visitors at Vinex Park": "Parking nëntokësor për banorët dhe vizitorët në Vinex Park",
  "Use the arrow keys to move between images.": "Përdorni shigjetat për të lëvizur mes imazheve.",
  "City park at Vinex Park": "Parku i qytetit në Vinex Park",
  "Aerial view of the city park at Vinex Park": "Pamje ajrore e parkut të qytetit në Vinex Park",
  "Seating area in the city park at Vinex Park": "Zona e uljes në parkun e qytetit në Vinex Park",
  "A waste lift on every floor": "Lift mbeturinash në çdo kat",
  "An individual heat pump for every residence": "Pompë termike individuale për çdo banesë",
  "Floor plan": "Planimetria",
  "Get directions": "Merr udhëzimet",
  "Explore the site": "Eksploroni kompleksin",
  "Step inside the courtyard.": "Hyni në oborrin e brendshëm.",
  "Tap a number to see what is there. Everything is a few steps from home.": "Prekni një numër për të parë çfarë ka aty. Gjithçka është disa hapa larg shtëpisë.",
  "Top-down render of Vinex Park: residential blocks around a courtyard with a basketball court, playgrounds and gardens": "Pamje nga lart e Vinex Park: blloqet e banimit rreth një oborri me fushë basketbolli, kënde lojërash dhe kopshte",
  "Nine-floor blocks wrap the courtyard on both sides, so most homes look onto green space.": "Blloqet nëntëkatëshe e rrethojnë oborrin nga të dyja anët, kështu që shumica e banesave shohin nga gjelbërimi.",
  "Shared roof terraces with seating above the courtyard.": "Tarraca të përbashkëta në çati me ulëse mbi oborr.",
  "A full court at the centre of the courtyard, framed by trees.": "Një fushë e plotë në qendër të oborrit, e rrethuar me pemë.",
  "Children's playground": "Këndi i lojërave për fëmijë",
  "Play areas on both sides of the court, in sight of the homes around them.": "Hapësira lojërash në të dyja anët e fushës, në pamje të banesave përreth.",
  "Gardens": "Kopshtet",
  "Lawns, trees and paths that loop around the courtyard.": "Lëndina, pemë dhe shtigje që rrethojnë oborrin.",
  "Car parking beside the blocks, with storage units and bicycle parking.": "Parking për vetura pranë blloqeve, me depo dhe parking për biçikleta.",
  "View apartments": "Shiko banesat",
  "See the park": "Shiko parkun",
  "Hello, I'm interested in leasing a space at Qendra Tregtare.": "Përshëndetje, jam i interesuar të marr me qira një hapësirë në Qendrën Tregtare.",
  "Open full size": "Hape në madhësi të plotë",
  "Close": "Mbyll",
  "Furnished layout": "Planimetria e mobiluar",
  "Technical plan": "Plani teknik",
  "Position in the block": "Pozicioni në bllok",
  "Perspective": "Perspektivë",
  "Plan": "Planimetria",
  "Furnished": "E mobiluar",
  "Technical": "Teknike",
  "Zoom in": "Zmadho",
  "Zoom out": "Zvogëlo",
  "Perspective view of the catalogue plan. Tap to open full size.": "Pamje në perspektivë e planimetrisë nga katalogu. Prekeni për ta hapur në madhësi të plotë.",
  "Open menu": "Hap menynë",
  "Close menu": "Mbyll menynë",
  "Language": "Gjuha",
  "Main navigation": "Navigimi kryesor",
  "Skip to content": "Kalo te përmbajtja",
  "Your question": "Pyetja juaj",
  "You've asked a lot of questions in a short time. Please try again in a few minutes or call +383 44 874 177.": "Keni bërë shumë pyetje në një kohë të shkurtër. Provoni përsëri pas disa minutash ose telefononi +383 44 874 177.",
  "Privacy": "Privatësia",
  "We use your details only to answer and follow up on this inquiry.": "Të dhënat tuaja i përdorim vetëm për t’iu përgjigjur dhe për ndjekjen e kësaj kërkese.",
  "Read our privacy notice": "Lexoni njoftimin për privatësinë",
  "See the apartment types": "Shikoni tipet e banesave",
  "Terms": "Kushtet",

  // ===== Home — Hero =====
  "Vinex Park · Viti": "Vinex Park · Viti",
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
  "The central Viti site puts daily retail, services and transit literally at your doorstep — so your Saturday morning starts with a short walk, not a long drive.":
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
  "Apartment": "Banesa",
  "Inquire": "Pyet",
  "Amenities": "Komoditetet",
  "Every day, considered.": "Çdo ditë, e menduar.",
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
  "I would like to book a private viewing of Vinex Park.": "Dëshiroj të rezervoj një vizitë private në Vinex Park.",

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
  "Sending…": "Duke dërguar…",
  "Your inquiry has been received.": "Kërkesa juaj është pranuar.",
  "Our team has your details and message.": "Ekipi ynë ka të dhënat dhe mesazhin tuaj.",
  "Send another inquiry": "Dërgo një kërkesë tjetër",
  "Your inquiry could not be sent. Please try again or call +383 44 874 177.": "Kërkesa juaj nuk u dërgua. Provoni përsëri ose telefononi +383 44 874 177.",
  "Too many inquiries. Please try again later or call our team.": "Shumë kërkesa. Provoni më vonë ose telefononi ekipin tonë.",
  "Ask Vinex Park": "Pyet Vinex Park",
  "Questions about homes or leasing?": "Pyetje për banesat apo qiradhënien?",
  "Get an instant answer based on our project information. For prices and availability, our team will follow up.": "Merrni përgjigje të menjëhershme bazuar në informacionin e projektit. Për çmime dhe disponueshmëri, ekipi ynë do t'ju kontaktojë.",
  "Type your question…": "Shkruani pyetjen tuaj…",
  "Ask": "Pyet",
  "What apartment sizes are available?": "Çfarë madhësish banesash ka?",
  "Can I lease a shop in the shopping centre?": "A mund të marr me qira një lokal në qendrën tregtare?",
  "What features do the homes include?": "Çfarë përfshijnë banesat?",
  "Sorry, the assistant is unavailable right now. Please call +383 44 874 177.": "Na vjen keq, asistenti nuk është i disponueshëm tani. Ju lutem telefononi +383 44 874 177.",
  "Chat on WhatsApp": "Na shkruani në WhatsApp",
  "Hello, I'm interested in Vinex Park.": "Përshëndetje, jam i interesuar për Vinex Park.",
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
  "Something went wrong": "Diçka shkoi keq",
  "Try refreshing or head back home.": "Provoni ta rifreskoni faqen ose kthehuni në ballinë.",
  "Try again": "Provo përsëri",
  "Go home": "Në ballinë",
  "Apartment not found": "Banesa nuk u gjet",
  "Back to residences": "Kthehu te banesat",

  // ===== Contract details form =====
  "Contract details": "Të dhënat për kontratë",
  "Prepare your contract.": "Përgatitni kontratën tuaj.",
  "Your sale contract is made with Vinex sh.p.k. Send the details below so our team can prepare it before you sign.": "Kontrata e shitblerjes lidhet me Vinex sh.p.k. Dërgoni të dhënat më poshtë që ekipi ynë ta përgatisë para nënshkrimit.",
  "How it works": "Si funksionon",
  "Fill in your details as they appear on your ID card or passport.": "Plotësoni të dhënat siç shkruhen në letërnjoftim ose pasaportë.",
  "Our team prepares the contract and contacts you to agree a signing date.": "Ekipi ynë përgatit kontratën dhe ju kontakton për të caktuar datën e nënshkrimit.",
  "Bring your ID card or passport to the signing.": "Sillni letërnjoftimin ose pasaportën në nënshkrim.",
  "Questions? Call": "Pyetje? Telefononi",
  "Buyer": "Blerësi",
  "Full name (as on your ID)": "Emri dhe mbiemri (si në dokument)",
  "Parent's name (optional)": "Emri i prindit (opsional)",
  "If it appears on your ID or contract.": "Nëse shënohet në dokument ose në kontratë.",
  "Date of birth": "Data e lindjes",
  "Citizenship": "Shtetësia",
  "Identity document": "Dokumenti identifikues",
  "Document type": "Lloji i dokumentit",
  "ID card": "Letërnjoftim",
  "Passport": "Pasaportë",
  "Document number": "Numri i dokumentit",
  "Personal number (optional)": "Numri personal (opsional)",
  "The 10-digit number on a Kosovo ID card.": "Numri me 10 shifra në letërnjoftimin e Kosovës.",
  "Do not send a photo or scan of your ID here. Bring the document to the signing and our team will check it in person.": "Mos dërgoni foto ose skanim të dokumentit këtu. Sillni dokumentin në nënshkrim dhe ekipi ynë do ta verifikojë personalisht.",
  "Address and contact": "Adresa dhe kontakti",
  "Street address": "Adresa (rruga dhe numri)",
  "Phone": "Telefoni",
  "Residence": "Banesa",
  "Apartment or penthouse": "Banesa ose penthouse-i",
  "Not decided yet": "Ende pa vendosur",
  "Notes (optional)": "Shënime (opsionale)",
  "For example, a second buyer or the floor you agreed with our team.": "Për shembull, një blerës i dytë ose kati për të cilin jeni marrë vesh me ekipin tonë.",
  "I confirm these details are correct and agree that Vinex sh.p.k. uses them to prepare my sale contract.": "Konfirmoj se këto të dhëna janë të sakta dhe pajtohem që Vinex sh.p.k. t’i përdorë për të përgatitur kontratën time të shitblerjes.",
  "Your details have been received.": "Të dhënat tuaja u pranuan.",
  "Our team will contact you to arrange the contract signing. Please bring the ID card or passport you entered.": "Ekipi ynë do t’ju kontaktojë për nënshkrimin e kontratës. Ju lutemi sillni letërnjoftimin ose pasaportën që keni shënuar.",
  "Your details could not be sent. Please try again or call +383 44 874 177.": "Të dhënat tuaja nuk u dërguan. Provoni përsëri ose telefononi +383 44 874 177.",
  "Too many submissions. Please try again later or call our team.": "Shumë dërgesa. Provoni përsëri më vonë ose telefononi ekipin tonë.",
  "Enter your full name": "Shkruani emrin dhe mbiemrin",
  "Enter your date of birth": "Shkruani datën e lindjes",
  "The buyer must be at least 18 years old": "Blerësi duhet të jetë së paku 18 vjeç",
  "Enter your citizenship": "Shkruani shtetësinë",
  "Use digits only": "Përdorni vetëm shifra",
  "Choose a document type": "Zgjidhni llojin e dokumentit",
  "Enter the document number (letters and digits only)": "Shkruani numrin e dokumentit (vetëm shkronja dhe shifra)",
  "Enter your street address": "Shkruani adresën",
  "Enter your city": "Shkruani qytetin",
  "Enter your country": "Shkruani shtetin",
  "Enter a valid phone number": "Shkruani një numër telefoni të vlefshëm",
  "Please confirm to continue": "Ju lutemi konfirmoni për të vazhduar",
  "Unable to send details": "Të dhënat nuk mund të dërgohen",
};

/** Page titles (set in each route's head) and their Albanian versions. */
const TITLES_SQ: Record<string, string> = {
  "Vinex Park — Where innovation meets nature": "Vinex Park — Ku inovacioni takohet me natyrën",
  "About — Vinex Park": "Rreth nesh — Vinex Park",
  "Contact & Leasing — Vinex Park": "Kontakti dhe qiradhënia — Vinex Park",
  "Contract details — Vinex Park": "Të dhënat për kontratë — Vinex Park",
  "Gallery — Vinex Park": "Galeria — Vinex Park",
  "Infrastructure — Heat pumps, waste lift & parking | Vinex Park":
    "Infrastruktura — Pompa termike, ashensor për mbeturina dhe parking | Vinex Park",
  "Location — Vinex Park, Viti": "Lokacioni — Vinex Park, Viti",
  "News & Events — Vinex Park": "Lajme dhe ngjarje — Vinex Park",
  "Park & Recreation — Vinex Park, Viti": "Parku dhe rekreacioni — Vinex Park, Viti",
  "Privacy — Vinex Park": "Privatësia — Vinex Park",
  "Qendra Tregtare — Vinex Park": "Qendra Tregtare — Vinex Park",
  "Residences — Vinex Park": "Banesat — Vinex Park",
};
const TITLES_EN = Object.fromEntries(Object.entries(TITLES_SQ).map(([en, sq]) => [sq, en]));

/** Keeps the tab title in the chosen language. Edits the title's text node in place, so the
    router can still update it on navigation; the observer then translates the new title. */
function useTitleLanguage(lang: Lang) {
  useEffect(() => {
    const el = document.querySelector("title");
    if (!el) return;
    const apply = () => {
      const node = el.firstChild;
      if (!node || node.nodeType !== Node.TEXT_NODE) return;
      const cur = node.nodeValue ?? "";
      const next = lang === "sq" ? TITLES_SQ[cur] : TITLES_EN[cur];
      if (next && next !== cur) node.nodeValue = next;
    };
    apply();
    const obs = new MutationObserver(apply);
    obs.observe(el, { childList: true, characterData: true, subtree: true });
    return () => obs.disconnect();
  }, [lang]);
}

const LangContext = createContext<{
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (s: string) => string;
}>({ lang: "sq", setLang: () => {}, t: (s) => s });

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("sq");

  useEffect(() => {
    try {
      const stored = (typeof window !== "undefined" && window.localStorage.getItem("vinex-lang")) as Lang | null;
      if (stored === "en" || stored === "sq") {
        setLangState(stored);
        document.documentElement.lang = stored;
      }
    } catch {
      // Storage can be blocked (private mode); the default language is fine.
    }
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      window.localStorage.setItem("vinex-lang", l);
    } catch {
      // Not persisting the choice is harmless.
    }
    if (typeof document !== "undefined") document.documentElement.lang = l === "sq" ? "sq" : "en";
  };

  useTitleLanguage(lang);

  const t = (s: string) => (lang === "sq" ? (SQ[s] ?? s) : s);

  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>;
}

export const useT = () => useContext(LangContext);
