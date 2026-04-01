import { Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import LoginPage from '../pages/LoginPage';
import SignupPage from '../pages/SignupPage';
import ForgotPasswordPage from '../pages/ForgotPasswordPage';
import LandingPage from '../pages/LandingPage';
import TentangKamiPage from '../pages/TentangKamiPage';
import ContactPage from '../pages/ContactPage';
import ProfilePage from '../pages/ProfilePage';
import OnboardingWelcomePage from '../pages/onboarding/OnboardingWelcomePage';
import OnboardingPage from '../pages/onboarding/OnboardingPage';
import OnboardingRiasecPage from '../pages/onboarding/OnboardingRiasecPage';
import { MENU_ITEMS } from '../utils/menu';

const allRoutes = [...MENU_ITEMS.educational, ...MENU_ITEMS.career];

export const AppRouter = () => (
    <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/tentang-kami" element={<TentangKamiPage />} />
        <Route path="/kontak" element={<ContactPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/profile" element={<MainLayout><ProfilePage /></MainLayout>} />
        <Route path="/onboarding" element={<OnboardingWelcomePage />} />
        <Route path="/onboarding/:step" element={<OnboardingPage />} />
        <Route path="/onboarding/riasec" element={<OnboardingRiasecPage />} />
        {allRoutes.map(({ path, component: Page }) => (
            <Route
                key={path}
                path={path}
                element={
                    <MainLayout>
                        <Suspense fallback={null}>
                            <Page />
                        </Suspense>
                    </MainLayout>
                }
            />
        ))}
        <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
);
