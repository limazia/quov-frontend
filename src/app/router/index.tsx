import { createBrowserRouter } from "react-router-dom";

import { AppLayout, AuthLayout, PublicLayout } from "@/app/layouts";

import {
  DashboardPage,
  ForgotPage,
  HelpPage,
  HistoryPage,
  LandingPage,
  LegalPage,
  LoginPage,
  NotFoundPage,
  OnboardingPage,
  PublicPayPage,
  ReceiptPage,
  RegisterPage,
  SendPage,
  SettingsPage,
  WalletPage,
  WithdrawPage,
} from "@/features";

export const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    errorElement: <NotFoundPage />,
    children: [
      { index: true, element: <LandingPage /> },
      { path: "terms", element: <LegalPage kind="terms" /> },
      { path: "privacy", element: <LegalPage kind="privacy" /> },
      { path: "help", element: <HelpPage /> },
      { path: "p/:alias", element: <PublicPayPage /> },
    ],
  },
  {
    element: <AuthLayout />,
    errorElement: <NotFoundPage />,
    children: [
      { path: "/login", element: <LoginPage /> },
      { path: "/register", element: <RegisterPage /> },
      { path: "/forgot-password", element: <ForgotPage /> },
    ],
  },
  {
    path: "/app",
    element: <AppLayout />,
    errorElement: <NotFoundPage />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: "send", element: <SendPage /> },
      { path: "withdraw", element: <WithdrawPage /> },
      { path: "wallet", element: <WalletPage /> },
      { path: "history", element: <HistoryPage /> },
      { path: "receipt/:id", element: <ReceiptPage /> },
      { path: "settings", element: <SettingsPage /> },
      { path: "onboarding", element: <OnboardingPage /> },

      { path: "terms", element: <LegalPage kind="terms" /> },
      { path: "privacy", element: <LegalPage kind="privacy" /> },
      { path: "help", element: <HelpPage /> },
    ],
  },
]);
