import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider, useTheme } from "@/components/theme-provider";
import { Button } from "@/components/ui/button";
import { Code2, Moon, Sun } from "lucide-react";
import { Link } from "wouter";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Publish from "@/pages/publish";
import Sites from "@/pages/sites";
import SiteDetail from "@/pages/site-detail";

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      data-testid="button-theme-toggle"
    >
      {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </Button>
  );
}

function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto px-4 h-14 flex items-center justify-between gap-4">
        <Link href="/" data-testid="link-home">
          <div className="flex items-center gap-2 cursor-pointer">
            <Code2 className="h-5 w-5 text-primary" />
            <span className="font-bold text-lg tracking-tight">ASApublish</span>
          </div>
        </Link>
        <nav className="flex items-center gap-1">
          <Link href="/sites">
            <Button variant="ghost" size="sm" data-testid="link-browse-sites">
              Browse
            </Button>
          </Link>
          <Link href="/publish">
            <Button size="sm" data-testid="link-publish">
              Publish
            </Button>
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/publish" component={Publish} />
      <Route path="/sites" component={Sites} />
      <Route path="/site/:id" component={SiteDetail} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Navbar />
          <Toaster />
          <Router />
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
