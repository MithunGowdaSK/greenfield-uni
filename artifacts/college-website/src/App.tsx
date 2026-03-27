import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

// Pages
import Home from "./pages/Home";
import Departments from "./pages/Departments";
import DepartmentDetail from "./pages/DepartmentDetail";
import Academics from "./pages/Academics";
import Admissions from "./pages/Admissions";
import Placements from "./pages/Placements";
import Research from "./pages/Research";
import CampusLife from "./pages/CampusLife";
import Alumni from "./pages/Alumni";
import Contact from "./pages/Contact";
import Apply from "./pages/Apply";


// AI Assistant
import AIChat from "@/components/assistant/AIChat";

const queryClient = new QueryClient();

// 🔁 ROUTES
function AppRouter() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/apply" component={Apply} />
      <Route path="/departments" component={Departments} />
      <Route path="/departments/:id" component={DepartmentDetail} />
      <Route path="/academics" component={Academics} />
      <Route path="/admissions" component={Admissions} />
      <Route path="/placements" component={Placements} />
      <Route path="/research" component={Research} />
      <Route path="/campus-life" component={CampusLife} />
      <Route path="/alumni" component={Alumni} />
      <Route path="/contact" component={Contact} />
      <Route component={NotFound} />
    </Switch>
  );
}

// 🚀 MAIN APP
function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          
          {/* 🌐 ROUTES */}
          <AppRouter />

          {/* 🤖 AI ASSISTANT (GLOBAL) */}
          <AIChat />

        </WouterRouter>

        {/* 🔔 TOASTS */}
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;