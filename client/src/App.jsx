import { Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "./layouts/AppLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import AuthPage from "./pages/AuthPage";
import BookingPage from "./pages/BookingPage";
import DashboardPage from "./pages/DashboardPage";
import HomePage from "./pages/HomePage";
import SearchResultsPage from "./pages/SearchResultsPage";
import TicketPage from "./pages/TicketPage";
import TrainDetailsPage from "./pages/TrainDetailsPage";

const App = () => (
  <Routes>
    <Route element={<AppLayout />}>
      <Route index element={<HomePage />} />
      <Route path="/search" element={<SearchResultsPage />} />
      <Route path="/trains/:id" element={<TrainDetailsPage />} />
      <Route path="/login" element={<AuthPage mode="login" />} />
      <Route path="/signup" element={<AuthPage mode="signup" />} />
      <Route path="/ticket" element={<ProtectedRoute />}>
        <Route index element={<TicketPage />} />
      </Route>
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/book/:id" element={<BookingPage />} />
      </Route>
      <Route path="*" element={<Navigate replace to="/" />} />
    </Route>
  </Routes>
);

export default App;
