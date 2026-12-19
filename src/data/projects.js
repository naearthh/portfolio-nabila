export const analyticsProjects = [
  {
    id: 'datacare',
    category: 'web-apps',
    categoryLabel: { id: 'Aplikasi Web', en: 'Web Apps' },
    indexLabel: '01',
    title: {
      id: 'DataCare — Browser-Based Data Quality & Mini-BI Web App',
      en: 'DataCare — Browser-Based Data Quality & Mini-BI Web App',
    },
    shortTitle: 'DataCare Web App',
    tagline: {
      id: 'Aplikasi web local-first untuk audit, cleaning, dan ekspor CSV/Excel tanpa mengunggah data ke server.',
      en: 'Local-first web app to audit, clean, and export CSV/Excel datasets directly in the browser.',
    },
    image: '/images/datacare-preview.png',
    metricBadge: {
      id: '5.000+ baris · 100% Lokal',
      en: '5,000+ rows · 100% Local-First',
    },
    stack: ['React', 'Tailwind CSS', 'Vercel'],
    challenge: {
      id: 'Proses audit dan pembersihan dataset CSV/Excel sering memakan waktu lama secara manual, rawan kesalahan format, serta berisiko privasi jika data sensitif harus diunggah ke layanan cloud pihak ketiga.',
      en: 'Auditing and cleaning CSV/Excel files manually is slow, error-prone, and introduces privacy risks whenever sensitive datasets must be uploaded to third-party servers.',
    },
    approach: {
      id: 'Membangun aplikasi web local-first dengan React dan Tailwind CSS yang menjalankan deteksi anomali otomatis, perhitungan Data Health Score, 1-Click Auto-Fix, pencatatan QC Audit Trail, Mini-BI Dashboard, serta 11-step onboarding tour dalam dwibahasa ID/EN.',
      en: 'Built a local-first React and Tailwind CSS web application featuring automated anomaly detection, a Data Health Score engine, 1-Click Auto-Fix, QC Audit Trail logging, a Mini-BI Dashboard, and an 11-step bilingual (ID/EN) onboarding tour.',
    },
    result: {
      id: 'Mampu memproses dan mengoptimalkan dataset 5.000+ baris secara mulus di sisi klien, mempercepat siklus QC data sekaligus menjaga kerahasiaan penuh file sumber.',
      en: 'Smoothly processes and optimizes 5,000+ row datasets entirely client-side, accelerating QC cycles while keeping source files completely private.',
    },
    highlights: {
      id: [
        'Deteksi anomali otomatis & Data Health Score',
        '1-Click Auto-Fix dengan QC Audit Trail lengkap',
        'Mini-BI Dashboard bawaan untuk eksplorasi cepat',
        'Optimasi performa 5.000+ baris, dwibahasa ID/EN, dan tur panduan 11 langkah',
      ],
      en: [
        'Automated anomaly detection & Data Health Score',
        '1-Click Auto-Fix with full QC Audit Trail',
        'Built-in Mini-BI Dashboard for instant visual checks',
        'Optimized for 5,000+ rows, bilingual ID/EN, with an 11-step onboarding tour',
      ],
    },
    links: {
      demo: 'https://data-care.vercel.app',
    },
  },
  {
    id: 'hr-attrition',
    category: 'sql-dashboard',
    categoryLabel: { id: 'SQL & Dashboard', en: 'SQL & Dashboard' },
    indexLabel: '02',
    title: {
      id: 'HR Attrition & Employee Performance Dashboard',
      en: 'HR Attrition & Employee Performance Dashboard',
    },
    shortTitle: 'HR Attrition Dashboard',
    tagline: {
      id: 'Pembersihan 1.470 data IBM HR dan pemetaan faktor pemicu turnover ke dalam 5 rekomendasi operasional HR.',
      en: 'Cleaned 1,470 IBM HR records and mapped attrition drivers directly into 5 operational HR recommendations.',
    },
    image: '/images/hr-attrition-preview.png',
    metricBadge: {
      id: '1.470 data · 16,12% attrition',
      en: '1,470 records · 16.12% attrition',
    },
    stack: ['SQL', 'DataCare', 'Vercel'],
    challenge: {
      id: 'Tim HR membutuhkan visibilitas yang jelas terhadap faktor utama penyebab karyawan keluar (attrition) agar program retensi tepat sasaran dan tidak hanya berbasis asumsi.',
      en: 'HR teams need clear visibility into the primary drivers of employee turnover so retention initiatives target root causes rather than assumptions.',
    },
    approach: {
      id: 'Membersihkan 1.470 catatan IBM HR menggunakan DataCare dan query SQL terstruktur, lalu membedah pola attrition berdasarkan lembur, masa kerja, dan peran pekerjaan ke dalam dashboard interaktif.',
      en: 'Cleaned 1,470 IBM HR records with DataCare and structured SQL queries, then segmented turnover across overtime status, tenure bands, and job roles inside an interactive dashboard.',
    },
    result: {
      id: 'Mengidentifikasi tingkat attrition global 16,12%, lonjakan signifikan pada karyawan lembur (30,53% vs 10,44%), masa kerja <2 tahun (34,88%), dan peran Sales Representative (39,76%)—terhubung langsung ke 5 rekomendasi operasional HR.',
      en: 'Uncovered a 16.12% global attrition rate driven by overtime (30.53% vs 10.44%), tenure under 2 years (34.88%), and Sales Representatives (39.76%)—each linked directly to 5 operational HR recommendations.',
    },
    highlights: {
      id: [
        '16,12% tingkat attrition global dari 1.470 data karyawan',
        '30,53% attrition pada lembur vs 10,44% tanpa lembur',
        '34,88% pada masa kerja <2 tahun & 39,76% pada Sales Representative',
        '5 rekomendasi operasional HR yang terhubung langsung ke visualisasi grafik',
      ],
      en: [
        '16.12% overall attrition rate across 1,470 employee records',
        '30.53% attrition with overtime vs 10.44% without overtime',
        '34.88% for tenure <2 years & 39.76% among Sales Representatives',
        '5 operational HR recommendations anchored directly to dashboard charts',
      ],
    },
    links: {
      github: 'https://github.com/naearthh/hr-attrition-dashboard',
    },
  },
  {
    id: 'salary-benchmarking',
    category: 'sql-dashboard',
    categoryLabel: { id: 'SQL & Dashboard', en: 'SQL & Dashboard' },
    indexLabel: '03',
    title: {
      id: 'Data Roles Salary Analysis & HR Compensation Benchmarking',
      en: 'Data Roles Salary Analysis & HR Compensation Benchmarking',
    },
    shortTitle: 'Data Roles Salary Analysis',
    tagline: {
      id: 'Audit 607 data gaji pada 50 peran data menggunakan Median untuk mencegah bias outlier Executive.',
      en: 'Audited 607 salary records across 50 data roles using Median benchmarks to eliminate Executive outlier bias.',
    },
    image: '/images/salary-dashboard-preview.png',
    metricBadge: {
      id: '607 data · 50 peran data',
      en: '607 records · 50 data roles',
    },
    stack: ['Power BI', 'SQL', 'DataCare'],
    challenge: {
      id: 'Penggunaan rata-rata (mean) dalam benchmarking gaji peran data sering terdistorsi oleh kompensasi level Executive yang sangat tinggi, sehingga menyulitkan tim HR menyusun rentang gaji yang realistis.',
      en: 'Using simple averages for data-role salary benchmarking is heavily skewed by Executive outliers, making it difficult for HR teams to set realistic compensation bands.',
    },
    approach: {
      id: 'Mengaudit 607 catatan gaji mencakup 50 peran data menggunakan DataCare dan SQL, kemudian membangun dashboard Power BI yang membandingkan Median terhadap Mean serta memetakan progresi level dan mode kerja.',
      en: 'Audited 607 compensation records spanning 50 data roles using DataCare and SQL, then built a Power BI benchmark comparing Median against Mean across seniority levels and work arrangements.',
    },
    result: {
      id: 'Menunjukkan perbedaan signifikan antara Median ($171K) dan Mean ($199K) akibat outlier Executive, mengidentifikasi lonjakan kompensasi +$51K dari level Mid ke Senior, serta dominasi kerja Fully Remote sebesar 62,8% ($122K rata-rata).',
      en: 'Demonstrated the gap between Median ($171K) and Mean ($199K) caused by Executive outliers, quantified a +$51K jump from Mid to Senior level, and found 62.8% Fully Remote roles ($122K average).',
    },
    highlights: {
      id: [
        'Audit 607 data gaji pada 50 peran data',
        'Benchmark Median ($171K) vs Mean ($199K) untuk cegah bias outlier',
        'Lonjakan gaji +$51K saat transisi dari Mid ke Senior',
        '62,8% posisi Fully Remote dengan rata-rata kompensasi $122K',
      ],
      en: [
        'Audited 607 salary records across 50 distinct data roles',
        'Median ($171K) vs Mean ($199K) comparison to prevent outlier distortion',
        '+$51K compensation jump moving from Mid to Senior level',
        '62.8% Fully Remote roles averaging $122K',
      ],
    },
    links: {
      github: 'https://github.com/naearthh/data-roles-salary-analysis',
    },
  },
  {
    id: 'workplace-lti',
    category: 'ml-research',
    categoryLabel: { id: 'ML & Riset', en: 'ML & Research' },
    indexLabel: '04',
    title: {
      id: 'Workplace Incident Analysis & LTI Classification',
      en: 'Workplace Incident Analysis & LTI Classification',
    },
    shortTitle: 'Workplace LTI Classification',
    tagline: {
      id: 'Klasifikasi insiden Lost Time Injury (7,82% kelas minoritas) dengan penghapusan leakage dan class weighting.',
      en: 'Lost Time Injury classification (7.82% minority class) with leakage removal and class-weighted XGBoost.',
    },
    image: null,
    previewStats: [
      { label: { id: 'Data Insiden', en: 'Incident Records' }, value: '2,699' },
      { label: { id: 'Rasio LTI', en: 'LTI Positive Rate' }, value: '7.82%' },
      { label: { id: 'Recall XGBoost', en: 'XGBoost Recall' }, value: '0.55' },
      { label: { id: 'Random Forest', en: 'Random Forest' }, value: '0.38' },
    ],
    metricBadge: {
      id: '2.699 insiden · Recall 0,55',
      en: '2,699 incidents · Recall 0.55',
    },
    stack: ['Python', 'Pandas', 'Scikit-learn', 'XGBoost'],
    challenge: {
      id: 'Dataset 2.699 insiden kerja sangat tidak seimbang dengan hanya 7,82% kasus Lost Time Injury (LTI), sekaligus mengandung variabel post-event yang berpotensi menimbulkan data leakage.',
      en: 'The 2,699-record workplace incident dataset is heavily imbalanced (only 7.82% Lost Time Injury cases) and contains post-event variables that risk severe data leakage.',
    },
    approach: {
      id: 'Melakukan pembersihan menyeluruh, mengeliminasi seluruh variabel leakage sebelum pelatihan, menerapkan class weighting untuk menangani ketidakseimbangan kelas, dan membandingkan performa XGBoost dengan Random Forest.',
      en: 'Cleaned all 2,699 records, removed leakage variables prior to modeling, applied class weighting to address imbalance, and benchmarked XGBoost against Random Forest with recall as the safety-critical metric.',
    },
    result: {
      id: 'Model XGBoost mencapai recall 0,55 untuk deteksi kasus LTI dibandingkan Random Forest sebesar 0,38, menghasilkan deteksi risiko keselamatan kerja yang jauh lebih andal tanpa kebocoran target.',
      en: 'XGBoost achieved 0.55 recall on LTI detection compared to 0.38 for Random Forest, delivering substantially stronger safety-risk identification without target leakage.',
    },
    highlights: {
      id: [
        '2.699 catatan insiden kerja dengan rasio kelas LTI 7,82%',
        'Penghapusan ketat variabel leakage untuk validitas model',
        'Class weighting untuk menangani ketidakseimbangan kelas ekstrem',
        'XGBoost recall 0,55 mengungguli Random Forest 0,38',
      ],
      en: [
        '2,699 workplace incident records with 7.82% LTI prevalence',
        'Strict leakage variable removal for realistic evaluation',
        'Class weighting to handle severe class imbalance',
        'XGBoost recall of 0.55 vs Random Forest 0.38',
      ],
    },
    links: {
      github: 'https://github.com/naearthh/workplace-incident-lti-classification',
    },
  },
];

