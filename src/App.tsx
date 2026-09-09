import { Suspense, lazy } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'

import SiteLayout from './components/site/SiteLayout'
import HomePage from './pages/site/HomePage'

/* Everything except the landing page is split out of the initial bundle.
   The marketing entry point is what most first visits load, and it should
   not carry the charting library or the authenticated product with it. */
const ServicesPage = lazy(() => import('./pages/site/ServicesPage'))
const HowItWorksPage = lazy(() => import('./pages/site/HowItWorksPage'))
const PricingPage = lazy(() => import('./pages/site/PricingPage'))
const TrustPage = lazy(() => import('./pages/site/TrustPage'))
const HelpersPage = lazy(() => import('./pages/site/HelpersPage'))
const InvestorsPage = lazy(() => import('./pages/site/InvestorsPage'))
const AboutPage = lazy(() => import('./pages/site/AboutPage'))
const ContactPage = lazy(() => import('./pages/site/ContactPage'))
const NotFoundPage = lazy(() => import('./pages/site/NotFoundPage'))

const LoginPage = lazy(() => import('./pages/auth/LoginPage'))
const RegisterPage = lazy(() => import('./pages/auth/RegisterPage'))

const AppShell = lazy(() => import('./components/app/AppShell'))
const DashboardPage = lazy(() => import('./pages/app/DashboardPage'))
const NewRequestPage = lazy(() => import('./pages/app/NewRequestPage'))
const RequestListPage = lazy(() => import('./pages/app/RequestListPage'))
const RequestDetailPage = lazy(() => import('./pages/app/RequestDetailPage'))
const EldersPage = lazy(() => import('./pages/app/EldersPage'))
const EmergencyPage = lazy(() => import('./pages/app/EmergencyPage'))
const NotificationsPage = lazy(() => import('./pages/app/NotificationsPage'))
const WalletPage = lazy(() => import('./pages/app/WalletPage'))
const ProfilePage = lazy(() => import('./pages/app/ProfilePage'))

import { useAuth } from './context/useAuth'
import type { UserRole } from './types/app'

function Splash({ message }: { message: string }) {
  return (
    <div className="grid min-h-screen place-items-center bg-cream px-6 text-center">
      <div>
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-teal-700">
          <svg viewBox="0 0 64 64" className="h-14 w-14" aria-hidden>
            <path
              d="M32 50.5S15.5 41.2 15.5 30.1c0-5.4 4.1-9.4 9.2-9.4 3.4 0 6 1.8 7.3 4.1 1.3-2.3 3.9-4.1 7.3-4.1 5.1 0 9.2 4 9.2 9.4C48.5 41.2 32 50.5 32 50.5Z"
              fill="#E8853A"
            />
          </svg>
        </span>
        <p className="mt-5 font-display text-[1.4rem] text-ink">{message}</p>
      </div>
    </div>
  )
}

/** Gate for everything under /app. */
function Protected({
  children,
  allow,
}: {
  children: React.ReactNode
  allow?: UserRole
}) {
  const { user, loading, role } = useAuth()

  if (loading || (user && !role)) {
    return <Splash message="Preparing your account…" />
  }
  if (!user) {
    return <Navigate to="/login" replace />
  }
  if (allow && role !== allow) {
    return <Navigate to="/app" replace />
  }
  return <>{children}</>
}

/** Keeps a signed-in user out of the login and register screens. */
function GuestOnly({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth()
  if (loading) return <Splash message="One moment…" />
  if (user) return <Navigate to="/app" replace />
  return <>{children}</>
}

export default function App() {
  return (
    <Suspense fallback={<Splash message="Loading…" />}>
      <Routes>
      {/* ------------------------------ marketing ------------------------- */}
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="services" element={<ServicesPage />} />
        <Route path="how-it-works" element={<HowItWorksPage />} />
        <Route path="pricing" element={<PricingPage />} />
        <Route path="trust" element={<TrustPage />} />
        <Route path="helpers" element={<HelpersPage />} />
        <Route path="partners" element={<Navigate to="/helpers" replace />} />
        <Route path="investors" element={<InvestorsPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      {/* --------------------------------- auth --------------------------- */}
      <Route
        path="/login"
        element={
          <GuestOnly>
            <LoginPage />
          </GuestOnly>
        }
      />
      <Route
        path="/register"
        element={
          <GuestOnly>
            <RegisterPage />
          </GuestOnly>
        }
      />

      {/* ------------------------------ product --------------------------- */}
      <Route
        path="/app"
        element={
          <Protected>
            <AppShell />
          </Protected>
        }
      >
        <Route index element={<DashboardPage />} />

        {/* family */}
        <Route
          path="requests/new"
          element={
            <Protected allow="family_member">
              <NewRequestPage />
            </Protected>
          }
        />
        <Route
          path="requests"
          element={
            <Protected allow="family_member">
              <RequestListPage mode="family" />
            </Protected>
          }
        />
        <Route
          path="elders"
          element={
            <Protected allow="family_member">
              <EldersPage />
            </Protected>
          }
        />
        <Route
          path="wallet"
          element={
            <Protected allow="family_member">
              <WalletPage mode="family" />
            </Protected>
          }
        />

        {/* helper */}
        <Route
          path="available"
          element={
            <Protected allow="helper">
              <RequestListPage mode="available" />
            </Protected>
          }
        />
        <Route
          path="assigned"
          element={
            <Protected allow="helper">
              <RequestListPage mode="assigned" />
            </Protected>
          }
        />
        <Route
          path="completed"
          element={
            <Protected allow="helper">
              <RequestListPage mode="completed" />
            </Protected>
          }
        />
        <Route
          path="earnings"
          element={
            <Protected allow="helper">
              <WalletPage mode="helper" />
            </Protected>
          }
        />

        {/* shared */}
        <Route path="requests/:id" element={<RequestDetailPage />} />
        <Route path="emergency" element={<EmergencyPage />} />
        <Route path="notifications" element={<NotificationsPage />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route path="*" element={<Navigate to="/app" replace />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
