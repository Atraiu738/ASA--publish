import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { SUPPORTED_LANGUAGES, type PublishedSite } from "@shared/schema";
import { Code2, Search, ArrowLeft, ExternalLink, Eye, Clock, Plus, Smartphone, Globe } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

export default function Sites() {
  const [, navigate] = useLocation();
  const [search, setSearch] = useState("");

  const { data: sites, isLoading } = useQuery<PublishedSite[]>({
    queryKey: ["/api/sites"],
  });

  const filtered = sites?.filter(
    (s) =>
      s.siteName.toLowerCase().includes(search.toLowerCase()) ||
      s.domain.toLowerCase().includes(search.toLowerCase()) ||
      s.language.toLowerCase().includes(search.toLowerCase())
  );

  const getLangInfo = (langId: string) => SUPPORTED_LANGUAGES.find((l) => l.id === langId);

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        <div className="flex items-center justify-between gap-4 mb-8 flex-wrap">
          <div className="flex items-center gap-3">
            <Button data-testid="button-back-home-sites" variant="ghost" size="icon" onClick={() => navigate("/")}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold">Published Projects</h1>
              <p className="text-sm text-muted-foreground">
                {sites ? `${sites.length} projects published` : "Loading..."}
              </p>
            </div>
          </div>
          <Button data-testid="button-publish-new" onClick={() => navigate("/publish")}>
            <Plus className="h-4 w-4 mr-2" />
            Publish New
          </Button>
        </div>

        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            data-testid="input-search-sites"
            placeholder="Search by name, language..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>

        {isLoading && (
          <div className="grid md:grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <Card key={i}>
                <CardContent className="p-5">
                  <Skeleton className="h-5 w-40 mb-3" />
                  <Skeleton className="h-4 w-32 mb-2" />
                  <Skeleton className="h-4 w-full mb-4" />
                  <div className="flex gap-2">
                    <Skeleton className="h-8 w-24" />
                    <Skeleton className="h-8 w-24" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {!isLoading && filtered && filtered.length === 0 && (
          <div className="text-center py-20">
            <Code2 className="h-12 w-12 text-muted-foreground/30 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">
              {search ? "No projects match your search" : "No projects published yet"}
            </h3>
            <p className="text-muted-foreground text-sm mb-6">
              {search ? "Try a different search term." : "Be the first to publish!"}
            </p>
            {!search && (
              <Button data-testid="button-first-publish" onClick={() => navigate("/publish")}>
                <Plus className="h-4 w-4 mr-2" />
                Publish Your First Project
              </Button>
            )}
          </div>
        )}

        {!isLoading && filtered && filtered.length > 0 && (
          <div className="grid md:grid-cols-2 gap-4">
            {filtered.map((site, i) => {
              const langInfo = getLangInfo(site.language);
              return (
                <motion.div
                  key={site.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                >
                  <Card
                    className="hover-elevate cursor-pointer"
                    data-testid={`card-site-${site.id}`}
                    onClick={() => navigate(`/site/${site.id}`)}
                  >
                    <CardContent className="p-5">
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <h3 className="font-semibold text-base truncate">{site.siteName}</h3>
                        <div className="flex gap-1.5 shrink-0">
                          <Badge variant="outline" className="text-xs">
                            {langInfo?.icon} {langInfo?.label || site.language}
                          </Badge>
                          {site.publishTarget === "playstore" && (
                            <Badge variant="secondary" className="text-xs">
                              <Smartphone className="h-3 w-3 mr-1" />
                              Play Store
                            </Badge>
                          )}
                        </div>
                      </div>
                      {site.description && (
                        <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                          {site.description}
                        </p>
                      )}
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Eye className="h-3 w-3" />
                            {site.visits} views
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {new Date(site.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        {site.publishTarget === "web" && (
                          <Button
                            variant="ghost"
                            size="sm"
                            data-testid={`button-view-live-${site.id}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              window.open(`/site/live/${site.domain}`, "_blank");
                            }}
                          >
                            <ExternalLink className="h-3 w-3 mr-1" />
                            Live
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
