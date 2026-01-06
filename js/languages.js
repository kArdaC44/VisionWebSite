// ===== Multi-Language Support =====
const translations = {
    tr: {
        nav: {
            home: "Ana Sayfa",
            about: "Hakkımızda",
            faculties: "Fakülteler",
            research: "Araştırma",
            news: "Haberler",
            gallery: "Galeri",
            videos: "Videolar",
            contact: "İletişim",
            application: "Başvuru"
        },
        hero: {
            title1: "Geleceği",
            title2: "Şekillendiren",
            title3: "Eğitim",
            subtitle: "Uluslararası Vizyon Üniversitesi ile hayallerinizi gerçeğe dönüştürün. Modern eğitim anlayışı, deneyimli akademik kadro ve global fırsatlar.",
            apply: "Hemen Başvur",
            learnMore: "Daha Fazla Bilgi"
        },
        stats: {
            experience: "Yıllık Deneyim",
            faculties: "Fakülte",
            programs: "Akademik Program",
            students: "+ Öğrenci"
        },
        about: {
            tag: "Hakkımızda",
            title: "Vizyonumuz ve Misyonumuz",
            description: "Eğitimde mükemmelliği hedefleyen, öğrencilerine global fırsatlar sunan bir üniversite",
            mission: "Misyonumuz",
            missionText: "Öğrencilerimize kaliteli eğitim sunarak, onları geleceğe hazırlamak ve topluma değer katan bireyler yetiştirmek.",
            vision: "Vizyonumuz",
            visionText: "Bölgesinde öncü, uluslararası tanınırlığa sahip, yenilikçi ve sürdürülebilir bir üniversite olmak.",
            values: "Değerlerimiz",
            valuesText: "Mükemmellik, yenilikçilik, çeşitlilik, etik değerler ve toplumsal sorumluluk temel değerlerimizdir.",
            rector: "Rektör",
            history: "Tarihçe",
            organization: "Organizasyon",
            documents: "Önemli Belgeler"
        },
        faculties: {
            tag: "Fakülteler",
            title: "Akademik Programlarımız",
            description: "Geniş yelpazede akademik programlar ve modern eğitim imkanları",
            details: "Detaylar →"
        },
        research: {
            tag: "Araştırma",
            title: "Bilimsel Çalışmalar",
            description: "Araştırma ve geliştirme faaliyetlerimiz"
        },
        contact: {
            tag: "İletişim",
            title: "Bizimle İletişime Geçin",
            description: "Sorularınız için bize ulaşabilirsiniz",
            address: "Adres",
            phone: "Telefon",
            email: "E-Mail",
            send: "Gönder"
        },
        quickAccess: {
            vibis: "VİBİS",
            vibisDesc: "Öğrenci Bilgi Sistemi",
            visionMail: "Vision Mail",
            visionMailDesc: "Üniversite E-Posta",
            academicCalendar: "Akademik Takvim",
            academicCalendarDesc: "Dönem ve Sınav Tarihleri",
            erasmus: "Erasmus",
            erasmusDesc: "Uluslararası Programlar"
        },
        news: {
            tag: "Haberler",
            title: "Son Haberler ve Duyurular",
            description: "Üniversitemizden güncel haberler",
            readMore: "Devamını Oku →",
            viewAll: "Tüm Haberleri Gör"
        },
        studentServices: {
            tag: "Öğrenci Hizmetleri",
            title: "Öğrencilerimize Sunduğumuz Hizmetler",
            description: "Öğrencilerimizin ihtiyaç duyduğu tüm hizmetlere kolayca erişebilmesi için",
            studentAffairs: "Öğrenci İşleri",
            studentAffairsDesc: "Kayıt, transkript, mezuniyet işlemleri ve diğer öğrenci işleri hizmetleri",
            scholarships: "Burslar",
            scholarshipsDesc: "Başarı, ihtiyaç ve özel burs programları hakkında bilgi ve başvuru",
            dormitory: "Yurt Bilgileri",
            dormitoryDesc: "Öğrenci yurtları, konaklama imkanları ve başvuru süreçleri",
            idCard: "Kimlik Kartı",
            idCardDesc: "Öğrenci kimlik kartı başvurusu ve yenileme işlemleri",
            library: "Kütüphane",
            libraryDesc: "Kütüphane hizmetleri, online katalog ve kaynak erişimi",
            careerCenter: "Kariyer Merkezi",
            careerCenterDesc: "Kariyer danışmanlığı, staj ve iş imkanları",
            contactLink: "İletişim →",
            detailsLink: "Detaylar →",
            applicationLink: "Başvuru →"
        },
        academicCalendar: {
            tag: "Akademik Takvim",
            title: "2024-2025 Akademik Yılı",
            description: "Önemli akademik tarihler ve etkinlikler",
            fallStart: "Güz Dönemi Başlangıcı",
            fallStartDesc: "2024-2025 Akademik yılı güz dönemi başlangıç tarihi",
            fallExams: "Final Sınavları",
            fallExamsDesc: "Güz dönemi final sınavları başlangıç tarihi",
            springStart: "Bahar Dönemi Başlangıcı",
            springStartDesc: "2024-2025 Akademik yılı bahar dönemi başlangıç tarihi",
            springExams: "Final Sınavları",
            springExamsDesc: "Bahar dönemi final sınavları başlangıç tarihi"
        },
        erasmus: {
            tag: "Erasmus",
            title: "Uluslararası Değişim Programları",
            description: "Avrupa ve dünya genelinde eğitim ve staj imkanları",
            studentExchange: "Öğrenci Değişimi",
            studentExchangeDesc: "Avrupa üniversitelerinde 1-2 dönem eğitim görme imkanı",
            internship: "Staj Programları",
            internshipDesc: "Avrupa'da staj yapma ve iş deneyimi kazanma fırsatı",
            facultyExchange: "Öğretim Üyesi Değişimi",
            facultyExchangeDesc: "Akademik personelimiz için öğretim hareketliliği",
            apply: "Başvuru Yap",
            moreInfo: "Daha Fazla Bilgi"
        },
        researchItems: {
            journal: "Vision Journal",
            journalDesc: "Akademik dergimiz ile bilimsel yayınlar yapıyoruz",
            conferences: "Uluslararası Konferanslar",
            conferencesDesc: "Düzenli olarak uluslararası bilimsel konferanslar düzenliyoruz",
            publications: "Yayınlar",
            publicationsDesc: "Akademik personelimizin bilimsel yayınları"
        },
        carousel: {
            visionUni: "Vision University",
            visionUniDesc: "Uluslararası Vizyon Üniversitesi - Hemen Başvur!",
            applyNow: "Başvuru Yap →",
            modernCampus: "Modern Kampüs",
            modernCampusDesc: "Teknoloji ile donatılmış modern sınıflar ve laboratuvarlar",
            library: "Kütüphane",
            libraryDesc: "Geniş kitap koleksiyonu ve dijital kaynaklara erişim",
            laboratories: "Laboratuvarlar",
            laboratoriesDesc: "Son teknoloji laboratuvarlar ile pratik eğitim",
            studentLife: "Öğrenci Yaşamı",
            studentLifeDesc: "Zengin sosyal aktiviteler ve kulüpler",
            academicExcellence: "Akademik Mükemmellik",
            academicExcellenceDesc: "Deneyimli akademik kadro ile kaliteli eğitim",
            collaborations: "Uluslararası İşbirlikleri",
            collaborationsDesc: "Dünya çapında üniversitelerle ortaklıklar",
            futureEducation: "Geleceği Şekillendiren Eğitim",
            futureEducationDesc: "Öğrencilerimizi geleceğe hazırlıyoruz",
            prev: "Önceki",
            next: "Sonraki"
        },
        facultiesItems: {
            law: "Hukuk Fakültesi",
            lawDesc: "Modern hukuk eğitimi ile adalet sistemine katkı sağlayan hukukçular yetiştiriyoruz.",
            engineering: "Mühendislik ve Mimarlık",
            engineeringDesc: "İnşaat, Bilgisayar, Mimarlık ve İç Mimarlık programları ile teknik uzmanlar yetiştiriyoruz.",
            socialSciences: "Sosyal Bilimler",
            socialSciencesDesc: "Psikoloji ve Rehberlik programları ile topluma hizmet eden profesyoneller yetiştiriyoruz.",
            healthSciences: "Sağlık Bilimleri",
            healthSciencesDesc: "Hemşirelik programı ile sağlık sektörüne nitelikli personel yetiştiriyoruz.",
            phd: "Doktora Programı",
            phdDesc: "Klinik Psikoloji alanında doktora programı ile akademik kariyer imkanı sunuyoruz.",
            researchInstitutes: "Araştırma Enstitüleri",
            researchInstitutesDesc: "Balkan Araştırmaları ve Sosyal Bilimler Enstitüleri ile bilimsel araştırmalar yürütüyoruz."
        },
        newsItems: {
            news1Title: "Gostivar Belediye Başkan Adayı Dr. Valbon Limani Üniversitemizi Ziyaret Etti",
            news1Desc: "Gostivar Belediye Başkan adayı Dr. Valbon Limani, üniversitemizi ziyaret ederek öğrencilerle bir araya geldi.",
            news2Title: "12. Yıl Dönümümüzde 9 Yeni Akademik Ders Kitabı Tanıtıldı",
            news2Desc: "Üniversitemizin 12. kuruluş yıl dönümünde 9 yeni akademik ders kitabı tanıtıldı.",
            news3Title: "Öğrenci Bilimsel Sempozyumu Başarıyla Tamamlandı",
            news3Desc: "Bilim ve İnovasyon temalı öğrenci bilimsel sempozyumu yoğun katılımla gerçekleştirildi."
        },
        contactForm: {
            namePlaceholder: "Ad Soyad",
            emailPlaceholder: "E-Mail",
            subjectPlaceholder: "Konu",
            messagePlaceholder: "Mesajınız"
        },
        footer: {
            description: "Geleceği şekillendiren eğitim anlayışı ile öğrencilerimize en iyi eğitim imkanlarını sunuyoruz.",
            quickLinks: "Hızlı Linkler",
            student: "Öğrenci",
            contact: "İletişim",
            copyright: "Tüm hakları saklıdır."
        },
        aboutPage: {
            rector: "Rektör",
            rectorTitle: "Rektörümüz",
            rectorDesc: "Üniversitemizin liderliğini yapan rektörümüz hakkında",
            rectorName: "Prof. Dr. Ahmet Vecdi Can",
            rectorPosition: "Rektör",
            rectorBio1: "Prof. Dr. Ahmet Vecdi Can, uluslararası eğitim alanında geniş deneyime sahip bir akademisyendir. Üniversitemizin kuruluşundan bu yana eğitim kalitesinin artırılması ve uluslararası standartlara ulaşılması için önemli katkılar sağlamıştır.",
            rectorBio2: "Akademik kariyeri boyunca birçok uluslararası projede yer almış ve çok sayıda bilimsel yayına imza atmıştır. Öğrenci odaklı eğitim anlayışı ve yenilikçi yaklaşımı ile üniversitemizi bölgesinde öncü bir konuma taşımıştır.",
            rectorBio3: "Rektörümüz, öğrencilerimizin akademik ve kişisel gelişimlerini desteklemek, uluslararası işbirliklerini güçlendirmek ve araştırma faaliyetlerini artırmak için çalışmaktadır.",
            history: "Tarihçe",
            historyTitle: "Üniversitemizin Tarihçesi",
            historyDesc: "Kuruluşumuzdan bugüne kadar geçen süreç",
            history2013: "Kuruluş",
            history2013Desc: "International Vision University, Kuzey Makedonya'da eğitim alanında önemli bir boşluğu doldurmak amacıyla kuruldu. Üniversitemiz, modern eğitim anlayışı ve uluslararası standartlarla eğitim vermeye başladı.",
            history2014: "İlk Mezunlar",
            history2014Desc: "Üniversitemizden ilk mezunlarını verdi. Bu mezunlar, eğitim kalitemizin en önemli göstergesi oldu ve başarılı kariyerlerine başladılar.",
            history2016: "Erasmus Programı",
            history2016Desc: "Avrupa Birliği Erasmus+ programına dahil olduk. Bu sayede öğrencilerimiz ve akademik personelimiz uluslararası değişim programlarına katılmaya başladı.",
            history2018: "Yeni Fakülteler",
            history2018Desc: "Mühendislik ve Mimarlık Fakültesi ile Sağlık Bilimleri Fakültesi açıldı. Böylece eğitim programlarımız genişledi ve daha fazla öğrenciye hizmet vermeye başladık.",
            history2020: "Doktora Programı",
            history2020Desc: "Klinik Psikoloji alanında doktora programı açıldı. Bu program ile üniversitemiz lisansüstü eğitim alanında da hizmet vermeye başladı.",
            history2023: "10. Yıl",
            history2023Desc: "Üniversitemiz 10. yılını kutladı. Bu süre zarfında binlerce öğrenci mezun oldu ve uluslararası arenada tanınırlığımız arttı.",
            organization: "Organizasyon",
            orgTitle: "Organizasyon Yapımız",
            orgDesc: "Üniversitemizin yönetim ve organizasyon yapısı",
            orgRector: "Rektör",
            orgViceRectorAcademic: "Rektör Yardımcısı",
            orgViceRectorAcademicDesc: "Akademik İşler",
            orgViceRectorAdmin: "Rektör Yardımcısı",
            orgViceRectorAdminDesc: "İdari İşler",
            orgDean: "Dekanlık",
            orgStudentAffairs: "Öğrenci İşleri",
            orgStudentAffairsDesc: "Daire Başkanlığı",
            orgFinance: "Mali İşler",
            orgFinanceDesc: "Daire Başkanlığı",
            orgIT: "Bilgi İşlem",
            orgITDesc: "Daire Başkanlığı",
            orgInternational: "Uluslararası İlişkiler",
            orgInternationalDesc: "Daire Başkanlığı",
            documents: "Belgeler",
            docsTitle: "Önemli Belgeler",
            docsDesc: "Üniversitemizle ilgili önemli belge ve dokümanlar",
            docEstablishment: "Kuruluş Belgesi",
            docEstablishmentDesc: "Üniversitemizin resmi kuruluş belgesi",
            docAccreditation: "Akreditasyon Belgesi",
            docAccreditationDesc: "Uluslararası akreditasyon belgeleri",
            docRegulations: "Yönetmelikler",
            docRegulationsDesc: "Üniversite yönetmelik ve tüzükleri",
            docReports: "Yıllık Raporlar",
            docReportsDesc: "Yıllık faaliyet raporları",
            docPrograms: "Akademik Programlar",
            docProgramsDesc: "Tüm akademik program bilgileri",
            download: "İndir"
        }
    },
    en: {
        nav: {
            home: "Home",
            about: "About",
            faculties: "Faculties",
            research: "Research",
            news: "News",
            gallery: "Gallery",
            videos: "Videos",
            contact: "Contact",
            application: "Application"
        },
        hero: {
            title1: "Shaping",
            title2: "The Future",
            title3: "Education",
            subtitle: "Transform your dreams into reality with International Vision University. Modern education approach, experienced academic staff and global opportunities.",
            apply: "Apply Now",
            learnMore: "Learn More"
        },
        stats: {
            experience: "Years of Experience",
            faculties: "Faculties",
            programs: "Academic Programs",
            students: "+ Students"
        },
        about: {
            tag: "About",
            title: "Our Vision and Mission",
            description: "A university that aims for excellence in education and offers global opportunities to its students",
            mission: "Our Mission",
            missionText: "To prepare our students for the future and raise individuals who add value to society by providing quality education.",
            vision: "Our Vision",
            visionText: "To be a leading, internationally recognized, innovative and sustainable university in the region.",
            values: "Our Values",
            valuesText: "Excellence, innovation, diversity, ethical values and social responsibility are our core values.",
            rector: "Rector",
            history: "History",
            organization: "Organization",
            documents: "Important Documents"
        },
        faculties: {
            tag: "Faculties",
            title: "Our Academic Programs",
            description: "A wide range of academic programs and modern educational opportunities",
            details: "Details →"
        },
        research: {
            tag: "Research",
            title: "Scientific Studies",
            description: "Our research and development activities"
        },
        contact: {
            tag: "Contact",
            title: "Get in Touch",
            description: "You can reach us for your questions",
            address: "Address",
            phone: "Phone",
            email: "E-Mail",
            send: "Send"
        },
        quickAccess: {
            vibis: "VİBİS",
            vibisDesc: "Student Information System",
            visionMail: "Vision Mail",
            visionMailDesc: "University E-Mail",
            academicCalendar: "Academic Calendar",
            academicCalendarDesc: "Term and Exam Dates",
            erasmus: "Erasmus",
            erasmusDesc: "International Programs"
        },
        news: {
            tag: "News",
            title: "Latest News and Announcements",
            description: "Current news from our university",
            readMore: "Read More →",
            viewAll: "View All News"
        },
        studentServices: {
            tag: "Student Services",
            title: "Services We Offer to Our Students",
            description: "For our students to easily access all the services they need",
            studentAffairs: "Student Affairs",
            studentAffairsDesc: "Registration, transcript, graduation procedures and other student services",
            scholarships: "Scholarships",
            scholarshipsDesc: "Information and application for merit, need-based and special scholarship programs",
            dormitory: "Dormitory Information",
            dormitoryDesc: "Student dormitories, accommodation opportunities and application processes",
            idCard: "ID Card",
            idCardDesc: "Student ID card application and renewal procedures",
            library: "Library",
            libraryDesc: "Library services, online catalog and resource access",
            careerCenter: "Career Center",
            careerCenterDesc: "Career counseling, internship and job opportunities",
            contactLink: "Contact →",
            detailsLink: "Details →",
            applicationLink: "Application →"
        },
        academicCalendar: {
            tag: "Academic Calendar",
            title: "2024-2025 Academic Year",
            description: "Important academic dates and events",
            fallStart: "Fall Semester Start",
            fallStartDesc: "2024-2025 Academic year fall semester start date",
            fallExams: "Final Exams",
            fallExamsDesc: "Fall semester final exams start date",
            springStart: "Spring Semester Start",
            springStartDesc: "2024-2025 Academic year spring semester start date",
            springExams: "Final Exams",
            springExamsDesc: "Spring semester final exams start date"
        },
        erasmus: {
            tag: "Erasmus",
            title: "International Exchange Programs",
            description: "Education and internship opportunities across Europe and the world",
            studentExchange: "Student Exchange",
            studentExchangeDesc: "Opportunity to study for 1-2 semesters at European universities",
            internship: "Internship Programs",
            internshipDesc: "Opportunity to do internships and gain work experience in Europe",
            facultyExchange: "Faculty Exchange",
            facultyExchangeDesc: "Teaching mobility for our academic staff",
            apply: "Apply Now",
            moreInfo: "More Information"
        },
        researchItems: {
            journal: "Vision Journal",
            journalDesc: "We publish scientific publications with our academic journal",
            conferences: "International Conferences",
            conferencesDesc: "We regularly organize international scientific conferences",
            publications: "Publications",
            publicationsDesc: "Scientific publications of our academic staff"
        },
        carousel: {
            visionUni: "Vision University",
            visionUniDesc: "International Vision University - Apply Now!",
            applyNow: "Apply Now →",
            modernCampus: "Modern Campus",
            modernCampusDesc: "Modern classrooms and laboratories equipped with technology",
            library: "Library",
            libraryDesc: "Extensive book collection and access to digital resources",
            laboratories: "Laboratories",
            laboratoriesDesc: "Practical education with state-of-the-art laboratories",
            studentLife: "Student Life",
            studentLifeDesc: "Rich social activities and clubs",
            academicExcellence: "Academic Excellence",
            academicExcellenceDesc: "Quality education with experienced academic staff",
            collaborations: "International Collaborations",
            collaborationsDesc: "Partnerships with universities worldwide",
            futureEducation: "Education Shaping the Future",
            futureEducationDesc: "We prepare our students for the future",
            prev: "Previous",
            next: "Next"
        },
        facultiesItems: {
            law: "Faculty of Law",
            lawDesc: "We train lawyers who contribute to the justice system with modern legal education.",
            engineering: "Engineering and Architecture",
            engineeringDesc: "We train technical experts with Civil Engineering, Computer, Architecture, and Interior Architecture programs.",
            socialSciences: "Social Sciences",
            socialSciencesDesc: "We train professionals who serve society with Psychology and Guidance programs.",
            healthSciences: "Health Sciences",
            healthSciencesDesc: "We train qualified personnel for the health sector with the Nursing program.",
            phd: "PhD Program",
            phdDesc: "We offer academic career opportunities with a PhD program in Clinical Psychology.",
            researchInstitutes: "Research Institutes",
            researchInstitutesDesc: "We conduct scientific research with the Balkan Studies and Social Sciences Institutes."
        },
        newsItems: {
            news1Title: "Gostivar Mayoral Candidate Dr. Valbon Limani Visited Our University",
            news1Desc: "Gostivar mayoral candidate Dr. Valbon Limani visited our university and met with students.",
            news2Title: "9 New Academic Textbooks Introduced on Our 12th Anniversary",
            news2Desc: "9 new academic textbooks were introduced on the 12th anniversary of our university.",
            news3Title: "Student Scientific Symposium Successfully Completed",
            news3Desc: "The student scientific symposium themed Science and Innovation was held with great participation."
        },
        contactForm: {
            namePlaceholder: "Full Name",
            emailPlaceholder: "E-Mail",
            subjectPlaceholder: "Subject",
            messagePlaceholder: "Your Message"
        },
        footer: {
            description: "We offer the best educational opportunities to our students with an education approach that shapes the future.",
            quickLinks: "Quick Links",
            student: "Student",
            contact: "Contact",
            copyright: "All rights reserved."
        },
        aboutPage: {
            rector: "Rector",
            rectorTitle: "Our Rector",
            rectorDesc: "About our rector who leads our university",
            rectorName: "Prof. Dr. Ahmet Vecdi Can",
            rectorPosition: "Rector",
            rectorBio1: "Prof. Dr. Ahmet Vecdi Can is an academician with extensive experience in international education. Since the establishment of our university, he has made significant contributions to improving the quality of education and reaching international standards.",
            rectorBio2: "Throughout his academic career, he has participated in many international projects and authored numerous scientific publications. With his student-centered education approach and innovative perspective, he has positioned our university as a leading institution in the region.",
            rectorBio3: "Our rector works to support the academic and personal development of our students, strengthen international collaborations, and increase research activities.",
            history: "History",
            historyTitle: "History of Our University",
            historyDesc: "The process from our establishment to today",
            history2013: "Foundation",
            history2013Desc: "International Vision University was established to fill an important gap in education in North Macedonia. Our university began providing education with a modern education approach and international standards.",
            history2014: "First Graduates",
            history2014Desc: "Our university produced its first graduates. These graduates became the most important indicator of our education quality and started their successful careers.",
            history2016: "Erasmus Program",
            history2016Desc: "We joined the European Union Erasmus+ program. Thus, our students and academic staff began participating in international exchange programs.",
            history2018: "New Faculties",
            history2018Desc: "The Faculty of Engineering and Architecture and the Faculty of Health Sciences were opened. Thus, our education programs expanded and we began serving more students.",
            history2020: "PhD Program",
            history2020Desc: "A PhD program in Clinical Psychology was opened. With this program, our university also began providing graduate education.",
            history2023: "10th Year",
            history2023Desc: "Our university celebrated its 10th year. During this period, thousands of students graduated and our recognition in the international arena increased.",
            organization: "Organization",
            orgTitle: "Our Organizational Structure",
            orgDesc: "The management and organizational structure of our university",
            orgRector: "Rector",
            orgViceRectorAcademic: "Vice Rector",
            orgViceRectorAcademicDesc: "Academic Affairs",
            orgViceRectorAdmin: "Vice Rector",
            orgViceRectorAdminDesc: "Administrative Affairs",
            orgDean: "Dean's Office",
            orgStudentAffairs: "Student Affairs",
            orgStudentAffairsDesc: "Directorate",
            orgFinance: "Finance",
            orgFinanceDesc: "Directorate",
            orgIT: "Information Technology",
            orgITDesc: "Directorate",
            orgInternational: "International Relations",
            orgInternationalDesc: "Directorate",
            documents: "Documents",
            docsTitle: "Important Documents",
            docsDesc: "Important documents and materials related to our university",
            docEstablishment: "Establishment Certificate",
            docEstablishmentDesc: "Official establishment certificate of our university",
            docAccreditation: "Accreditation Certificate",
            docAccreditationDesc: "International accreditation certificates",
            docRegulations: "Regulations",
            docRegulationsDesc: "University regulations and statutes",
            docReports: "Annual Reports",
            docReportsDesc: "Annual activity reports",
            docPrograms: "Academic Programs",
            docProgramsDesc: "All academic program information",
            download: "Download"
        }
    },
    mk: {
        nav: {
            home: "Дома",
            about: "За нас",
            faculties: "Факултети",
            research: "Истражување",
            news: "Вести",
            gallery: "Галерија",
            videos: "Видеа",
            contact: "Контакт",
            application: "Апликација"
        },
        hero: {
            title1: "Образование",
            title2: "Кои Обликува",
            title3: "Иднина",
            subtitle: "Претворете ги вашите соништа во реалност со International Vision University. Модерен пристап кон образованието, искусен академски кадар и глобални можности.",
            apply: "Аплицирај сега",
            learnMore: "Дознај повеќе"
        },
        stats: {
            experience: "Години Искуство",
            faculties: "Факултети",
            programs: "Академски Програми",
            students: "+ Студенти"
        },
        about: {
            tag: "За нас",
            title: "Нашата Визија и Мисија",
            description: "Универзитет кој се стреми кон совршенство во образованието и нуди глобални можности на своите студенти",
            mission: "Нашата Мисија",
            missionText: "Да ги подготвиме нашите студенти за иднината и да воспитуваме поединци кои додаваат вредност на општеството со обезбедување квалитетно образование.",
            vision: "Нашата Визија",
            visionText: "Да бидеме водечки, меѓународно признат, иновативен и одржлив универзитет во регионот.",
            values: "Нашите Вредности",
            valuesText: "Совршенство, иновација, разновидност, етички вредности и општествена одговорност се нашите основни вредности.",
            rector: "Ректор",
            history: "Историја",
            organization: "Организација",
            documents: "Важни Документи"
        },
        faculties: {
            tag: "Факултети",
            title: "Нашите Академски Програми",
            description: "Широк спектар на академски програми и модерни образовни можности",
            details: "Детали →"
        },
        research: {
            tag: "Истражување",
            title: "Научни Студии",
            description: "Нашите активности за истражување и развој"
        },
        contact: {
            tag: "Контакт",
            title: "Контактирајте не",
            description: "Можете да не контактирате за вашите прашања",
            address: "Адреса",
            phone: "Телефон",
            email: "Е-Пошта",
            send: "Испрати"
        },
        quickAccess: {
            vibis: "VİBİS",
            vibisDesc: "Студентски Информационен Систем",
            visionMail: "Vision Mail",
            visionMailDesc: "Универзитетска Е-Пошта",
            academicCalendar: "Академски Календар",
            academicCalendarDesc: "Датуми на Семестри и Испити",
            erasmus: "Еразмус",
            erasmusDesc: "Меѓународни Програми"
        },
        news: {
            tag: "Вести",
            title: "Последни Вести и Објави",
            description: "Актуелни вести од нашиот универзитет",
            readMore: "Прочитај повеќе →",
            viewAll: "Види ги сите вести"
        },
        studentServices: {
            tag: "Студентски Услуги",
            title: "Услуги што ги нудиме на нашите студенти",
            description: "За нашите студенти лесно да пристапат до сите услуги што им се потребни",
            studentAffairs: "Студентски Работи",
            studentAffairsDesc: "Регистрација, транскрипт, дипломирање и други студентски услуги",
            scholarships: "Стипендии",
            scholarshipsDesc: "Информации и апликации за стипендии за заслуги, потреба и специјални програми",
            dormitory: "Информации за Дом",
            dormitoryDesc: "Студентски домови, сместувачки можности и процеси на апликација",
            idCard: "Лична Карта",
            idCardDesc: "Апликација и обновување на студентска лична карта",
            library: "Библиотека",
            libraryDesc: "Библиотечки услуги, онлајн каталог и пристап до ресурси",
            careerCenter: "Центар за Кариера",
            careerCenterDesc: "Кариерно советување, стажирање и можности за работа",
            contactLink: "Контакт →",
            detailsLink: "Детали →",
            applicationLink: "Апликација →"
        },
        academicCalendar: {
            tag: "Академски Календар",
            title: "2024-2025 Академска Година",
            description: "Важни академски датуми и настани",
            fallStart: "Почеток на Есенски Семестар",
            fallStartDesc: "Датум на почеток на есенскиот семестар за академската 2024-2025 година",
            fallExams: "Финален Испит",
            fallExamsDesc: "Датум на почеток на финалните испити за есенскиот семестар",
            springStart: "Почеток на Пролетен Семестар",
            springStartDesc: "Датум на почеток на пролетниот семестар за академската 2024-2025 година",
            springExams: "Финален Испит",
            springExamsDesc: "Датум на почеток на финалните испити за пролетниот семестар"
        },
        erasmus: {
            tag: "Еразмус",
            title: "Меѓународни Програми за Размена",
            description: "Образовни и стажирачки можности низ Европа и светот",
            studentExchange: "Студентска Размена",
            studentExchangeDesc: "Можност за студирање 1-2 семестри на европски универзитети",
            internship: "Програми за Стажирање",
            internshipDesc: "Можност за стажирање и стекнување работно искуство во Европа",
            facultyExchange: "Размена на Наставен Кадар",
            facultyExchangeDesc: "Наставна мобилност за нашиот академски кадар",
            apply: "Аплицирај",
            moreInfo: "Повеќе Информации"
        },
        researchItems: {
            journal: "Vision Journal",
            journalDesc: "Објавуваме научни публикации со нашиот академски журнал",
            conferences: "Меѓународни Конференции",
            conferencesDesc: "Редовно организираме меѓународни научни конференции",
            publications: "Публикации",
            publicationsDesc: "Научни публикации на нашиот академски кадар"
        },
        carousel: {
            visionUni: "Vision University",
            visionUniDesc: "International Vision University - Аплицирај сега!",
            applyNow: "Аплицирај →",
            modernCampus: "Модерен Кампус",
            modernCampusDesc: "Модерни училници и лаборатории опремени со технологија",
            library: "Библиотека",
            libraryDesc: "Широка колекција книги и пристап до дигитални ресурси",
            laboratories: "Лаборатории",
            laboratoriesDesc: "Практична настава со најсовремени лаборатории",
            studentLife: "Студентски Живот",
            studentLifeDesc: "Богати социјални активности и клубови",
            academicExcellence: "Академско Совршенство",
            academicExcellenceDesc: "Квалитетно образование со искусен академски кадар",
            collaborations: "Меѓународни Соработки",
            collaborationsDesc: "Партнерства со универзитети ширум светот",
            futureEducation: "Образование кое Обликува Иднина",
            futureEducationDesc: "Ги подготвуваме нашите студенти за иднината",
            prev: "Претходно",
            next: "Следно"
        },
        facultiesItems: {
            law: "Правен Факултет",
            lawDesc: "Обучуваме правници кои придонесуваат за правниот систем со модерно правно образование.",
            engineering: "Инженерство и Архитектура",
            engineeringDesc: "Обучуваме технички експерти со програми за Градежна, Компјутерска, Архитектура и Внатрешна Архитектура.",
            socialSciences: "Општествени Науки",
            socialSciencesDesc: "Обучуваме професионалци кои служат на општеството со програми за Психологија и Водич.",
            healthSciences: "Здравствени Науки",
            healthSciencesDesc: "Обучуваме квалификуван персонал за здравствен сектор со програмата за Медицинска Сестра.",
            phd: "Докторска Програма",
            phdDesc: "Нудиме можности за академска кариера со докторска програма во Клиничка Психологија.",
            researchInstitutes: "Истражувачки Институти",
            researchInstitutesDesc: "Спроведуваме научни истражувања со Институтите за Балкански Студии и Општествени Науки."
        },
        newsItems: {
            news1Title: "Кандидатот за Градоначалник на Гостивар Д-р Валбон Лимани ја Посети Нашата Универзитет",
            news1Desc: "Кандидатот за градоначалник на Гостивар Д-р Валбон Лимани ја посети нашата универзитет и се сретна со студентите.",
            news2Title: "9 Нови Академски Учебници Воведени на Нашата 12. Годишнина",
            news2Desc: "9 нови академски учебници беа воведени на 12. годишнина од основањето на нашиот универзитет.",
            news3Title: "Студентски Научен Симпозиум Успешно Завршен",
            news3Desc: "Студентскиот научен симпозиум со тема Наука и Иновација беше одржан со големо учество."
        },
        contactForm: {
            namePlaceholder: "Име и Презиме",
            emailPlaceholder: "Е-Пошта",
            subjectPlaceholder: "Предмет",
            messagePlaceholder: "Вашата Порака"
        },
        footer: {
            description: "Нудиме најдобри образовни можности на нашите студенти со пристап кон образованието кој обликува иднина.",
            quickLinks: "Брзи Врски",
            student: "Студент",
            contact: "Контакт",
            copyright: "Сите права се задржани."
        },
        aboutPage: {
            rector: "Ректор",
            rectorTitle: "Нашиот Ректор",
            rectorDesc: "За нашиот ректор кој го води нашиот универзитет",
            rectorName: "Проф. Д-р Ахмет Векди Кан",
            rectorPosition: "Ректор",
            rectorBio1: "Проф. Д-р Ахмет Векди Кан е академик со широко искуство во меѓународното образование. Од основањето на нашиот универзитет, тој даде значајни придонеси за подобрување на квалитетот на образованието и постигнување на меѓународни стандарди.",
            rectorBio2: "Во текот на неговата академска кариера, учествувал во многу меѓународни проекти и автор е на бројни научни публикации. Со својот студентски-фокусиран пристап кон образованието и иновативна перспектива, го позиционираше нашиот универзитет како водечка институција во регионот.",
            rectorBio3: "Нашиот ректор работи за поддршка на академскиот и личниот развој на нашите студенти, зајакнување на меѓународните соработки и зголемување на истражувачките активности.",
            history: "Историја",
            historyTitle: "Историја на Нашиот Универзитет",
            historyDesc: "Процесот од нашето основање до денес",
            history2013: "Основање",
            history2013Desc: "International Vision University беше основан за да се пополни важна празнина во образованието во Северна Македонија. Нашиот универзитет почна да нуди образование со модерен пристап кон образованието и меѓународни стандарди.",
            history2014: "Први Дипломирани",
            history2014Desc: "Нашиот универзитет произведе свои први дипломирани. Овие дипломирани станаа најважниот показател за квалитетот на нашето образование и почнаа со своите успешни кариери.",
            history2016: "Програма Еразмус",
            history2016Desc: "Се приклучивме на програмата Еразмус+ на Европската Унија. Така, нашите студенти и академски кадар почнаа да учествуваат во меѓународни програми за размена.",
            history2018: "Нови Факултети",
            history2018Desc: "Факултетот за Инженерство и Архитектура и Факултетот за Здравствени Науки беа отворени. Така, нашите образовни програми се проширија и почнавме да служиме на повеќе студенти.",
            history2020: "Докторска Програма",
            history2020Desc: "Докторска програма во Клиничка Психологија беше отворена. Со оваа програма, нашиот универзитет исто така почна да нуди постдипломско образование.",
            history2023: "10. Година",
            history2023Desc: "Нашиот универзитет ја прослави својата 10. година. Во овој период, илјадници студенти дипломираа и нашето признавање во меѓународната арена се зголеми.",
            organization: "Организација",
            orgTitle: "Нашата Организациона Структура",
            orgDesc: "Управувачката и организациона структура на нашиот универзитет",
            orgRector: "Ректор",
            orgViceRectorAcademic: "Помошник Ректор",
            orgViceRectorAcademicDesc: "Академски Работи",
            orgViceRectorAdmin: "Помошник Ректор",
            orgViceRectorAdminDesc: "Административни Работи",
            orgDean: "Деканат",
            orgStudentAffairs: "Студентски Работи",
            orgStudentAffairsDesc: "Дирекција",
            orgFinance: "Финансии",
            orgFinanceDesc: "Дирекција",
            orgIT: "Информатичка Технологија",
            orgITDesc: "Дирекција",
            orgInternational: "Меѓународни Односи",
            orgInternationalDesc: "Дирекција",
            documents: "Документи",
            docsTitle: "Важни Документи",
            docsDesc: "Важни документи и материјали поврзани со нашиот универзитет",
            docEstablishment: "Сертификат за Основање",
            docEstablishmentDesc: "Официјален сертификат за основање на нашиот универзитет",
            docAccreditation: "Сертификат за Акредитација",
            docAccreditationDesc: "Меѓународни сертификати за акредитација",
            docRegulations: "Правилници",
            docRegulationsDesc: "Универзитетски правилници и статути",
            docReports: "Годишни Извештаи",
            docReportsDesc: "Годишни извештаи за активности",
            docPrograms: "Академски Програми",
            docProgramsDesc: "Сите информации за академски програми",
            download: "Преземи"
        }
    },
    sq: {
        nav: {
            home: "Shtëpia",
            about: "Rreth nesh",
            faculties: "Fakultetet",
            research: "Hulumtim",
            news: "Lajme",
            gallery: "Galeria",
            videos: "Video",
            contact: "Kontakt",
            application: "Aplikim"
        },
        hero: {
            title1: "Arsimi",
            title2: "Që Formon",
            title3: "Të Ardhmen",
            subtitle: "Shndërroni ëndrrat tuaja në realitet me International Vision University. Qasje moderne ndaj arsimit, staf akademik me përvojë dhe mundësi globale.",
            apply: "Apliko tani",
            learnMore: "Mëso më shumë"
        },
        stats: {
            experience: "Vite Përvojë",
            faculties: "Fakultete",
            programs: "Programe Akademike",
            students: "+ Studentë"
        },
        about: {
            tag: "Rreth nesh",
            title: "Vizioni dhe Misioni ynë",
            description: "Një universitet që synon përsosmërinë në arsim dhe ofron mundësi globale për studentët e tij",
            mission: "Misioni ynë",
            missionText: "Të përgatisim studentët tanë për të ardhmen dhe të rrisim individë që shtojnë vlerë në shoqëri duke ofruar arsim cilësor.",
            vision: "Vizioni ynë",
            visionText: "Të jemi një universitet drejtues, i njohur ndërkombëtarisht, inovativ dhe i qëndrueshëm në rajon.",
            values: "Vlerat tona",
            valuesText: "Përsosmëria, risia, diversiteti, vlerat etike dhe përgjegjësia shoqërore janë vlerat tona themelore.",
            rector: "Rektor",
            history: "Historia",
            organization: "Organizata",
            documents: "Dokumente të Rëndësishme"
        },
        faculties: {
            tag: "Fakultetet",
            title: "Programet tona Akademike",
            description: "Një gamë e gjerë programesh akademike dhe mundësi moderne arsimore",
            details: "Detajet →"
        },
        research: {
            tag: "Hulumtim",
            title: "Studime Shkencore",
            description: "Aktivitetet tona të kërkimit dhe zhvillimit"
        },
        contact: {
            tag: "Kontakt",
            title: "Na kontaktoni",
            description: "Mund të na kontaktoni për pyetjet tuaja",
            address: "Adresa",
            phone: "Telefoni",
            email: "E-Mail",
            send: "Dërgo"
        },
        quickAccess: {
            vibis: "VİBİS",
            vibisDesc: "Sistemi i Informacionit të Studentit",
            visionMail: "Vision Mail",
            visionMailDesc: "E-Mail Universitar",
            academicCalendar: "Kalendari Akademik",
            academicCalendarDesc: "Datat e Semestrit dhe Provimeve",
            erasmus: "Erasmus",
            erasmusDesc: "Programe Ndërkombëtare"
        },
        news: {
            tag: "Lajme",
            title: "Lajmet dhe Njoftimet e Fundit",
            description: "Lajme aktuale nga universiteti ynë",
            readMore: "Lexo më shumë →",
            viewAll: "Shiko të gjitha lajmet"
        },
        studentServices: {
            tag: "Shërbimet për Studentët",
            title: "Shërbimet që u ofrojmë studentëve tanë",
            description: "Që studentët tanë të kenë akses të lehtë në të gjitha shërbimet që u duhen",
            studentAffairs: "Punët e Studentit",
            studentAffairsDesc: "Regjistrimi, transkripti, procedurat e diplomimit dhe shërbime të tjera për studentët",
            scholarships: "Bursat",
            scholarshipsDesc: "Informacione dhe aplikime për programe bursash për meritë, nevojë dhe të veçanta",
            dormitory: "Informacione për Konviktin",
            dormitoryDesc: "Konvikte studentore, mundësi akomodimi dhe procese aplikimi",
            idCard: "Karta e Identitetit",
            idCardDesc: "Aplikimi dhe rinovimi i kartës së identitetit të studentit",
            library: "Biblioteka",
            libraryDesc: "Shërbime bibliotekare, katalog online dhe akses në burime",
            careerCenter: "Qendra e Karrierës",
            careerCenterDesc: "Këshillim karriere, praktikë dhe mundësi pune",
            contactLink: "Kontakt →",
            detailsLink: "Detajet →",
            applicationLink: "Aplikim →"
        },
        academicCalendar: {
            tag: "Kalendari Akademik",
            title: "Viti Akademik 2024-2025",
            description: "Datat dhe ngjarjet e rëndësishme akademike",
            fallStart: "Fillimi i Semestrit të Vjeshtës",
            fallStartDesc: "Data e fillimit të semestrit të vjeshtës për vitin akademik 2024-2025",
            fallExams: "Provimet Finale",
            fallExamsDesc: "Data e fillimit të provimeve finale të semestrit të vjeshtës",
            springStart: "Fillimi i Semestrit të Pranverës",
            springStartDesc: "Data e fillimit të semestrit të pranverës për vitin akademik 2024-2025",
            springExams: "Provimet Finale",
            springExamsDesc: "Data e fillimit të provimeve finale të semestrit të pranverës"
        },
        erasmus: {
            tag: "Erasmus",
            title: "Programet Ndërkombëtare të Shkëmbimit",
            description: "Mundësi arsimore dhe praktike në të gjithë Evropën dhe botën",
            studentExchange: "Shkëmbimi i Studentëve",
            studentExchangeDesc: "Mundësi për të studiuar 1-2 semestra në universitete evropiane",
            internship: "Programet e Praktikës",
            internshipDesc: "Mundësi për të bërë praktikë dhe për të fituar përvojë pune në Evropë",
            facultyExchange: "Shkëmbimi i Stafit Mësimor",
            facultyExchangeDesc: "Mobiliteti mësimor për stafin tonë akademik",
            apply: "Apliko Tani",
            moreInfo: "Më Shumë Informacione"
        },
        researchItems: {
            journal: "Vision Journal",
            journalDesc: "Publikojmë botime shkencore me revistën tonë akademike",
            conferences: "Konferencat Ndërkombëtare",
            conferencesDesc: "Organizojmë rregullisht konferenca shkencore ndërkombëtare",
            publications: "Botimet",
            publicationsDesc: "Botimet shkencore të stafit tonë akademik"
        },
        carousel: {
            visionUni: "Vision University",
            visionUniDesc: "International Vision University - Apliko tani!",
            applyNow: "Apliko →",
            modernCampus: "Kampus Modern",
            modernCampusDesc: "Klasa dhe laboratore moderne të pajisura me teknologji",
            library: "Biblioteka",
            libraryDesc: "Koleksion i gjerë librash dhe akses në burime dixhitale",
            laboratories: "Laboratoret",
            laboratoriesDesc: "Arsim praktik me laboratore të teknologjisë më të fundit",
            studentLife: "Jeta e Studentit",
            studentLifeDesc: "Aktivitetet dhe klubet e pasura sociale",
            academicExcellence: "Ekselenca Akademike",
            academicExcellenceDesc: "Arsim cilësor me staf akademik me përvojë",
            collaborations: "Bashkëpunimet Ndërkombëtare",
            collaborationsDesc: "Partneritetet me universitete në mbarë botën",
            futureEducation: "Arsimi që Formon Të Ardhmen",
            futureEducationDesc: "Përgatisim studentët tanë për të ardhmen",
            prev: "Para",
            next: "Pas"
        },
        facultiesItems: {
            law: "Fakulteti i Drejtësisë",
            lawDesc: "Trajnojmë avokatë që kontribuojnë në sistemin e drejtësisë me arsim modern juridik.",
            engineering: "Inxhinieri dhe Arkitekturë",
            engineeringDesc: "Trajnojmë ekspertë teknikë me programe për Inxhinieri Civile, Kompjuterike, Arkitekturë dhe Arkitekturë të Brendshme.",
            socialSciences: "Shkencat Sociale",
            socialSciencesDesc: "Trajnojmë profesionistë që shërbejnë shoqërisë me programe për Psikologji dhe Udhëzim.",
            healthSciences: "Shkencat e Shëndetësisë",
            healthSciencesDesc: "Trajnojmë personel të kualifikuar për sektorin e shëndetësisë me programin për Infermierësi.",
            phd: "Programi i Doktoratës",
            phdDesc: "Ofrojmë mundësi karriere akademike me program doktorature në Psikologji Klinike.",
            researchInstitutes: "Institutet e Kërkimit",
            researchInstitutesDesc: "Kryejmë kërkime shkencore me Institutet e Studimeve Ballkanike dhe Shkencave Sociale."
        },
        newsItems: {
            news1Title: "Kandidati për Kryetar Bashkie të Gostivarit Dr. Valbon Limani Vizitoi Universitetin Tonë",
            news1Desc: "Kandidati për kryetar bashkie të Gostivarit Dr. Valbon Limani vizitoi universitetin tonë dhe u takua me studentët.",
            news2Title: "9 Tekste Akademike të Reja Prezantuar në 12-vjetorin Tonë",
            news2Desc: "9 tekste akademike të reja u prezantuan në 12-vjetorin e themelimit të universitetit tonë.",
            news3Title: "Simpoziumi Shkencor i Studentëve U Përfundua me Sukses",
            news3Desc: "Simpoziumi shkencor i studentëve me temë Shkenca dhe Inovacion u zhvillua me pjesëmarrje të madhe."
        },
        contactForm: {
            namePlaceholder: "Emër dhe Mbiemër",
            emailPlaceholder: "E-Mail",
            subjectPlaceholder: "Subjekti",
            messagePlaceholder: "Mesazhi Juaj"
        },
        footer: {
            description: "Ofrojmë mundësitë më të mira arsimore për studentët tanë me një qasje arsimore që formon të ardhmen.",
            quickLinks: "Lidhjet e Shpejta",
            student: "Student",
            contact: "Kontakt",
            copyright: "Të gjitha të drejtat e rezervuara."
        },
        aboutPage: {
            rector: "Rektor",
            rectorTitle: "Rektori Ynë",
            rectorDesc: "Rreth rektorit tonë që udhëheq universitetin tonë",
            rectorName: "Prof. Dr. Ahmet Vecdi Can",
            rectorPosition: "Rektor",
            rectorBio1: "Prof. Dr. Ahmet Vecdi Can është një akademik me përvojë të gjerë në arsimin ndërkombëtar. Që nga themelimi i universitetit tonë, ai ka dhënë kontribute të rëndësishme për përmirësimin e cilësisë së arsimit dhe arritjen e standardeve ndërkombëtare.",
            rectorBio2: "Gjatë karrierës së tij akademike, ai ka marrë pjesë në shumë projekte ndërkombëtare dhe është autor i shumë botimeve shkencore. Me qasjen e tij të fokusuar te studenti ndaj arsimit dhe perspektivën inovative, ai e pozicionoi universitetin tonë si një institucion drejtues në rajon.",
            rectorBio3: "Rektori ynë punon për të mbështetur zhvillimin akademik dhe personal të studentëve tanë, për të forcuar bashkëpunimet ndërkombëtare dhe për të rritur aktivitetet e kërkimit.",
            history: "Historia",
            historyTitle: "Historia e Universitetit Tonë",
            historyDesc: "Procesi nga themelimi ynë deri sot",
            history2013: "Themelimi",
            history2013Desc: "International Vision University u themelua për të mbushur një boshllëk të rëndësishëm në arsim në Maqedoninë e Veriut. Universiteti ynë filloi të ofrojë arsim me një qasje moderne ndaj arsimit dhe standarde ndërkombëtare.",
            history2014: "Diplomuarët e Parë",
            history2014Desc: "Universiteti ynë prodhoi diplomuarët e parë. Këta diplomuarë u bënë treguesi më i rëndësishëm i cilësisë së arsimit tonë dhe filluan karrierat e tyre të suksesshme.",
            history2016: "Programi Erasmus",
            history2016Desc: "U bëmë pjesë e programit Erasmus+ të Bashkimit Evropian. Kështu, studentët dhe stafi akademik tanë filluan të marrin pjesë në programe ndërkombëtare shkëmbimi.",
            history2018: "Fakultetet e Reja",
            history2018Desc: "Fakulteti i Inxhinierisë dhe Arkitekturës dhe Fakulteti i Shkencave të Shëndetësisë u hapën. Kështu, programet tona arsimore u zgjeruan dhe filluam t'u shërbejmë më shumë studentëve.",
            history2020: "Programi i Doktoratës",
            history2020Desc: "U hap një program doktorature në Psikologji Klinike. Me këtë program, universiteti ynë gjithashtu filloi të ofrojë arsim pasuniversitar.",
            history2023: "Viti i 10-të",
            history2023Desc: "Universiteti ynë festoi vitin e tij të 10-të. Gjatë kësaj periudhe, mijëra studentë u diplomuan dhe njohja jonë në arenën ndërkombëtare u rrit.",
            organization: "Organizata",
            orgTitle: "Struktura Jonë Organizative",
            orgDesc: "Struktura e menaxhimit dhe organizimit të universitetit tonë",
            orgRector: "Rektor",
            orgViceRectorAcademic: "Zëvendës Rektor",
            orgViceRectorAcademicDesc: "Punët Akademike",
            orgViceRectorAdmin: "Zëvendës Rektor",
            orgViceRectorAdminDesc: "Punët Administrative",
            orgDean: "Dekanati",
            orgStudentAffairs: "Punët e Studentit",
            orgStudentAffairsDesc: "Drejtoria",
            orgFinance: "Financat",
            orgFinanceDesc: "Drejtoria",
            orgIT: "Teknologjia e Informacionit",
            orgITDesc: "Drejtoria",
            orgInternational: "Marrëdhëniet Ndërkombëtare",
            orgInternationalDesc: "Drejtoria",
            documents: "Dokumentet",
            docsTitle: "Dokumente të Rëndësishme",
            docsDesc: "Dokumente dhe materiale të rëndësishme që lidhen me universitetin tonë",
            docEstablishment: "Certifikata e Themelimit",
            docEstablishmentDesc: "Certifikata zyrtare e themelimit të universitetit tonë",
            docAccreditation: "Certifikata e Akreditimit",
            docAccreditationDesc: "Certifikatat ndërkombëtare të akreditimit",
            docRegulations: "Rregulloret",
            docRegulationsDesc: "Rregulloret dhe statutet e universitetit",
            docReports: "Raportet Vjetore",
            docReportsDesc: "Raportet vjetore të aktiviteteve",
            docPrograms: "Programet Akademike",
            docProgramsDesc: "Të gjitha informacionet e programeve akademike",
            download: "Shkarko"
        }
    }
};