export const academicArchive = [
  {
    id: 'copd-thesis',
    type: { id: 'Tugas Akhir S1', en: 'Undergraduate Thesis' },
    year: '2026',
    title: {
      id: 'COPD Severity Classification',
      en: 'COPD Severity Classification',
    },
    methods: ['PCA / AKU', 'Multinomial Logistic Regression', 'Python'],
    summary: {
      id: 'Membandingkan Regresi Logistik Multinomial tanpa AKU (PCA) vs dengan AKU pada data uji. Model tanpa AKU (13 fitur) unggul dengan AUC 0.853, Akurasi 70%, dan Macro F1-score 0.668. Penerapan AKU mereduksi fitur menjadi 9 (Presisi 0.667), namun menunjukkan trade-off penurunan AUC (0.770) dan Akurasi (60%).',
      en: 'Compared Multinomial Logistic Regression without PCA vs with PCA on test data. The non-PCA model (13 features) outperformed with 0.853 AUC, 70% Accuracy, and 0.668 Macro F1-score. Applying PCA reduced dimensionality to 9 features (0.667 Precision), revealing a clear trade-off in AUC (0.770) and Accuracy (60%).',
    },
    metrics: {
      id: 'AUC 0.853 · Akurasi 70% · 13 vs 9 Fitur',
      en: '0.853 AUC · 70% Accuracy · 13 vs 9 Features',
    },
    gallery: [
      {
        id: 'copd-comparison',
        image: '/images/copd-model-comparison.png',
        title: {
          id: 'Perbandingan Kinerja Model pada Data Uji (Tanpa AKU vs Dengan AKU)',
          en: 'Test Set Model Performance Comparison (Without PCA vs With PCA)',
        },
      },
      {
        id: 'copd-cm-no-pca',
        image: '/images/copd-cm-without-pca.png',
        title: {
          id: 'Confusion Matrix — Regresi Logistik Tanpa AKU (13 Fitur)',
          en: 'Confusion Matrix — Logistic Regression Without PCA (13 Features)',
        },
      },
      {
        id: 'copd-cm-pca',
        image: '/images/copd-cm-with-pca.png',
        title: {
          id: 'Confusion Matrix — Regresi Logistik Dengan AKU (9 Fitur)',
          en: 'Confusion Matrix — Logistic Regression With PCA (9 Features)',
        },
      },
    ],
  },
  {
    id: 'nuclear-route',
    type: { id: 'Optimasi Matematis', en: 'Mathematical Optimization' },
    year: '2025',
    title: {
      id: 'Nuclear Waste Transportation Route Optimization',
      en: 'Nuclear Waste Transportation Route Optimization',
    },
    methods: ['BILP', 'Excel Solver', 'Riset Operasi'],
    summary: {
      id: 'Pemodelan Binary Integer Linear Programming (BILP) dengan Excel Solver untuk memilih rute transportasi limbah nuklir dengan paparan populasi minimum 7,03 juta dalam batas waktu 42 jam melewati 3 kota kritis.',
      en: 'Formulated a Binary Integer Linear Programming (BILP) model in Excel Solver minimizing population exposure to 7.03 million within a 42-hour transit constraint across 3 critical cities.',
    },
    metrics: {
      id: 'Paparan min 7,03 juta · Batas 42 jam · 3 kota kritis',
      en: '7.03M min exposure · 42h limit · 3 critical cities',
    },
    gallery: [
      {
        id: 'nuclear-optimal',
        image: '/images/nuclear-optimal-route.jpg',
        title: {
          id: 'Rute optimal dari Pittsburgh menuju Nevada Site',
          en: 'Optimal route from Pittsburgh to Nevada Site',
        },
      },
      {
        id: 'nuclear-network',
        image: '/images/nuclear-network.jpg',
        title: {
          id: 'Rute jalan dan waktu perjalanan',
          en: 'Road network and travel times',
        },
      },
      {
        id: 'nuclear-columbus',
        image: '/images/nuclear-alt-columbus.jpg',
        title: {
          id: 'Rute alternatif saat kota Columbus ditutup',
          en: 'Alternative route when Columbus is closed',
        },
      },
      {
        id: 'nuclear-indianapolis',
        image: '/images/nuclear-alt-indianapolis.jpg',
        title: {
          id: 'Rute alternatif saat kota Indianapolis ditutup',
          en: 'Alternative route when Indianapolis is closed',
        },
      },
      {
        id: 'nuclear-midwest',
        image: '/images/nuclear-alt-midwest.jpg',
        title: {
          id: 'Rute alternatif saat kota Springfield, Davenport/Moline/Rock Island, Des Moines ditutup',
          en: 'Alternative route when Springfield, Davenport/Moline/Rock Island, and Des Moines are closed',
        },
      },
    ],
  },
  {
    id: 'wifi-fem-paper',
    type: { id: 'Publikasi Jurnal', en: 'Research Publication' },
    year: '2026',
    title: {
      id: 'Simulasi Propagasi Sinyal Wi-Fi Menggunakan Metode Elemen Hingga',
      en: 'Wi-Fi Signal Propagation Simulation Using Finite Element Method',
    },
    venue: 'Techno.Com, 2026',
    methods: ['Metode Elemen Hingga', 'Simulasi Numerik'],
    summary: {
      id: 'Diterbitkan di jurnal Techno.Com (2026). Memodelkan distribusi dan atenuasi propagasi sinyal Wi-Fi secara numerik menggunakan Metode Elemen Hingga.',
      en: 'Published in Techno.Com (2026). Numerically modeled Wi-Fi signal distribution and attenuation using the Finite Element Method.',
    },
    metrics: {
      id: 'Techno.Com (2026)',
      en: 'Techno.Com (2026)',
    },
    doi: '10.62411/tc.v25i1.15769',
    doiUrl: 'https://doi.org/10.62411/tc.v25i1.15769',
    gallery: [
      {
        id: 'wifi-mesh',
        image: '/images/wifi-mesh-lshape.jpg',
        title: {
          id: 'Visualisasi Mesh Domain L-Shape',
          en: 'L-Shape Domain Mesh Visualization',
        },
      },
      {
        id: 'wifi-var-1',
        image: '/images/wifi-var-1.jpg',
        title: {
          id: 'Distribusi Sinyal Wi-Fi (Variasi 1) — Ruang Tengah',
          en: 'Wi-Fi Signal Distribution (Variation 1) — Center Room',
        },
      },
      {
        id: 'wifi-var-2',
        image: '/images/wifi-var-2.jpg',
        title: {
          id: 'Distribusi Sinyal Wi-Fi (Variasi 2) — Ruang Ujung Kiri',
          en: 'Wi-Fi Signal Distribution (Variation 2) — Far-Left Room',
        },
      },
      {
        id: 'wifi-var-3',
        image: '/images/wifi-var-3.jpg',
        title: {
          id: 'Distribusi Sinyal Wi-Fi (Variasi 3) — Kamar Bawah Kanan',
          en: 'Wi-Fi Signal Distribution (Variation 3) — Lower-Right Room',
        },
      },
      {
        id: 'wifi-var-4',
        image: '/images/wifi-var-4.jpg',
        title: {
          id: 'Distribusi Sinyal Wi-Fi (Variasi 4) — Kamar Atas Kanan',
          en: 'Wi-Fi Signal Distribution (Variation 4) — Upper-Right Room',
        },
      },
      {
        id: 'wifi-var-5',
        image: '/images/wifi-var-5.jpg',
        title: {
          id: 'Distribusi Sinyal Wi-Fi (Variasi 5) — Persimpangan Lorong / Siku L',
          en: 'Wi-Fi Signal Distribution (Variation 5) — L-Corner Intersection',
        },
      },
    ],
  },
];

