import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState, createContext, useContext } from "react";

// Pages
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import DoctorDashboard from "./pages/DoctorDashboard";
import PatientDashboard from "./pages/PatientDashboard";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

// Auth Context for role management
interface AuthContextType {
  user: { role: 'doctor' | 'patient' | null; name?: string } | null;
  login: (role: 'doctor' | 'patient', name: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

const App = () => {
  const [user, setUser] = useState<{ role: 'doctor' | 'patient' | null; name?: string } | null>(null);

  const login = (role: 'doctor' | 'patient', name: string) => {
    setUser({ role, name });
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AuthContext.Provider value={{ user, login, logout }}>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route 
                path="/doctor-dashboard/*" 
                element={
                  user?.role === 'doctor' ? <DoctorDashboard /> : <Navigate to="/login" />
                } 
              />
              <Route 
                path="/patient-dashboard/*" 
                element={
                  user?.role === 'patient' ? <PatientDashboard /> : <Navigate to="/login" />
                } 
              />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </AuthContext.Provider>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
