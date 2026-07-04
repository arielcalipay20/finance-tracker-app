import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./pages/Login/LoginPage";
import TransactionPage from "./pages/Transaction/TransactionPage";
import CategoryPage from "./pages/Category/CategoryPage";
import BudgetPage from "./pages/Budget/BudgetPage";
import DashboardPage from "./pages/Dashboard/DashboardPage";
import RegistrationPage from "./pages/Registration/RegistrationPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegistrationPage />} />
        <Route path="/transactions" element={<TransactionPage />} />
        <Route path="/categories" element={<CategoryPage />} />
        <Route path="/budgets" element={<BudgetPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/" element={<Navigate to="/dashboard" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
