// Featured Projects - Real Production Experience
export const projectsData = {
  en: [
    {
      id: 1,
      title: "Kerjayuk! (HRIS Platform)",
      shortDesc: "Comprehensive HRIS platform with PWA-based employee app and admin dashboard for PCS Payment",
      description: {
        situation: "PCS Payment required a unified platform to manage HR operations including attendance, leave management, and organizational structure across 300+ employees.",
        task: "Build HRIS platform with admin dashboard and PWA employee application featuring dynamic form management, multi-level approval workflows, and role-based access control.",
        action: "Developed React-based platform with attendance system using location and WiFi validation, multi-level approval workflows (Staff → Lead → Admin/Finance), dynamic form builder supporting leave requests, permission, sickness, and overtime submissions. Implemented user management including department structure, organization hierarchy, and ACL logic for role-based permissions.",
        result: "Successfully deployed managing 300+ employees. Attendance validation ensures accurate check-in/out tracking. Multi-level approval system streamlined HR processes. Role-based access control provides secure data segregation across departments."
      },
      tags: ["React.js", "Redux", "PWA", "Tailwind CSS", "Role-Based Access Control", "Form Management", "Geolocation Validation"],
      icon: "Users",
      liveLink: "#",
      githubLink: "#"
    },
    {
      id: 2,
      title: "Real-time Mobile Device Monitoring Dashboard",
      shortDesc: "Enterprise-grade dashboard for live tracking and monitoring of 1000+ mobile devices using Server-Sent Events",
      description: {
        situation: "PCS Payment operations team needed real-time visibility into device status, security compliance, and performance metrics across 1000+ distributed corporate devices (smartphones & tablets).",
        task: "Build high-performance monitoring dashboard with real-time data streaming capability to track device status, location, battery levels, and security compliance without page refresh or polling.",
        action: "Architected React dashboard with Redux for centralized state management and Server-Sent Events (SSE) for real-time data streaming. Implemented efficient rendering optimization to handle 1000+ concurrent device updates. Built monitoring interfaces displaying device health, compliance status, and instant alerting system.",
        result: "Achieved real-time device tracking with <100ms update latency using SSE. Monitors 1000+ devices simultaneously without performance degradation. Reduced manual monitoring overhead by 70% through automated status tracking and alerting system."
      },
      tags: ["React.js", "Redux", "Server-Sent Events (SSE)", "Real-time Data", "Performance Optimization", "Tailwind CSS"],
      icon: "MonitorSmartphone",
      liveLink: "#",
      githubLink: "#"
    },
    {
      id: 3,
      title: "POSe Portal - Dynamic Theming System",
      shortDesc: "Scalable white-label theming architecture enabling rapid UI customization for multi-partner integrations",
      description: {
        situation: "PCS Payment needed to rapidly deploy customized admin portal interfaces for multiple partners (KasirMu, Baznas, etc.) without maintaining separate codebases, requiring instant UI branding updates.",
        task: "Architect a dynamic theming system supporting white-label deployments with partner-specific branding, color schemes, and UI customizations while maintaining single codebase.",
        action: "Designed and implemented scalable theming architecture using CSS variables and React Context API for runtime theme switching. Built configuration-driven UI system allowing instant customization of colors, logos, typography, and component styles. Created theme management interface for non-technical users to configure partner branding.",
        result: "Reduced partner onboarding time from 2 weeks to 1 day. Enabled instant UI customization without code deployment. Successfully deployed white-label portals for KasirMu and Baznas with zero code duplication. Maintained single codebase serving multiple partners with distinct branding."
      },
      tags: ["Vue.js", "Dynamic Theming", "CSS Variables", "Context API", "White-label Architecture", "Scalability", "Tailwind CSS"],
      icon: "Palette",
      liveLink: "#",
      githubLink: "#"
    },
    {
      id: 4,
      title: "Invera - Inventory Management System",
      shortDesc: "Comprehensive inventory platform managing company assets, warehouse logistics, and asset lifecycle tracking",
      description: {
        situation: "PCS Payment required centralized system to manage company assets across multiple warehouses and service points, tracking asset transfers, purchase orders, and inventory lifecycle.",
        task: "Develop inventory management platform supporting asset transfer workflows, multi-warehouse management, supplier tracking, and role-based access control for different user levels.",
        action: "Built Vue.js-based inventory system with asset circulation modules including transfer requests, approval workflows, and receiving controls. Implemented master data management for suppliers, item catalog, warehouse types, contracts, and purchase orders. Developed asset tracking interfaces monitoring complete asset lifecycle from procurement to deployment. Integrated role-based access control (ACL) logic managing permissions across different user roles and departments.",
        result: "Successfully deployed managing 1000+ company assets across multiple locations. Asset transfer workflows streamlined logistics operations reducing manual paperwork by 80%. Complete visibility into asset lifecycle from purchase to deployment. ACL implementation ensures secure data access based on user roles."
      },
      tags: ["React.js", "Asset Management", "Role-Based Access Control", "Workflow System", "Tailwind CSS"],
      icon: "Package",
      liveLink: "#",
      githubLink: "#"
    },
    {
      id: 5,
      title: "HakimKu - Legal AI Chatbot",
      shortDesc: "AI-powered legal consultation chatbot with dynamic conversation flows and secure authentication system",
      description: {
        situation: "PCS Payment aimed to provide accessible legal consultation services through AI technology, requiring secure user authentication and intuitive conversational interface.",
        task: "Develop AI chatbot interface with dynamic conversation flows, message threading, and enterprise-grade authentication using Keycloak for secure user access.",
        action: "Built React-based chatbot interface with dynamic conversation management and real-time message streaming. Integrated Keycloak authentication for secure user access and session management. Implemented conversational UI with message history, typing indicators, and multi-turn dialogue support. Designed responsive interface optimized for both desktop and mobile experiences.",
        result: "Successfully deployed AI legal consultation service with secure user authentication. Keycloak integration ensures enterprise-grade security and SSO capability. Dynamic conversation flows provide intuitive user experience with natural dialogue interaction. System handles concurrent users with real-time message processing."
      },
      tags: ["React.js", "AI Integration", "Keycloak Authentication", "Conversational UI", "Real-time Messaging", "Tailwind CSS"],
      icon: "MessageSquare",
      liveLink: "#",
      githubLink: "#"
    },
    {
      id: 6,
      title: "Google Tag Manager & Analytics Implementation",
      shortDesc: "Comprehensive analytics solution for pose.co.id enabling user behavior tracking and marketing performance measurement",
      description: {
        situation: "Pose.co.id required detailed insights into user behavior, conversion funnels, and marketing campaign performance to optimize digital strategy and ROI across multiple channels.",
        task: "Implement Google Tag Manager with comprehensive event tracking, conversion measurement, and analytics dashboards to provide actionable business insights.",
        action: "Integrated Google Tag Manager container with custom event tracking for user interactions (page views, button clicks, form submissions, purchases). Configured data layer architecture for structured data collection. Set up Google Analytics 4 with enhanced measurement, custom dimensions, and conversion tracking. Created marketing attribution models and behavior flow analysis.",
        result: "Enabled comprehensive user behavior tracking across entire customer journey. Marketing team gained visibility into campaign performance with accurate attribution. Data-driven insights led to 28% reduction in bounce rate. Conversion tracking provides clear ROI metrics for marketing investments. Real-time dashboard displays 15+ key business metrics."
      },
      tags: ["Google Tag Manager", "Google Analytics 4", "Event Tracking", "Conversion Tracking", "Marketing Analytics", "Data Layer"],
      icon: "BarChart3",
      liveLink: "https://pose.co.id",
      githubLink: "#"
    }
  ],
  id: [
    {
      id: 1,
      title: "Kerjayuk! (HRIS Platform)",
      shortDesc: "Platform HRIS komprehensif dengan aplikasi PWA karyawan dan dashboard admin untuk PCS Payment",
      description: {
        situation: "PCS Payment memerlukan platform terpadu untuk mengelola operasional HR termasuk absensi, manajemen cuti, dan struktur organisasi untuk 300+ karyawan.",
        task: "Membangun platform HRIS dengan dashboard admin dan aplikasi PWA karyawan yang dilengkapi manajemen form dinamis, alur persetujuan multi-tingkat, dan kontrol akses berbasis peran.",
        action: "Mengembangkan platform berbasis React dengan sistem absensi menggunakan validasi lokasi dan WiFi, alur persetujuan multi-tingkat (Staff → Lead → Admin/Finance), form builder dinamis yang mendukung pengajuan cuti, izin, sakit, dan lembur. Implementasi manajemen user termasuk struktur departemen, hierarki organisasi, dan logika ACL untuk izin berbasis peran.",
        result: "Berhasil deployed mengelola 300+ karyawan. Validasi absensi memastikan akurasi check-in/out. Sistem persetujuan multi-tingkat merampingkan proses HR. Kontrol akses berbasis peran menyediakan segregasi data yang aman di seluruh departemen."
      },
      tags: ["React.js", "Redux", "PWA", "Tailwind CSS", "Role-Based Access Control", "Form Management"],
      icon: "Users",
      liveLink: "#",
      githubLink: "#"
    },
    {
      id: 2,
      title: "Real-time Mobile Device Monitoring Dashboard",
      shortDesc: "Dashboard enterprise untuk pelacakan dan monitoring live 1000+ perangkat mobile menggunakan Server-Sent Events",
      description: {
        situation: "Tim operasional PCS Payment membutuhkan visibilitas real-time terhadap status perangkat, kepatuhan keamanan, dan metrik performa di 1000+ perangkat korporat (smartphone & tablet) yang terdistribusi.",
        task: "Membangun dashboard monitoring berperforma tinggi dengan kemampuan streaming data real-time untuk melacak status perangkat, lokasi, level baterai, dan kepatuhan keamanan tanpa refresh halaman atau polling.",
        action: "Merancang dashboard React dengan Redux untuk state management terpusat dan Server-Sent Events (SSE) untuk streaming data real-time. Implementasi optimasi rendering efisien untuk menangani 1000+ update perangkat concurrent. Membangun interface monitoring yang menampilkan kesehatan perangkat, status kepatuhan, dan sistem alerting instan.",
        result: "Mencapai pelacakan perangkat real-time dengan latency update <100ms menggunakan SSE. Memonitor 1000+ perangkat secara bersamaan tanpa degradasi performa. Mengurangi overhead monitoring manual sebesar 70% melalui sistem pelacakan status dan alerting otomatis."
      },
      tags: ["React.js", "Redux", "Server-Sent Events (SSE)", "Real-time Data", "Performance Optimization", "Tailwind CSS"],
      icon: "MonitorSmartphone",
      liveLink: "#",
      githubLink: "#"
    },
    {
      id: 3,
      title: "POSe Portal - Sistem Dynamic Theming",
      shortDesc: "Arsitektur theming white-label yang scalable memungkinkan kustomisasi UI cepat untuk integrasi multi-partner",
      description: {
        situation: "PCS Payment perlu deploy interface admin portal yang dikustomisasi untuk berbagai partner (KasirMu, Baznas, dll.) tanpa maintain codebase terpisah, memerlukan update branding UI instan.",
        task: "Merancang sistem theming dinamis yang mendukung deployment white-label dengan branding spesifik partner, skema warna, dan kustomisasi UI sambil mempertahankan single codebase.",
        action: "Mendesain dan implementasi arsitektur theming scalable menggunakan CSS variables dan React Context API untuk theme switching runtime. Membangun sistem UI berbasis konfigurasi yang memungkinkan kustomisasi instan pada warna, logo, tipografi, dan style komponen. Membuat interface manajemen tema untuk pengguna non-teknis mengonfigurasi branding partner.",
        result: "Mengurangi waktu onboarding partner dari 2 minggu menjadi 1 hari. Memungkinkan kustomisasi UI instan tanpa deployment kode. Berhasil deploy portal white-label untuk KasirMu dan Baznas dengan zero duplikasi kode. Maintain single codebase melayani banyak partner dengan branding berbeda."
      },
      tags: ["Vue.js", "Dynamic Theming", "CSS Variables", "Context API", "White-label Architecture", "Scalability", "Tailwind CSS"],
      icon: "Palette",
      liveLink: "#",
      githubLink: "#"
    },
    {
      id: 4,
      title: "Invera - Sistem Manajemen Inventory",
      shortDesc: "Platform inventory komprehensif mengelola aset perusahaan, logistik gudang, dan pelacakan siklus hidup aset",
      description: {
        situation: "PCS Payment memerlukan sistem terpusat untuk mengelola aset perusahaan di berbagai gudang dan service point, melacak transfer aset, purchase order, dan siklus hidup inventory.",
        task: "Mengembangkan platform manajemen inventory yang mendukung workflow transfer aset, manajemen multi-gudang, pelacakan supplier, dan kontrol akses berbasis peran untuk level user berbeda.",
        action: "Membangun sistem inventory berbasis Vue.js dengan modul sirkulasi aset termasuk request transfer, alur persetujuan, dan kontrol penerimaan. Implementasi manajemen master data untuk supplier, katalog barang, tipe gudang, kontrak, dan purchase order. Mengembangkan interface pelacakan aset yang memonitor siklus hidup aset lengkap dari procurement hingga deployment. Integrasi logika role-based access control (ACL) mengelola izin di berbagai peran dan departemen user.",
        result: "Berhasil deployed mengelola 1000+ aset perusahaan di berbagai lokasi. Workflow transfer aset merampingkan operasi logistik mengurangi paperwork manual sebesar 80%. Visibilitas lengkap terhadap siklus hidup aset dari pembelian hingga deployment. Implementasi ACL memastikan akses data yang aman berdasarkan peran user."
      },
      tags: ["React.js", "Asset Management", "Role-Based Access Control", "Workflow System", "Tailwind CSS"],
      icon: "Package",
      liveLink: "#",
      githubLink: "#"
    },
    {
      id: 5,
      title: "HakimKu - AI Chatbot Legal",
      shortDesc: "Chatbot konsultasi hukum berbasis AI dengan alur percakapan dinamis dan sistem autentikasi aman",
      description: {
        situation: "PCS Payment bertujuan menyediakan layanan konsultasi hukum yang accessible melalui teknologi AI, memerlukan autentikasi user yang aman dan interface conversational yang intuitif.",
        task: "Mengembangkan interface AI chatbot dengan alur percakapan dinamis, message threading, dan autentikasi enterprise-grade menggunakan Keycloak untuk akses user yang aman.",
        action: "Membangun interface chatbot berbasis React dengan manajemen percakapan dinamis dan streaming message real-time. Integrasi autentikasi Keycloak untuk akses user yang aman dan manajemen sesi. Implementasi conversational UI dengan riwayat pesan, typing indicator, dan dukungan dialog multi-turn. Mendesain interface responsif yang dioptimalkan untuk desktop dan mobile.",
        result: "Berhasil deployed layanan konsultasi hukum AI dengan autentikasi user yang aman. Integrasi Keycloak memastikan keamanan enterprise-grade dan kapabilitas SSO. Alur percakapan dinamis menyediakan pengalaman user intuitif dengan interaksi dialog natural. Sistem menangani concurrent users dengan pemrosesan message real-time."
      },
      tags: ["React.js", "AI Integration", "Keycloak Authentication", "Conversational UI", "Real-time Messaging", "Tailwind CSS"],
      icon: "MessageSquare",
      liveLink: "#",
      githubLink: "#"
    },
    {
      id: 6,
      title: "Google Tag Manager & Implementasi Analytics",
      shortDesc: "Solusi analytics komprehensif untuk pose.co.id memungkinkan pelacakan perilaku user dan pengukuran performa marketing",
      description: {
        situation: "Pose.co.id memerlukan insights mendalam tentang perilaku user, conversion funnel, dan performa kampanye marketing untuk mengoptimalkan strategi digital dan ROI di berbagai channel.",
        task: "Implementasi Google Tag Manager dengan event tracking komprehensif, pengukuran konversi, dan dashboard analytics untuk menyediakan insights bisnis yang actionable.",
        action: "Integrasi Google Tag Manager container dengan custom event tracking untuk interaksi user (page views, button clicks, form submissions, purchases). Konfigurasi arsitektur data layer untuk pengumpulan data terstruktur. Setup Google Analytics 4 dengan enhanced measurement, custom dimensions, dan conversion tracking. Membuat model atribusi marketing dan analisis behavior flow.",
        result: "Memungkinkan pelacakan perilaku user komprehensif di seluruh customer journey. Tim marketing mendapatkan visibilitas terhadap performa kampanye dengan atribusi akurat. Insights berbasis data menghasilkan pengurangan bounce rate sebesar 28%. Conversion tracking menyediakan metrik ROI yang jelas untuk investasi marketing. Dashboard real-time menampilkan 15+ metrik bisnis kunci."
      },
      tags: ["Google Tag Manager", "Google Analytics 4", "Event Tracking", "Conversion Tracking", "Marketing Analytics", "Data Layer"],
      icon: "BarChart3",
      liveLink: "https://pose.co.id",
      githubLink: "#"
    }
  ]
};