export const analyticsCertifications = [
  {
    id: 'bnsp-ads',
    issuer: 'BNSP',
    title: {
      id: 'Sertifikasi Kompetensi Associate Data Scientist',
      en: 'Associate Data Scientist Competency Certification',
    },
    year: '2026',
    featured: true,
    files: [
      {
        label: 'Associate Data Scientist (BNSP)',
        path: '/sertifikasibnsp.pdf',
      },
    ],
  },
  {
    id: 'dqlab-python',
    issuer: 'DQLab',
    title: {
      id: 'Python untuk Data Science',
      en: 'Python for Data Science',
    },
    year: '2026',
    featured: false,
    files: [
      {
        label: 'Python for Data Professional Beginner - Part 1',
        path: '/Python for Data Professional Beginner - Part 1.pdf',
      },
      {
        label: 'Python Fundamental for Data Science',
        path: '/Python Fundamental for Data Science _DQLab.pdf',
      },
    ],
  },
  {
    id: 'dqlab-sql',
    issuer: 'DQLab',
    title: {
      id: 'Manajemen & Analisis Database SQL',
      en: 'SQL Database Management & Analysis',
    },
    year: '2026',
    featured: false,
    files: [
      {
        label: 'Fundamental SQL Group By and Having',
        path: '/Fundamental SQL Group By and Having_DQLab.pdf',
      },
      {
        label: 'Fundamental SQL Using FUNCTION and GROUP BY',
        path: '/Fundamental SQL Using FUNCTION and GROUP BY_DQLab.pdf',
      },
      {
        label: 'Fundamental SQL Using INNER JOIN and UNION',
        path: '/Fundamental SQL Using INNER JOIN and UNION_DQLab.pdf',
      },
      {
        label: 'Mengolah Data Teks Unstructured dengan REGEX pada SQL',
        path: '/Mengolah Data Teks Unstructured dengan REGEX pada SQL_DQLab.pdf',
      },
      {
        label: 'SQL Database Management',
        path: '/SQL Database Management_DQLab.pdf',
      },
    ],
  },
  {
    id: 'myskill-excel',
    issuer: 'MySkill',
    title: {
      id: 'Microsoft Excel Tingkat Menengah',
      en: 'Microsoft Excel Intermediate',
    },
    year: '2026',
    featured: false,
    files: [
      {
        label: 'Chart with Microsoft Excel',
        path: '/CHART WITH MICROSOFT EXCEL.pdf',
      },
      {
        label: 'Data Formatting',
        path: '/DATA FORMATTING.pdf',
      },
      {
        label: 'Data Visualization',
        path: '/DATA VISUALIZATION.pdf',
      },
      {
        label: 'Data Visualization Best Practices',
        path: '/DATA VISUALIZATION BEST PRACTICES.pdf',
      },
      {
        label: 'Interactive Charts',
        path: '/INTERACTIVE CHARTS.pdf',
      },
      {
        label: 'Intermediate Math Function 1',
        path: '/INTERMEDIATE MATH FUNCTION 1.pdf',
      },
      {
        label: 'Lookup and Index Match',
        path: '/LOOKUP AND INDEX MATCH.pdf',
      },
      {
        label: 'Pivot Chart',
        path: '/PIVOT CHART.pdf',
      },
      {
        label: 'Pivot Table: Introduction',
        path: '/PIVOT TABLE_INTRODUCTION.pdf',
      },
      {
        label: 'Pivot Table: Relationship',
        path: '/PIVOT TABLE_RELATIONSHIP.pdf',
      },
      {
        label: 'Pivot Table: Table Option',
        path: '/PIVOT TABLE_TABLE OPTION.pdf',
      },
    ],
  },
  {
    id: 'raihan-excel',
    issuer: 'Raihan Academy',
    title: {
      id: 'Microsoft Excel',
      en: 'Microsoft Excel',
    },
    year: '2026',
    featured: false,
    files: [
      {
        label: 'Microsoft Excel (Raihan Academy)',
        path: '/sertifikatmicrosoftEexcelraihanacademy.pdf',
      },
    ],
  },
];

