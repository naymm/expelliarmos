import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useStore } from "@/store/useStore";

// Onboarding
import Register from "./pages/onboarding/Register";
import Trial from "./pages/onboarding/Trial";
import Plans from "./pages/onboarding/Plans";
import Profile from "./pages/onboarding/Profile";

// App Pages
import Dashboard from "./pages/Dashboard";
import Messages from "./pages/Messages";
import Groups from "./pages/Groups";
import Projects from "./pages/Projects";
import Connections from "./pages/Connections";
import Store from "./pages/Store";
import UserProfile from "./pages/Profile";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useStore();
  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }
  return <>{children}</>;
};

const App = () => {
  const { isAuthenticated } = useStore();

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Onboarding Routes */}
            <Route path="/" element={isAuthenticated ? <Navigate to="/dashboard" /> : <Register />} />
            <Route path="/onboarding/trial" element={<Trial />} />
            <Route path="/onboarding/plans" element={<Plans />} />
            <Route path="/onboarding/profile" element={<Profile />} />

            {/* Protected App Routes */}
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/messages" element={<ProtectedRoute><Messages /></ProtectedRoute>} />
            <Route path="/groups" element={<ProtectedRoute><Groups /></ProtectedRoute>} />
            <Route path="/projects" element={<ProtectedRoute><Projects /></ProtectedRoute>} />
            <Route path="/connections" element={<ProtectedRoute><Connections /></ProtectedRoute>} />
            <Route path="/store" element={<ProtectedRoute><Store /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><UserProfile /></ProtectedRoute>} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
