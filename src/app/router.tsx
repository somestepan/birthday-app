import { AnimatePresence } from 'framer-motion';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ROUTES } from '@/shared/config/routes';
import { PageTransition } from '@/shared/ui';
import { WelcomePage } from '@/pages/WelcomePage';
import { QuizPage } from '@/pages/QuizPage';
import { MemoriesPage } from '@/pages/MemoriesPage';
import { GamePage } from '@/pages/GamePage';
import { CongratulationsPage } from '@/pages/CongratulationsPage';
import { GiftPage } from '@/pages/GiftPage';

/**
 * Routes for the celebration flow. `AnimatePresence` keyed on the pathname
 * gives each page a smooth enter/exit transition (disabled automatically when
 * the user reduces motion, via PageTransition).
 */
export function AppRouter() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path={ROUTES.welcome}
          element={
            <PageTransition>
              <WelcomePage />
            </PageTransition>
          }
        />
        <Route
          path={ROUTES.quiz}
          element={
            <PageTransition>
              <QuizPage />
            </PageTransition>
          }
        />
        <Route
          path={ROUTES.memories}
          element={
            <PageTransition>
              <MemoriesPage />
            </PageTransition>
          }
        />
        <Route
          path={ROUTES.game}
          element={
            <PageTransition>
              <GamePage />
            </PageTransition>
          }
        />
        <Route
          path={ROUTES.wish}
          element={
            <PageTransition>
              <CongratulationsPage />
            </PageTransition>
          }
        />
        <Route
          path={ROUTES.gift}
          element={
            <PageTransition>
              <GiftPage />
            </PageTransition>
          }
        />
        <Route path="*" element={<Navigate to={ROUTES.welcome} replace />} />
      </Routes>
    </AnimatePresence>
  );
}
