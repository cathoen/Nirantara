import { lazy } from 'react';

export const MENU_ITEMS = {
  educational: [
    { label: 'Dashboard', path: '/educational', component: lazy(() => import('../pages/educational/EducationalDashboardPage')) },
    { label: 'Rekomendasi Jurusan', path: '/educational/rekomendasi-jurusan', component: lazy(() => import('../pages/educational/RekomendasiJurusanPage')) },
    { label: 'Preparasi Kuliah', path: '/educational/preparasi-kuliah', component: lazy(() => import('../pages/educational/PreparasiKuliahPage')) },
    { label: 'Informasi Beasiswa', path: '/educational/informasi-beasiswa', component: lazy(() => import('../pages/educational/InformasiBeasiswaPage')) },
  ],
  career: [
    { label: 'Dashboard', path: '/career', component: lazy(() => import('../pages/career/CareerDashboardPage')) },
    { label: 'Checklist Alat Industri', path: '/career/industry-tools', component: lazy(() => import('../pages/career/IndustryToolsPage')) },
    { label: 'Simulasi Interview', path: '/career/simulasi-interview', component: lazy(() => import('../pages/career/SimulasiInterviewPage')) },
    { label: 'Program Transisi Vokasi', path: '/career/vocational-bridge', component: lazy(() => import('../pages/career/VocationalBridgePage')) },
    { label: 'Magang Berbasis Proyek', path: '/career/project-internship', component: lazy(() => import('../pages/career/ProjectInternshipPage')) },
    { label: 'Peta Industri Lokal', path: '/career/industry-map', component: lazy(() => import('../pages/career/LocalIndustryMapPage')) },
  ],
};
