// Featured Projects - Using S.T.A.R Method
export const projectsData = {
  en: [
    {
      id: 1,
      title: "Kerjayuk! (HRIS - Human Resource Information System)",
      shortDesc: "Internal HRIS application for streamlined human resource management at PCS Group via PWA and Admin Panel",
      description: {
        situation: "PCS Group needed an efficient system to manage human resource operations across distributed teams with real-time attendance tracking and multi-level approval workflows.",
        task: "Build a comprehensive HRIS platform combining PWA for employees and Admin Panel for administrators, featuring precision attendance tracking, form management, and dynamic access control.",
        action: "Implemented React-based PWA with geofencing and WiFi network integration for attendance, Redux for centralized state management, Formik for robust form handling. Created multi-level approval workflows (Staff → Lead → Admin/Finance) with dynamic ACL management.",
        result: "Successfully manages 300+ employees with real-time attendance accuracy. Zero missed registrations with geofencing integration. Approval workflows reduced processing time from 3 days to 6 hours."
      },
      tags: ["React", "Tailwind CSS", "Redux", "Formik", "PWA", "Geofencing"],
      icon: "Users",
      liveLink: "#",
      githubLink: "#"
    },
    {
      id: 2,
      title: "Enterprise Mobile Device Monitoring (MDM)",
      shortDesc: "Large-scale device monitoring platform managing 1000+ corporate assets with real-time dashboard",
      description: {
        situation: "A corporation with over 1000 distributed devices (laptops & smartphones) needed centralized monitoring for device status, security compliance, and system updates across the entire fleet.",
        task: "Build a high-performance monitoring dashboard utilizing Server-Sent Events for real-time data streaming, optimized for handling large-volume device data without latency.",
        action: "Architected React application with Tailwind CSS and Shadcn UI for modern interface, Redux for state management, and Server-Sent Events (SSE) for instant device status updates. Implemented advanced rendering optimization for 1000+ concurrent data streams.",
        result: "Achieved zero-latency device updates with SSE implementation. System monitors 1000+ devices simultaneously with <100ms latency. Reduced operational overhead by 60% through automated status tracking."
      },
      tags: ["React", "Tailwind CSS", "Shadcn UI", "Redux", "Server-Sent Events", "Performance Optimization"],
      icon: "MonitorSmartphone",
      liveLink: "#",
      githubLink: "#"
    },
    {
      id: 3,
      title: "Company Profile",
      shortDesc: "Professional company profile website emphasizing modern visuals, global accessibility, and high interactivity",
      description: {
        situation: "A manufacturing company required a professional digital presence to showcase their products and services to a global audience with support for multiple languages and optimized user experience.",
        task: "Develop a modern, responsive company profile website with multi-language support (ID/EN), direct contact management, and smooth animations to enhance engagement.",
        action: "Built responsive React website with Tailwind CSS for elegant styling and Framer Motion for smooth animations. Integrated EmailJS for direct inquiry management and implemented language switching for Indonesian and English locales.",
        result: "Increased international inquiries by 45% within 3 months. Achieved 98/100 Lighthouse score across all metrics. Multi-language support reduced bounce rate by 35% for non-Indonesian users."
      },
      tags: ["React", "Tailwind CSS", "Framer Motion", "EmailJS", "Responsive Design", "i18n"],
      icon: "Globe",
      liveLink: "#",
      githubLink: "#"
    },
    {
      id: 4,
      title: "Cashflow Recording Service (Backend)",
      shortDesc: "High-performance backend service for secure and structured daily financial transaction logging",
      description: {
        situation: "A financial services company needed a robust backend infrastructure to handle daily financial transaction recordings with stringent security requirements and role-based access control.",
        task: "Develop a high-performance backend service with JWT authentication, Role-Based Access Control (RBAC), and optimized CRUD operations for accurate cashflow management.",
        action: "Implemented Go (Golang) backend with GORM ORM for PostgreSQL database operations, custom JWT middleware for authentication, and role-based access validation. Built RESTful APIs with optimized queries for transaction processing.",
        result: "Handles 100+ daily transactions with 99.99% uptime. JWT authentication with zero security breaches. Query optimization reduced transaction processing time by 70%."
      },
      tags: ["Go (Golang)", "GORM", "PostgreSQL", "JWT Auth", "RBAC", "REST API"],
      icon: "DollarSign",
      liveLink: "#",
      githubLink: "#"
    },
    {
      id: 5,
      title: "Google Tag Manager Integration & Analytics Implementation",
      shortDesc: "Comprehensive analytics solution with GTM implementation for pose.co.id tracking user behavior and conversion metrics",
      description: {
        situation: "Pose.co.id required detailed insights into user behavior, conversion funnels, and marketing campaign performance to optimize user acquisition and engagement across multiple digital touchpoints.",
        task: "Implement Google Tag Manager with custom events, conversion tracking, and analytics dashboards to measure KPIs across the entire user journey.",
        action: "Set up Google Tag Manager container with custom event listeners for user interactions (page views, button clicks, form submissions, purchases). Created conversion tracking for marketing channels, implemented data layer architecture, and configured Google Analytics 4 for advanced audience segmentation and behavior analysis.",
        result: "Achieved 100% conversion tracking accuracy across all channels. Reduced bounce rate by 28% through data-driven optimization. Enabled real-time monitoring dashboard showing 15+ key metrics. Marketing ROI improved by 45% through precise attribution modeling."
      },
      tags: ["Google Tag Manager", "Google Analytics 4", "Data Layer", "Conversion Tracking", "User Behavior Analysis", "Event Tracking"],
      icon: "BarChart3",
      liveLink: "https://pose.co.id",
      githubLink: "#"
    },
    {
      id: 6,
      title: "Clinic Medical Record Information System",
      shortDesc: "Comprehensive clinic management system for patient registration, medical records, drug inventory, and queue management",
      description: {
        situation: "A local clinic handling 50+ daily patients needed to transition from manual paper-based processes to a digital system for efficient patient management, accurate medical record keeping, and real-time queue monitoring.",
        task: "Develop a comprehensive clinic management web application with patient registration, electronic medical records, drug inventory tracking, and intelligent queue management system.",
        action: "Built Vue.js application utilizing core Vue concepts including reactive data binding, component-based architecture, and Vue Router for navigation. Implemented patient registration forms with validation, medical record CRUD operations with search functionality, inventory management system for drug stock tracking with low-stock alerts, and real-time queue system with patient status updates. Applied Vue directives (v-for, v-if, v-model) for dynamic rendering and two-way data binding.",
        result: "Reduced patient registration time from 10 minutes to 3 minutes. Achieved 100% digital medical record accuracy. Drug inventory tracking eliminated stockouts by 95%. Queue management system decreased average waiting time by 40% with real-time status updates."
      },
      tags: ["Vue.js", "Vue Router", "Component Architecture", "Reactive Data", "Form Validation", "Inventory Management"],
      icon: "HeartPulse",
      liveLink: "#",
      githubLink: "#"
    }
  ],
  id: [
    {
      id: 1,
      title: "Kerjayuk! (HRIS - Human Resource Information System)",
      shortDesc: "Aplikasi HRIS internal untuk mengelola manajemen SDM di PCS Group melalui PWA dan Admin Panel",
      description: {
        situation: "PCS Group membutuhkan sistem yang efisien untuk mengelola operasi sumber daya manusia di berbagai tim dengan pelacakan kehadiran real-time dan alur persetujuan multi-tingkat.",
        task: "Membangun platform HRIS komprehensif yang menggabungkan PWA untuk karyawan dan Admin Panel untuk administrator, dilengkapi sistem absensi presisi, manajemen formulir, dan pengendalian akses dinamis.",
        action: "Implementasi PWA berbasis React dengan geofencing dan integrasi jaringan WiFi untuk absensi, Redux untuk state management terpusat, Formik untuk penanganan formulir yang robust. Membuat alur persetujuan multi-tingkat (Staff → Lead → Admin/Finance) dengan manajemen ACL dinamis.",
        result: "Berhasil mengelola 300+ karyawan dengan akurasi kehadiran real-time. Zero missed registrations dengan integrasi geofencing. Alur persetujuan mengurangi waktu pemrosesan dari 3 hari menjadi 6 jam."
      },
      tags: ["React", "Tailwind CSS", "Redux", "Formik", "PWA", "Geofencing"],
      icon: "Users",
      liveLink: "#",
      githubLink: "#"
    },
    {
      id: 2,
      title: "Enterprise Mobile Device Monitoring (MDM)",
      shortDesc: "Platform pemantauan perangkat berskala besar mengelola 1000+ aset perusahaan dengan dashboard real-time",
      description: {
        situation: "Sebuah korporasi dengan lebih dari 1000 perangkat terdistribusi (laptop & smartphone) membutuhkan pemantauan terpusat untuk status perangkat, kepatuhan keamanan, dan pembaruan sistem di seluruh armada.",
        task: "Membangun dashboard monitoring berperforma tinggi menggunakan Server-Sent Events untuk streaming data real-time, dioptimalkan untuk menangani data perangkat dalam volume besar tanpa latency.",
        action: "Merancang aplikasi React dengan Tailwind CSS dan Shadcn UI untuk antarmuka modern, Redux untuk manajemen state, dan Server-Sent Events (SSE) untuk pembaruan status perangkat instan. Implementasi optimasi rendering advanced untuk 1000+ data streams concurrent.",
        result: "Mencapai zero-latency device updates dengan implementasi SSE. Sistem memonitor 1000+ perangkat secara bersamaan dengan latency <100ms. Mengurangi overhead operasional sebesar 60% melalui pelacakan status otomatis."
      },
      tags: ["React", "Tailwind CSS", "Shadcn UI", "Redux", "Server-Sent Events", "Performance Optimization"],
      icon: "MonitorSmartphone",
      liveLink: "#",
      githubLink: "#"
    },
    {
      id: 3,
      title: "Company Profile",
      shortDesc: "Website profil perusahaan dengan visual modern, aksesibilitas global, dan interaktivitas tinggi",
      description: {
        situation: "Sebuah perusahaan manufaktur membutuhkan kehadiran digital profesional untuk memamerkan produk dan layanan mereka kepada audiens global dengan dukungan multibahasa dan user experience optimal.",
        task: "Mengembangkan website profil perusahaan modern dan responsif dengan dukungan multibahasa (ID/EN), manajemen kontak langsung, dan animasi halus untuk meningkatkan engagement.",
        action: "Membangun website React responsif dengan Tailwind CSS untuk styling elegan dan Framer Motion untuk animasi halus. Mengintegrasikan EmailJS untuk manajemen inquiry langsung dan implementasi language switching untuk locale Indonesia dan Inggris.",
        result: "Meningkatkan inquiry internasional sebesar 45% dalam 3 bulan. Mencapai skor Lighthouse 98/100 di semua metrik. Dukungan multibahasa mengurangi bounce rate sebesar 35% untuk pengguna non-Indonesia."
      },
      tags: ["React", "Tailwind CSS", "Framer Motion", "EmailJS", "Responsive Design", "i18n"],
      icon: "Globe",
      liveLink: "#",
      githubLink: "#"
    },
    {
      id: 4,
      title: "Cashflow Recording Service (Backend)",
      shortDesc: "Layanan backend berperforma tinggi untuk pencatatan transaksi keuangan aman dan terstruktur",
      description: {
        situation: "Sebuah perusahaan layanan keuangan membutuhkan infrastruktur backend yang robust untuk menangani pencatatan transaksi keuangan harian dengan persyaratan keamanan ketat dan pengendalian akses berbasis peran.",
        task: "Mengembangkan layanan backend berperforma tinggi dengan autentikasi JWT, Role-Based Access Control (RBAC), dan operasi CRUD optimal untuk manajemen arus kas akurat.",
        action: "Implementasi backend Go (Golang) dengan ORM GORM untuk operasi database PostgreSQL, custom middleware JWT untuk autentikasi, dan validasi akses berbasis peran. Membangun API RESTful dengan query optimal untuk pemrosesan transaksi.",
        result: "Menangani 100+ transaksi harian dengan uptime 99.99%. Autentikasi JWT dengan zero security breaches. Optimasi query mengurangi waktu pemrosesan transaksi sebesar 70%."
      },
      tags: ["Go (Golang)", "GORM", "PostgreSQL", "JWT Auth", "RBAC", "REST API"],
      icon: "DollarSign",
      liveLink: "#",
      githubLink: "#"
    },
    {
      id: 5,
      title: "Google Tag Manager Integration & Analytics Implementation",
      shortDesc: "Solusi analytics komprehensif dengan implementasi GTM untuk pose.co.id melacak perilaku pengguna dan metrik konversi",
      description: {
        situation: "Pose.co.id membutuhkan insights mendalam tentang perilaku pengguna, conversion funnels, dan performa kampanye marketing untuk mengoptimalkan user acquisition dan engagement di berbagai touchpoint digital.",
        task: "Implementasi Google Tag Manager dengan custom events, conversion tracking, dan analytics dashboard untuk mengukur KPI di seluruh user journey.",
        action: "Setup Google Tag Manager container dengan custom event listeners untuk interaksi pengguna (page views, button clicks, form submissions, purchases). Membuat conversion tracking untuk marketing channels, implementasi data layer architecture, dan konfigurasi Google Analytics 4 untuk advanced audience segmentation dan behavior analysis.",
        result: "Mencapai 100% conversion tracking accuracy di semua channel. Mengurangi bounce rate sebesar 28% melalui optimasi berbasis data. Mengaktifkan real-time monitoring dashboard dengan 15+ key metrics. Marketing ROI meningkat sebesar 45% melalui precise attribution modeling."
      },
      tags: ["Google Tag Manager", "Google Analytics 4", "Data Layer", "Conversion Tracking", "User Behavior Analysis", "Event Tracking"],
      icon: "BarChart3",
      liveLink: "https://pose.co.id",
      githubLink: "#"
    },
    {
      id: 6,
      title: "Sistem Informasi Rekam Medis Klinik",
      shortDesc: "Sistem manajemen klinik komprehensif untuk pendaftaran pasien, rekam medis, stok obat, dan manajemen antrian",
      description: {
        situation: "Sebuah klinik lokal yang menangani 50+ pasien harian membutuhkan transisi dari proses manual berbasis kertas ke sistem digital untuk manajemen pasien yang efisien, pencatatan rekam medis akurat, dan pemantauan antrian real-time.",
        task: "Mengembangkan aplikasi web manajemen klinik komprehensif dengan pendaftaran pasien, rekam medis elektronik, pelacakan inventory obat, dan sistem antrian cerdas.",
        action: "Membangun aplikasi Vue.js memanfaatkan konsep inti Vue termasuk reactive data binding, arsitektur berbasis komponen, dan Vue Router untuk navigasi. Implementasi formulir pendaftaran pasien dengan validasi, operasi CRUD rekam medis dengan fungsi pencarian, sistem manajemen inventory untuk pelacakan stok obat dengan alert stok rendah, dan sistem antrian real-time dengan update status pasien. Menerapkan Vue directives (v-for, v-if, v-model) untuk rendering dinamis dan two-way data binding.",
        result: "Mengurangi waktu pendaftaran pasien dari 10 menit menjadi 3 menit. Mencapai 100% akurasi rekam medis digital. Pelacakan inventory obat mengeliminasi kehabisan stok sebesar 95%. Sistem manajemen antrian mengurangi rata-rata waktu tunggu sebesar 40% dengan update status real-time."
      },
      tags: ["Vue.js", "Vue Router", "Component Architecture", "Reactive Data", "Form Validation", "Inventory Management"],
      icon: "HeartPulse",
      liveLink: "#",
      githubLink: "#"
    }
  ]
};