// Get current language from localStorage or default to 'tr'
let currentLang = localStorage.getItem('language') || 'tr';
// Make it globally accessible
window.currentLang = currentLang;

// Function to set language
function setLanguage(lang) {
    if (!translations[lang]) return;
    currentLang = lang;
    window.currentLang = lang;
    localStorage.setItem('language', lang);
    document.documentElement.setAttribute('lang', lang);
    updatePageContent();
}
// Make it globally accessible
window.setLanguage = setLanguage;

// Function to get translation
function t(key) {
    const keys = key.split('.');
    let value = translations[currentLang];
    for (const k of keys) {
        value = value?.[k];
    }
    return value || key;
}

// Function to update page content
function updatePageContent() {
    // Update all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        const translation = t(key);
        if (translation) {
            // Skip placeholder updates here - handled by data-i18n-placeholder
            if (element.tagName === 'A' || element.tagName === 'BUTTON') {
                element.textContent = translation;
            } else if (element.tagName !== 'INPUT' && element.tagName !== 'TEXTAREA') {
                element.textContent = translation;
            }
        }
    });
    
    // Update placeholder attributes
    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
        const key = element.getAttribute('data-i18n-placeholder');
        const translation = t(key);
        if (translation) {
            element.placeholder = translation;
        }
    });
    
    // Update aria-label attributes
    document.querySelectorAll('[data-i18n-aria-label]').forEach(element => {
        const key = element.getAttribute('data-i18n-aria-label');
        const translation = t(key);
        if (translation) {
            element.setAttribute('aria-label', translation);
        }
    });
    
    // Update specific elements by ID (fallback for elements without data-i18n)
    const navLinks = {
        'nav-home': t('nav.home'),
        'nav-about': t('nav.about'),
        'nav-faculties': t('nav.faculties'),
        'nav-research': t('nav.research'),
        'nav-news': t('nav.news'),
        'nav-gallery': t('nav.gallery'),
        'nav-videos': t('nav.videos'),
        'nav-contact': t('nav.contact'),
        'nav-application': t('nav.application')
    };
    
    Object.keys(navLinks).forEach(id => {
        const element = document.getElementById(id);
        if (element && !element.hasAttribute('data-i18n')) {
            element.textContent = navLinks[id];
        }
    });
}

// Initialize language on page load
document.addEventListener('DOMContentLoaded', () => {
    updatePageContent();
});