export const hrAdminProjects = [
  {
    id: 'hr-people-attrition',
    category: 'people-analytics',
    categoryLabel: { id: 'People Analytics', en: 'People Analytics' },
    indexLabel: '01',
    title: {
      id: 'People Analytics — HR Attrition & Employee Performance Dashboard',
      en: 'People Analytics — HR Attrition & Employee Performance Dashboard',
    },
    tagline: {
      id: 'Analisis 1.470 data karyawan IBM HR untuk memetakan faktor risiko turnover dan 5 rekomendasi retensi.',
      en: 'Analyzed 1,470 IBM HR records to map employee turnover risks and formulate 5 retention recommendations.',
    },
    image: '/images/hr-attrition-preview.png',
    metricBadge: {
      id: '1.470 karyawan · 5 aksi HR',
      en: '1,470 employees · 5 HR actions',
    },
    stack: ['SQL', 'DataCare', 'People Analytics', 'Vercel'],
    challenge: {
      id: 'Tingginya turnover karyawan sering sulit ditangani tanpa pemetaan berbasis data terhadap pola lembur, masa kerja awal, dan segmen peran yang paling rentan keluar.',
      en: 'High employee turnover is difficult to address without data-backed visibility into overtime patterns, early-tenure drop-offs, and high-risk job roles.',
    },
    approach: {
      id: 'Membersihkan 1.470 catatan karyawan IBM HR menggunakan DataCare dan SQL, lalu menyusun dashboard People Analytics yang menghubungkan metrik risiko turnover langsung ke rencana aksi HR.',
      en: 'Cleaned 1,470 IBM HR employee records with DataCare and SQL, then built a People Analytics dashboard linking turnover risk segments directly to HR action items.',
    },
    result: {
      id: 'Memetakan faktor risiko utama — lembur (30,53% vs 10,44%), masa kerja <2 tahun (34,88%), dan Sales Representative (39,76%) — menjadi 5 rekomendasi operasional retensi karyawan.',
      en: 'Pinpointed key turnover drivers — overtime (30.53% vs 10.44%), tenure <2 years (34.88%), and Sales Representatives (39.76%) — translated into 5 operational employee retention recommendations.',
    },
    highlights: {
      id: [
        'Pemetaan 1.470 data karyawan IBM HR secara terstruktur',
        'Identifikasi risiko lembur (30,53% vs 10,44%) dan masa kerja <2 tahun (34,88%)',
        'Fokus peran rentan: Sales Representative (39,76% attrition)',
        '5 rekomendasi retensi HR yang terhubung langsung ke grafik dashboard',
      ],
      en: [
        'Structured review of 1,470 IBM HR employee records',
        'Identified overtime (30.53% vs 10.44%) and early-tenure <2 yrs (34.88%) risks',
        'Flagged high-turnover role: Sales Representative (39.76% attrition)',
        '5 HR retention recommendations anchored directly to dashboard visuals',
      ],
    },
    links: {
      demo: 'https://hr-attrition-dashboard.vercel.app',
      github: 'https://github.com/naearthh/hr-attrition-dashboard',
    },
  },
  {
    id: 'hr-comp-benchmark',
    category: 'compensation',
    categoryLabel: { id: 'Kompensasi', en: 'Compensation' },
    indexLabel: '02',
    title: {
      id: 'Compensation Benchmarking — Data Roles Salary Analysis',
      en: 'Compensation Benchmarking — Data Roles Salary Analysis',
    },
    tagline: {
      id: 'Acuan struktur kompensasi dari 607 data gaji (50 peran) menggunakan Median agar bebas bias outlier.',
      en: 'Compensation structure reference across 607 salary records (50 roles) using Median to prevent outlier bias.',
    },
    image: '/images/salary-dashboard-preview.png',
    metricBadge: {
      id: '607 data · 50 peran',
      en: '607 records · 50 roles',
    },
    stack: ['Power BI', 'SQL', 'DataCare', 'Kompensasi'],
    challenge: {
      id: 'Tim HR membutuhkan acuan struktur gaji yang objektif untuk menyusun rentang kompensasi dan kebijakan kerja remote tanpa terdistorsi gaji level eksekutif.',
      en: 'HR teams need objective salary benchmarks to design compensation bands and remote-work policies without distortion from executive-level outliers.',
    },
    approach: {
      id: 'Mengaudit 607 data gaji pada 50 peran data menggunakan DataCare dan SQL, lalu menyusun benchmark Power BI berbasis Median, progresi level, serta distribusi mode kerja.',
      en: 'Audited 607 salary records across 50 roles using DataCare and SQL, then built a Power BI benchmark comparing Median bands, seniority jumps, and remote ratios.',
    },
    result: {
      id: 'Menetapkan Median ($171K) sebagai acuan lebih akurat dibanding Mean ($199K), memetakan kenaikan gaji Mid ke Senior (+$51K), serta kebijakan kerja Fully Remote (62,8%).',
      en: 'Established Median ($171K) as a more reliable reference than Mean ($199K), mapped the Mid-to-Senior salary jump (+$51K), and documented 62.8% Fully Remote adoption.',
    },
    highlights: {
      id: [
        'Audit 607 data kompensasi mencakup 50 peran profesional',
        'Penggunaan Median ($171K) untuk menghindari bias outlier eksekutif ($199K mean)',
        'Pemetaan lonjakan kompensasi +$51K dari level Mid ke Senior',
        'Referensi kebijakan kerja: 62,8% Fully Remote ($122K rata-rata)',
      ],
      en: [
        'Audited 607 compensation records spanning 50 professional roles',
        'Used Median ($171K) to avoid Executive outlier bias ($199K mean)',
        'Quantified +$51K compensation progression from Mid to Senior level',
        'Work policy benchmark: 62.8% Fully Remote ($122K average)',
      ],
    },
    links: {
      github: 'https://github.com/naearthh/data-roles-salary-analysis',
    },
  },
  {
    id: 'hr-datacare-qc',
    category: 'admin-qc',
    categoryLabel: { id: 'Alat QC & Admin', en: 'Admin & QC Tool' },
    indexLabel: '03',
    title: {
      id: 'HR & Admin Data QC Tool — DataCare',
      en: 'HR & Admin Data QC Tool — DataCare',
    },
    tagline: {
      id: 'Aplikasi web lokal untuk mengecek dan merapikan file Excel/CSV secara aman tanpa unggah ke server.',
      en: 'Local-first web tool to check and clean Excel/CSV files rapidly in-browser without uploading sensitive data.',
    },
    image: '/images/datacare-preview.png',
    metricBadge: {
      id: '100% Lokal · 5.000+ baris',
      en: '100% Local-First · 5,000+ rows',
    },
    stack: ['React', 'Tailwind CSS', 'DataCare', 'Vercel'],
    challenge: {
      id: 'Data administrasi dan SDM dalam format Excel/CSV bersifat sensitif dan rawan human error saat pengecekan format, duplikasi, maupun nilai kosong secara manual.',
      en: 'Administrative and HR spreadsheets are sensitive and prone to manual human error when auditing formatting inconsistencies, duplicates, and missing values.',
    },
    approach: {
      id: 'Menginisiasi dan membangun aplikasi web local-first di browser untuk deteksi anomali otomatis, Data Health Score, 1-Click Auto-Fix, dan QC Audit Trail tanpa pernah mengirim file ke server.',
      en: 'Initiated and built a local-first browser web app with automated anomaly detection, Data Health Score, 1-Click Auto-Fix, and QC Audit Trail without ever sending files to external servers.',
    },
    result: {
      id: 'Meminimalkan human error administrasi pada dataset 5.000+ baris sekaligus menjaga kerahasiaan penuh dokumen HR/operasional secara lokal di perangkat pengguna.',
      en: 'Minimized administrative human error across 5,000+ row spreadsheets while preserving full confidentiality of HR and operational files locally on the user device.',
    },
    highlights: {
      id: [
        '100% diproses lokal di browser untuk menjaga kerahasiaan data HR',
        'Deteksi anomali otomatis, Data Health Score & 1-Click Auto-Fix',
        'QC Audit Trail untuk dokumentasi perubahan data administrasi',
        'Mendukung 5.000+ baris Excel/CSV, dwibahasa ID/EN & panduan 11 langkah',
      ],
      en: [
        '100% client-side processing to protect confidential HR spreadsheets',
        'Automated anomaly detection, Data Health Score & 1-Click Auto-Fix',
        'QC Audit Trail for clean administrative change documentation',
        'Handles 5,000+ Excel/CSV rows, bilingual ID/EN & 11-step onboarding',
      ],
    },
    links: {
      demo: 'https://data-care.vercel.app',
    },
  },
];

