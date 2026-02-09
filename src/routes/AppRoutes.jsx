import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { lazy, Suspense } from "react";

import PrivateRoute from "./PrivateRoute";
import MainLayout from "../components/layouts/MainLayout";
import { ProgressSpinner } from "../components/ui/primereact";

// Lazy Pages
const Login = lazy(() => import("../pages/auth/Login"));
const DashBoard = lazy(() => import("../pages/dashboard/Dashboard"));

const GoldEtf = lazy(() => import("../pages/commodities/goldbees/GoldEtf"));
const SilverEtf = lazy(() => import("../pages/commodities/silverbees/SilverEtf"));

const MutualFund = lazy(() => import("../pages/mutualFund/MutualFund"));

const EquityStock = lazy(() => import("../pages/stock/equityStocks/EquityStock"));
const BankStock = lazy(() => import("../pages/stock/bankStocks/BankStock"));

const BankFd = lazy(() => import("../pages/debtFund/bank/bankFd/BankFd"));
const BankRd = lazy(() => import("../pages/debtFund/bank/bankRd/BankRd"));

const PostOfficeRd = lazy(() => import("../pages/debtFund/postoffice/rd/PostofficeRd"));
const PostOfficeSms = lazy(() => import("../pages/debtFund/postoffice/sms/Sms"));

const Ppf = lazy(() => import("../pages/debtFund/ppf/Ppf"));

const Profit = lazy(() => import("../pages/report/profit/profit"));
const Loss = lazy(() => import("../pages/report/loss/loss"));

const NoPage = lazy(() => import("../pages/noPage"));

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Suspense
        fallback={
          <div className="loader">
            <ProgressSpinner />
          </div>
        }
      >
        <Routes>

          {/* 🔓 Public Route */}
          <Route path="/login" element={<Login />} />

          {/* 🔐 Private Routes */}
          <Route
            element={
              <PrivateRoute>
                <MainLayout />
              </PrivateRoute>
            }
          >
            <Route path="/dashboard" element={<DashBoard />} />

            <Route path="/commodities/gold-etf" element={<GoldEtf />} />
            <Route path="/commodities/silver-etf" element={<SilverEtf />} />

            <Route path="/mutual-funds" element={<MutualFund />} />

            <Route path="/stocks/equity" element={<EquityStock />} />
            <Route path="/stocks/bank" element={<BankStock />} />

            <Route path="/debt-fund/bank/fd" element={<BankFd />} />
            <Route path="/debt-fund/bank/rd" element={<BankRd />} />

            <Route path="/debt-fund/postoffice/rd" element={<PostOfficeRd />} />
            <Route path="/debt-fund/postoffice/sms" element={<PostOfficeSms />} />

            <Route path="/debt-fund/ppf" element={<Ppf />} />

            <Route path="/report/profit" element={<Profit />} />
            <Route path="/report/loss" element={<Loss />} />

            {/* ✅ Private 404 */}
            <Route path="*" element={<NoPage />} />
          </Route>

          {/* 🔁 Public fallback → redirect to login */}
          <Route path="*" element={<Navigate to="/login" replace />} />

        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};

export default AppRoutes;
