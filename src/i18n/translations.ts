export type Language = "en" | "ms";

const translations: Record<string, Record<Language, string>> = {
  // Nav
  "nav.home": { en: "Home", ms: "Utama" },
  "nav.about": { en: "About Us", ms: "Tentang Kami" },
  "nav.services": { en: "Services", ms: "Perkhidmatan" },
  "nav.caseStudies": { en: "Case Studies", ms: "Kajian Kes" },
  "nav.contact": { en: "Contact Us", ms: "Hubungi Kami" },

  // Hero
  "hero.headline": {
    en: "Transform Your Business with Leading-Edge Licensing, Market Expansion & Strategic Advisory",
    ms: "Transformasikan Perniagaan Anda dengan Pelesenan Terkini, Pengembangan Pasaran & Nasihat Strategik",
  },
  "hero.subheadline": {
    en: "Elevate Nexus Solutions provides expert consultancy for Oil & Gas Service Engineering (OGSE) companies. Leverage our insights into licensing readiness, joint venture advisory, and Middle East market expansion to stay ahead.",
    ms: "Elevate Nexus Solutions menyediakan perundingan pakar untuk syarikat Kejuruteraan Perkhidmatan Minyak & Gas (OGSE). Manfaatkan wawasan kami dalam kesediaan pelesenan, nasihat usaha sama, dan pengembangan pasaran Timur Tengah.",
  },
  "hero.cta": {
    en: "Get Started with a Free Consultation",
    ms: "Mulakan dengan Perundingan Percuma",
  },

  // Services
  "services.title": { en: "Our Core Services", ms: "Perkhidmatan Teras Kami" },
  "services.subtitle": {
    en: "Comprehensive consultancy tailored for the oil & gas sector.",
    ms: "Perundingan komprehensif yang disesuaikan untuk sektor minyak & gas.",
  },
  "services.licensing.title": { en: "Licensing Retainer", ms: "Retainer Pelesenan" },
  "services.licensing.tagline": { en: "Stay Compliant, Stay Competitive", ms: "Kekal Patuh, Kekal Berdaya Saing" },
  "services.licensing.desc": {
    en: "Elevate Nexus ensures your company's licensing is always in top shape with continuous monitoring and proactive advisory. Keep your business tender-ready without internal distractions.",
    ms: "Elevate Nexus memastikan pelesenan syarikat anda sentiasa dalam keadaan terbaik dengan pemantauan berterusan dan nasihat proaktif. Pastikan perniagaan anda sentiasa bersedia untuk tender.",
  },
  "services.licensing.detail": {
    en: "Like global consultancies, Elevate Nexus ensures your licensing readiness is always monitored and future-proofed, so you stay on top of industry shifts and regulatory changes like CPTPP and SWEC restructuring.",
    ms: "Seperti firma perundingan global, Elevate Nexus memastikan kesediaan pelesenan anda sentiasa dipantau dan dikalis masa depan, supaya anda sentiasa mengikuti perubahan industri dan peraturan seperti CPTPP dan penstrukturan semula SWEC.",
  },
  "services.licensing.cta": { en: "Request Licensing Support", ms: "Mohon Sokongan Pelesenan" },
  "services.licensing.included": { en: "What's included:", ms: "Apa yang termasuk:" },
  "services.licensing.item1": { en: "Continuous licensing monitoring", ms: "Pemantauan pelesenan berterusan" },
  "services.licensing.item2": { en: "Regulatory compliance advisory", ms: "Nasihat pematuhan peraturan" },
  "services.licensing.item3": { en: "Tender readiness preparation", ms: "Penyediaan kesediaan tender" },
  "services.licensing.item4": { en: "CPTPP & SWEC guidance", ms: "Panduan CPTPP & SWEC" },
  "services.licensing.item5": { en: "Proactive risk identification", ms: "Pengenalpastian risiko proaktif" },

  "services.partnership.title": { en: "Strategic Partnership Advisory", ms: "Nasihat Perkongsian Strategik" },
  "services.partnership.tagline": { en: "Maximize Value, Minimize Risk", ms: "Maksimumkan Nilai, Minimumkan Risiko" },
  "services.partnership.desc": {
    en: "Our expert advisory guides you through the complexities of joint ventures, ensuring a robust, risk-managed strategy aligned with your long-term goals.",
    ms: "Nasihat pakar kami membimbing anda melalui kerumitan usaha sama, memastikan strategi yang kukuh dan selaras dengan matlamat jangka panjang anda.",
  },
  "services.partnership.cta": { en: "Start Building Partnerships", ms: "Mula Membina Perkongsian" },
  "services.partnership.approach": { en: "Our approach:", ms: "Pendekatan kami:" },
  "services.partnership.item1": { en: "Joint venture landscape analysis", ms: "Analisis landskap usaha sama" },
  "services.partnership.item2": { en: "Risk-managed strategy development", ms: "Pembangunan strategi terurus risiko" },
  "services.partnership.item3": { en: "Partner identification & vetting", ms: "Pengenalpastian & penyaringan rakan kongsi" },
  "services.partnership.item4": { en: "Regional mandate compliance (Sabah)", ms: "Pematuhan mandat wilayah (Sabah)" },
  "services.partnership.item5": { en: "Long-term partnership structuring", ms: "Penstrukturan perkongsian jangka panjang" },

  "services.expansion.title": { en: "Middle East & International Market Expansion", ms: "Pengembangan Pasaran Timur Tengah & Antarabangsa" },
  "services.expansion.tagline": { en: "Unlock New Opportunities", ms: "Buka Peluang Baharu" },
  "services.expansion.desc": {
    en: "Simplify your market entry into the Middle East with our advisory services, guiding you through vendor registration and ensuring you're ready for large-scale oil and gas projects.",
    ms: "Permudahkan kemasukan pasaran anda ke Timur Tengah dengan perkhidmatan nasihat kami, membimbing anda melalui pendaftaran vendor dan memastikan anda bersedia untuk projek minyak dan gas berskala besar.",
  },
  "services.expansion.cta": { en: "Start Expanding Today", ms: "Mula Berkembang Hari Ini" },

  "services.intelligence.title": { en: "OGSE Intelligence System", ms: "Sistem Perisikan OGSE" },
  "services.intelligence.tagline": { en: "Know Before Others Do", ms: "Tahu Sebelum Orang Lain" },
  "services.intelligence.descHome": {
    en: "Your market moves daily. Tender releases, regulatory shifts, competitor signals — most companies find out too late. Our intelligence system monitors everything automatically, so your team acts on insight, not assumption.",
    ms: "Pasaran anda bergerak setiap hari. Pengeluaran tender, perubahan peraturan, isyarat pesaing — kebanyakan syarikat mengetahuinya terlalu lewat. Sistem perisikan kami memantau semuanya secara automatik, supaya pasukan anda bertindak berdasarkan wawasan, bukan andaian.",
  },
  "services.intelligence.desc": {
    en: "Your competitors are not smarter — they just have better systems. We build and run your market intelligence infrastructure, so your team spends time deciding, not searching.",
    ms: "Pesaing anda tidak lebih bijak — mereka cuma mempunyai sistem yang lebih baik. Kami membina dan mengendalikan infrastruktur perisikan pasaran anda, supaya pasukan anda meluangkan masa membuat keputusan, bukan mencari maklumat.",
  },
  "services.intelligence.homeCta": { en: "Activate Your Intelligence", ms: "Aktifkan Perisikan Anda" },
  "services.intelligence.cta": { en: "Build Your Intelligence System", ms: "Bina Sistem Perisikan Anda" },
  "services.intelligence.approach": { en: "Our approach:", ms: "Pendekatan kami:" },
  "services.intelligence.item1": { en: "System designed around your target markets and service scope", ms: "Sistem direka berdasarkan pasaran sasaran dan skop perkhidmatan anda" },
  "services.intelligence.item2": { en: "Integrated with your existing licensing and partnership strategy", ms: "Disepadukan dengan strategi pelesenan dan perkongsian sedia ada anda" },
  "services.intelligence.item3": { en: "Delivered as a live dashboard, not static reports", ms: "Disampaikan sebagai papan pemuka langsung, bukan laporan statik" },
  "services.intelligence.item4": { en: "Ongoing subscription — intelligence that compounds over time", ms: "Langganan berterusan — perisikan yang terkumpul dari semasa ke semasa" },
  "services.expansion.operators": { en: "Operators we cover:", ms: "Pengendali yang kami liputi:" },

  // Leading Statement
  "leading.title": { en: "Inspired by Industry Leaders, Built for You", ms: "Diilhamkan oleh Pemimpin Industri, Dibina untuk Anda" },
  "leading.body": {
    en: "Elevate Nexus Solutions delivers expert guidance with a tailored approach that focuses on sustainable business growth. We combine data-driven strategies, meticulous execution, and deep industry knowledge to ensure our clients remain ahead of the curve.",
    ms: "Elevate Nexus Solutions menyampaikan panduan pakar dengan pendekatan yang disesuaikan yang memberi tumpuan kepada pertumbuhan perniagaan yang mampan. Kami menggabungkan strategi dipacu data, pelaksanaan teliti, dan pengetahuan industri yang mendalam.",
  },
  "leading.cta": { en: "Partner with Experts Today", ms: "Berkongsian dengan Pakar Hari Ini" },
  "leading.dataDriven": { en: "Data-Driven", ms: "Dipacu Data" },
  "leading.dataDrivenDesc": { en: "Strategies backed by deep analytics and market intelligence", ms: "Strategi disokong oleh analitik mendalam dan perisikan pasaran" },
  "leading.resultsFocused": { en: "Results-Focused", ms: "Fokus Keputusan" },
  "leading.resultsFocusedDesc": { en: "Measurable outcomes that drive sustainable business growth", ms: "Hasil yang boleh diukur yang memacu pertumbuhan perniagaan mampan" },
  "leading.riskManaged": { en: "Risk-Managed", ms: "Terurus Risiko" },
  "leading.riskManagedDesc": { en: "Proven frameworks that minimize risk and maximize value", ms: "Rangka kerja terbukti yang meminimumkan risiko dan memaksimumkan nilai" },
  "leading.valueOptimization": { en: "Value Optimization", ms: "Pengoptimuman Nilai" },
  "leading.valueOptimizationDesc": { en: "Maximizing returns across your entire portfolio", ms: "Memaksimumkan pulangan di seluruh portfolio anda" },
  "leading.intelligenceDriven": { en: "Intelligence-Driven", ms: "Dipacu Perisikan" },
  "leading.intelligenceDrivenDesc": { en: "Real-time market radar that turns complexity into your competitive advantage", ms: "Radar pasaran masa nyata yang menukar kerumitan menjadi kelebihan daya saing anda" },

  // About
  "about.headline": { en: "Strategic Advisory for OGSE Companies", ms: "Nasihat Strategik untuk Syarikat OGSE" },
  "about.subtitle": { en: "Shaping Your Path to Sustainable Growth", ms: "Membentuk Laluan Anda ke Pertumbuhan Mampan" },
  "about.body": {
    en: "At Elevate Nexus Solutions, we specialize in enabling Oil & Gas Service Engineering (OGSE) companies to achieve sustainable success through regulatory excellence, partnership strategies, and seamless market expansion. Our hands-on experience ensures we offer actionable insights, not just theoretical advice.",
    ms: "Di Elevate Nexus Solutions, kami pakar dalam membolehkan syarikat Kejuruteraan Perkhidmatan Minyak & Gas (OGSE) mencapai kejayaan mampan melalui kecemerlangan kawal selia, strategi perkongsian, dan pengembangan pasaran yang lancar.",
  },
  "about.whyTitle": { en: "Why Elevate Nexus Solutions?", ms: "Mengapa Elevate Nexus Solutions?" },
  "about.expertise": { en: "Proven Expertise", ms: "Kepakaran Terbukti" },
  "about.expertiseDesc": {
    en: "We combine global consulting experience with a sharp focus on the oil & gas sector.",
    ms: "Kami menggabungkan pengalaman perundingan global dengan fokus tajam pada sektor minyak & gas.",
  },
  "about.tailored": { en: "Tailored Solutions", ms: "Penyelesaian Disesuaikan" },
  "about.tailoredDesc": {
    en: "Our solutions are designed to meet the unique needs of your business.",
    ms: "Penyelesaian kami direka untuk memenuhi keperluan unik perniagaan anda.",
  },
  "about.partnership": { en: "Long-Term Partnership", ms: "Perkongsian Jangka Panjang" },
  "about.partnershipDesc": {
    en: "We build long-lasting relationships focused on sustainable growth.",
    ms: "Kami membina hubungan berpanjangan yang memberi tumpuan kepada pertumbuhan mampan.",
  },

  // Contact
  "contact.headline": { en: "Let's Discuss Your Strategic Needs", ms: "Mari Bincangkan Keperluan Strategik Anda" },
  "contact.body": {
    en: "Ready to take your business to the next level? Contact us today to discover how Elevate Nexus Solutions can provide the expert guidance you need.",
    ms: "Bersedia untuk membawa perniagaan anda ke peringkat seterusnya? Hubungi kami hari ini untuk mengetahui bagaimana Elevate Nexus Solutions boleh menyediakan panduan pakar yang anda perlukan.",
  },
  "contact.name": { en: "Name", ms: "Nama" },
  "contact.email": { en: "Email", ms: "E-mel" },
  "contact.company": { en: "Company Name", ms: "Nama Syarikat" },
  "contact.message": { en: "Message", ms: "Mesej" },
  "contact.send": { en: "Send Message", ms: "Hantar Mesej" },
  "contact.sent": { en: "Message sent! We'll be in touch.", ms: "Mesej dihantar! Kami akan menghubungi anda." },
  "contact.directTitle": { en: "Get in Touch Directly", ms: "Hubungi Kami Secara Langsung" },
  "contact.error": { en: "Could not send your message. Please try again or email us directly.", ms: "Mesej tidak dapat dihantar. Sila cuba lagi atau e-mel kami terus." },
  "contact.requiredFields": { en: "Please fill in all required fields", ms: "Sila isi semua ruangan yang diperlukan" },

  // Case Studies
  "cases.headline": { en: "Proven Success with Industry Leaders", ms: "Kejayaan Terbukti dengan Pemimpin Industri" },
  "cases.body": {
    en: "See how Elevate Nexus has helped businesses navigate the complex landscape of licensing, partnerships, and market expansion.",
    ms: "Lihat bagaimana Elevate Nexus telah membantu perniagaan menavigasi landskap kompleks pelesenan, perkongsian, dan pengembangan pasaran.",
  },
  "cases.caseStudy": { en: "Case Study", ms: "Kajian Kes" },
  "cases.challenge": { en: "Challenge", ms: "Cabaran" },
  "cases.solution": { en: "Our Solution", ms: "Penyelesaian Kami" },
  "cases.results": { en: "Results", ms: "Keputusan" },
  "cases.1.challenge": {
    en: "A mid-size OGSE company was struggling with licensing compliance across multiple jurisdictions, risking tender eligibility.",
    ms: "Sebuah syarikat OGSE bersaiz sederhana menghadapi masalah pematuhan pelesenan merentas pelbagai bidang kuasa, mengancam kelayakan tender.",
  },
  "cases.1.solution": {
    en: "Elevate Nexus conducted a comprehensive licensing audit, established a monitoring framework, and provided ongoing advisory.",
    ms: "Elevate Nexus menjalankan audit pelesenan komprehensif, mewujudkan rangka kerja pemantauan, dan menyediakan nasihat berterusan.",
  },
  "cases.1.result": {
    en: "Achieved 100% licensing compliance within 3 months. The client successfully participated in 5 major tenders previously at risk.",
    ms: "Mencapai pematuhan pelesenan 100% dalam 3 bulan. Pelanggan berjaya menyertai 5 tender utama yang sebelum ini berisiko.",
  },
  "cases.2.challenge": {
    en: "An OGSE firm needed to form a strategic joint venture for the Sabah regional mandated tender threshold but lacked the expertise to negotiate optimal terms.",
    ms: "Sebuah firma OGSE perlu membentuk usaha sama strategik untuk ambang tender mandat wilayah Sabah tetapi tidak mempunyai kepakaran untuk merundingkan terma optimum.",
  },
  "cases.2.solution": {
    en: "Our advisory team structured the JV framework, identified ideal partners, and managed the negotiation process end-to-end.",
    ms: "Pasukan nasihat kami menyusun rangka kerja JV, mengenal pasti rakan kongsi ideal, dan menguruskan proses rundingan dari awal hingga akhir.",
  },
  "cases.2.result": {
    en: "Successfully formed a risk-balanced JV that secured a RM50M contract within the first year of operations.",
    ms: "Berjaya membentuk JV seimbang risiko yang memperoleh kontrak RM50J dalam tahun pertama operasi.",
  },
  "cases.3.challenge": {
    en: "A Malaysian OGSE company wanted to expand into the Middle East but faced complex vendor registration requirements and unfamiliar regulatory landscapes.",
    ms: "Sebuah syarikat OGSE Malaysia ingin berkembang ke Timur Tengah tetapi menghadapi keperluan pendaftaran vendor yang kompleks dan landskap peraturan yang tidak dikenali.",
  },
  "cases.3.solution": {
    en: "Elevate Nexus provided end-to-end market entry advisory, including vendor registration with Saudi Aramco and QatarEnergy.",
    ms: "Elevate Nexus menyediakan nasihat kemasukan pasaran dari awal hingga akhir, termasuk pendaftaran vendor dengan Saudi Aramco dan QatarEnergy.",
  },
  "cases.3.result": {
    en: "Completed vendor registration in 2 countries within 6 months. Client secured their first international project worth USD 8M.",
    ms: "Pendaftaran vendor selesai di 2 negara dalam 6 bulan. Pelanggan memperoleh projek antarabangsa pertama bernilai USD 8J.",
  },
  "cases.4.challenge": {
    en: "A licensed, compliant OGSE company was consistently losing tenders to faster-moving competitors. Their team spent significant hours weekly manually tracking opportunities, regulatory updates, and market movements — often finding out too late.",
    ms: "Sebuah syarikat OGSE yang berlesen dan patuh sentiasa kehilangan tender kepada pesaing yang bergerak lebih pantas. Pasukan mereka menghabiskan banyak jam setiap minggu menjejak peluang, kemas kini peraturan, dan pergerakan pasaran secara manual — selalunya mengetahuinya terlalu lewat.",
  },
  "cases.4.solution": {
    en: "Elevate Nexus designed and deployed an OGSE Intelligence System — automating tender monitoring, regulatory alerts, and competitor tracking into a single live dashboard tailored to their service scope and target operators.",
    ms: "Elevate Nexus mereka bentuk dan melaksanakan Sistem Perisikan OGSE — mengautomasikan pemantauan tender, amaran peraturan, dan penjejakan pesaing ke dalam satu papan pemuka langsung yang disesuaikan dengan skop perkhidmatan dan pengendali sasaran mereka.",
  },
  "cases.4.result": {
    en: "Reduced market monitoring effort by 70%. Client identified and responded to 3 high-fit tender opportunities within the first 60 days — previously missed due to timing gaps.",
    ms: "Mengurangkan usaha pemantauan pasaran sebanyak 70%. Pelanggan mengenal pasti dan bertindak balas terhadap 3 peluang tender yang sangat sesuai dalam tempoh 60 hari pertama — sebelum ini terlepas akibat jurang masa.",
  },

  // Footer
  "footer.quickLinks": { en: "Quick Links", ms: "Pautan Pantas" },
  "footer.contact": { en: "Contact", ms: "Hubungi" },
  "footer.rights": { en: "All rights reserved.", ms: "Hak cipta terpelihara." },
  "footer.brandDesc": {
    en: "Expert consultancy for Oil & Gas Service Engineering companies. Licensing, partnerships, and market expansion.",
    ms: "Perundingan pakar untuk syarikat Kejuruteraan Perkhidmatan Minyak & Gas. Pelesenan, perkongsian, dan pengembangan pasaran.",
  },

  // Chatbot
  "chat.greeting": { en: "Hi! I'm Carissa. How can I help you today?", ms: "Hi! Saya Carissa. Bagaimana saya boleh membantu anda hari ini?" },
  "chat.placeholder": { en: "Type your message...", ms: "Taip mesej anda..." },
  "chat.assistant": { en: "Elevate Nexus Assistant", ms: "Pembantu Elevate Nexus" },
  "chat.defaultReply": {
    en: "Thanks for your message! Our team will get back to you shortly. For immediate assistance, please contact us at farizzulsarifin@elevatenxs.com.",
    ms: "Terima kasih atas mesej anda! Pasukan kami akan menghubungi anda tidak lama lagi. Untuk bantuan segera, sila hubungi kami di farizzulsarifin@elevatenxs.com.",
  },
  "chat.servicesReply": {
    en: "We offer three core services: Licensing Retainer, Strategic Partnership Advisory, and Middle East & International Market Expansion. Would you like to learn more about any of these?",
    ms: "Kami menawarkan tiga perkhidmatan teras: Retainer Pelesenan, Nasihat Perkongsian Strategik, dan Pengembangan Pasaran Timur Tengah & Antarabangsa. Ingin tahu lebih lanjut?",
  },
  "chat.contactReply": {
    en: "You can reach us at farizzulsarifin@elevatenxs.com or khairulanwar@elevatenxs.com. You can also fill out our contact form!",
    ms: "Anda boleh menghubungi kami di farizzulsarifin@elevatenxs.com atau khairulanwar@elevatenxs.com. Anda juga boleh mengisi borang hubungi kami!",
  },
  "chat.consultReply": {
    en: "We'd love to schedule a free consultation! Please visit our Contact page or share your email and we'll reach out.",
    ms: "Kami ingin menjadualkan perundingan percuma! Sila layari halaman Hubungi Kami atau kongsikan e-mel anda.",
  },

  // Search
  "search.placeholder": { en: "Search services, case studies, pages...", ms: "Cari perkhidmatan, kajian kes, halaman..." },
  "search.noResults": { en: "No results found. Try a different keyword.", ms: "Tiada keputusan ditemui. Cuba kata kunci lain." },
  "search.hint": { en: "Start typing to search across all content", ms: "Mula menaip untuk mencari merentas semua kandungan" },
  "search.toClose": { en: "to close", ms: "untuk tutup" },
  "search.toSearch": { en: "to search", ms: "untuk cari" },
};

export default translations;