export const hrAdminCertifications = [
  {
    id: 'hr-myskill-excel',
    issuer: 'MySkill',
    title: {
      id: 'Microsoft Excel Tingkat Menengah',
      en: 'Microsoft Excel Intermediate',
    },
    year: '2026',
    featured: true,
    files: [
      {
        label: 'Chart with Microsoft Excel',
        path: '/CHART WITH MICROSOFT EXCEL.pdf',
      },
      {
        label: 'Data Formatting',
        path: '/DATA FORMATTING.pdf',
      },
      {
        label: 'Data Visualization',
        path: '/DATA VISUALIZATION.pdf',
      },
      {
        label: 'Data Visualization Best Practices',
        path: '/DATA VISUALIZATION BEST PRACTICES.pdf',
      },
      {
        label: 'Interactive Charts',
        path: '/INTERACTIVE CHARTS.pdf',
      },
      {
        label: 'Intermediate Math Function 1',
        path: '/INTERMEDIATE MATH FUNCTION 1.pdf',
      },
      {
        label: 'Lookup and Index Match',
        path: '/LOOKUP AND INDEX MATCH.pdf',
      },
      {
        label: 'Pivot Chart',
        path: '/PIVOT CHART.pdf',
      },
      {
        label: 'Pivot Table: Introduction',
        path: '/PIVOT TABLE_INTRODUCTION.pdf',
      },
      {
        label: 'Pivot Table: Relationship',
        path: '/PIVOT TABLE_RELATIONSHIP.pdf',
      },
      {
        label: 'Pivot Table: Table Option',
        path: '/PIVOT TABLE_TABLE OPTION.pdf',
      },
    ],
  },
  {
    id: 'hr-raihan-excel',
    issuer: 'Raihan Academy',
    title: {
      id: 'Microsoft Excel',
      en: 'Microsoft Excel',
    },
    year: '2026',
    featured: false,
    files: [
      {
        label: 'Microsoft Excel (Raihan Academy)',
        path: '/sertifikatmicrosoftEexcelraihanacademy.pdf',
      },
    ],
  },
  {
    id: 'hr-bnsp-ads',
    issuer: 'BNSP',
    title: {
      id: 'Associate Data Scientist (People Analytics)',
      en: 'Associate Data Scientist (People Analytics)',
    },
    year: '2026',
    featured: false,
    files: [
      {
        label: 'Associate Data Scientist (BNSP)',
        path: '/sertifikasibnsp.pdf',
      },
    ],
  },
];

