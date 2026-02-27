import { useQuery } from "@tanstack/react-query";
import { useRoute, useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { SUPPORTED_LANGUAGES, type PublishedSite } from "@shared/schema";
import {
  ArrowLeft, Copy, ExternalLink, Eye, Clock, Code2,
  Link2, FileText, Globe, Smartphone, Package,
} from "lucide-react";
import { motion } from "framer-motion";

export default function SiteDetail() {
  const [, params] = useRoute("/site/:id");
  const [, navigate] = useLocation();
  const { toast } = useToast();

  const { data: site, isLoading } = useQuery<PublishedSite>({
    queryKey: ["/api/sites", params?.id],
    enabled: !!params?.id,
  });

  const langInfo = site ? SUPPORTED_LANGUAGES.find((l) => l.id === site.language) : null;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8 max-w-3xl">
          <Skeleton className="h-8 w-48 mb-4" />
          <Skeleton className="h-4 w-32 mb-8" />
          <Card>
            <CardContent className="p-6">
              <Skeleton className="h-6 w-64 mb-4" />
              <Skeleton className="h-4 w-full mb-2" />
              <Skeleton className="h-4 w-3/4 mb-6" />
              <Skeleton className="h-40 w-full" />
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (!site) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Code2 className="h-12 w-12 text-muted-foreground/30 mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2">Project Not Found</h2>
          <p className="text-muted-foreground mb-4">This project doesn't exist or has been removed.</p>
          <Button onClick={() => navigate("/sites")}>Browse Projects</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <div className="flex items-center gap-3 mb-8">
          <Button data-testid="button-back-sites" variant="ghost" size="icon" onClick={() => navigate("/sites")}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div className="flex-1 min-w-0">
            <h1 className="text-2xl font-bold truncate">{site.siteName}</h1>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant="outline" className="text-xs">
                {langInfo?.icon} {langInfo?.label || site.language}
              </Badge>
              <Badge variant={site.publishTarget === "playstore" ? "secondary" : "default"} className="text-xs">
                {site.publishTarget === "playstore" ? (
                  <><Smartphone className="h-3 w-3 mr-1" /> Play Store</>
                ) : (
                  <><Globe className="h-3 w-3 mr-1" /> Web</>
                )}
              </Badge>
            </div>
          </div>
          <Badge
            variant={site.status === "active" ? "default" : "secondary"}
            className={site.status === "active" ? "bg-green-600 dark:bg-green-700" : ""}
          >
            {site.status}
          </Badge>
        </div>

        <div className="space-y-6">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Package className="h-4 w-4 text-primary" />
                  Project Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {site.publishTarget === "web" && (
                  <>
                    <div className="bg-muted/50 rounded-md p-4 flex items-center gap-3">
                      <Globe className="h-5 w-5 text-primary shrink-0" />
                      <span className="font-mono text-lg flex-1" data-testid="text-site-name">{site.domain}</span>
                      <Button
                        variant="ghost"
                        size="icon"
                        data-testid="button-copy-link"
                        onClick={() => {
                          navigator.clipboard.writeText(`${window.location.origin}/site/live/${site.domain}`);
                          toast({ title: "Copied!" });
                        }}
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                    </div>
                    <Button
                      data-testid="button-view-live-site"
                      className="w-full"
                      onClick={() => window.open(`/site/live/${site.domain}`, "_blank")}
                    >
                      <ExternalLink className="h-4 w-4 mr-2" />
                      View Live
                    </Button>
                  </>
                )}

                {site.publishTarget === "playstore" && (
                  <div className="bg-muted/50 rounded-md p-4 space-y-2">
                    <div className="flex items-center gap-2">
                      <Smartphone className="h-5 w-5 text-primary" />
                      <span className="font-semibold">Play Store Submission</span>
                    </div>
                    {site.packageName && (
                      <p className="text-sm font-mono text-muted-foreground">{site.packageName}</p>
                    )}
                    {site.appCategory && (
                      <Badge variant="secondary">{site.appCategory}</Badge>
                    )}
                    <p className="text-xs text-muted-foreground">Status: Under review</p>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2">
                    <Eye className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">Views</p>
                      <p className="font-semibold">{site.visits.toLocaleString()}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">Published</p>
                      <p className="font-semibold">{new Date(site.createdAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {site.description && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.1 }}>
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <FileText className="h-4 w-4 text-primary" />
                    Description
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{site.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {site.siteUrl && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.15 }}>
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Link2 className="h-4 w-4 text-primary" />
                    Source URL
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 bg-muted/50 rounded-md p-3">
                    <span className="font-mono text-sm flex-1 truncate">{site.siteUrl}</span>
                    <Button variant="ghost" size="icon" data-testid="button-open-source-url" onClick={() => window.open(site.siteUrl!, "_blank")}>
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {site.htmlContent && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.2 }}>
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between gap-2">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Code2 className="h-4 w-4 text-primary" />
                      {langInfo?.label || site.language} Code
                    </CardTitle>
                    <Button
                      variant="secondary"
                      size="sm"
                      data-testid="button-copy-code"
                      onClick={() => {
                        navigator.clipboard.writeText(site.htmlContent!);
                        toast({ title: "Code copied!" });
                      }}
                    >
                      <Copy className="h-3 w-3 mr-1" />
                      Copy
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  {(site.language === "html" || site.language === "react") && (
                    <div className="relative rounded-md border bg-background mb-4">
                      <iframe
                        data-testid="iframe-preview"
                        srcDoc={site.htmlContent}
                        className="w-full h-64 rounded-md"
                        title="Preview"
                        sandbox="allow-scripts"
                      />
                    </div>
                  )}
                  <pre className="p-4 rounded-md bg-muted/50 text-xs font-mono overflow-x-auto max-h-64 overflow-y-auto leading-relaxed">
                    {site.htmlContent}
                  </pre>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