export const hrOrgCertificates = [
  {
    id: 'org-ketua-psdm',
    title: {
      id: 'Kepala Departemen PSDM — Gumatika IPB',
      en: 'Head of HRD Department — Gumatika IPB',
    },
    image: '/images/org-certs/ketua-psdm-gumatika.jpg',
  },
  {
    id: 'org-ketua-neomath',
    title: {
      id: 'Ketua Pelaksana — Neomath IPB',
      en: 'Project Lead — Neomath IPB',
    },
    image: '/images/org-certs/ketua-pelaksana-neomath.jpg',
  },
  {
    id: 'org-sekretaris-psdm',
    title: {
      id: 'Sekretaris Departemen PSDM — Gumatika IPB',
      en: 'Secretary of HRD Department — Gumatika IPB',
    },
    image: '/images/org-certs/sekretaris-psdm-gumatika.jpg',
  },
  {
    id: 'org-sekretaris-spirit',
    title: {
      id: 'Sekretaris Operasional — Spirit IPB',
      en: 'Operational Secretary — Spirit IPB',
    },
    image: '/images/org-certs/sekretaris-operasional-spirit.jpg',
  },
  {
    id: 'org-sekretaris-emath',
    title: {
      id: 'Sekretaris Panitia — E-Math IPB',
      en: 'Committee Secretary — E-Math IPB',
    },
    image: '/images/org-certs/sekretaris-emath.jpg',
  },
  {
    id: 'org-volunteer-mpkmb',
    title: {
      id: 'Relawan Orientasi — MPKMB IPB 60',
      en: 'Orientation Volunteer — MPKMB IPB 60',
    },
    image: '/images/org-certs/volunteer-mpkmb-60.jpg',
  },
  {
    id: 'org-7habits',
    title: {
      id: 'Pelatihan 7 Habits — IPB University',
      en: '7 Habits Training — IPB University',
    },
    image: '/images/org-certs/7habits-ipb.jpg',
  },
];

export const projects = {
  analytics: analyticsProjects,
  academic: academicArchive,
  certifications: analyticsCertifications,
  hrAdmin: hrAdminProjects,
  hrCertifications: hrAdminCertifications,
  hrOrgCertificates,
};
