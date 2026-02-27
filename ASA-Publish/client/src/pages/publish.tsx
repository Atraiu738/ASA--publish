import { useState } from "react";
import { useLocation } from "wouter";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { SUPPORTED_LANGUAGES, PUBLISH_TARGETS, type InsertSite, type PublishedSite } from "@shared/schema";
import {
  Globe, Search, Check, X, ArrowRight, ArrowLeft, Loader2,
  ExternalLink, Sparkles, Copy, Code2, Smartphone,
  Play, Package, Upload,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type Step = "setup" | "code" | "published";

const PLAY_STORE_CATEGORIES = [
  "Art & Design", "Auto & Vehicles", "Beauty", "Books & Reference",
  "Business", "Comics", "Communication", "Dating", "Education",
  "Entertainment", "Events", "Finance", "Food & Drink", "Games",
  "Health & Fitness", "House & Home", "Libraries & Demo", "Lifestyle",
  "Maps & Navigation", "Medical", "Music & Audio", "News & Magazines",
  "Parenting", "Personalization", "Photography", "Productivity",
  "Shopping", "Social", "Sports", "Tools", "Travel & Local",
  "Video Players & Editors", "Weather",
];

export default function Publish() {
  const [step, setStep] = useState<Step>("setup");
  const [projectName, setProjectName] = useState("");
  const [siteName, setSiteName] = useState("");
  const [description, setDescription] = useState("");
  const [language, setLanguage] = useState("html");
  const [publishTarget, setPublishTarget] = useState("web");
  const [codeContent, setCodeContent] = useState("");
  const [siteUrl, setSiteUrl] = useState("");
  const [packageName, setPackageName] = useState("");
  const [appCategory, setAppCategory] = useState("");
  const [nameAvailable, setNameAvailable] = useState<boolean | null>(null);
  const [checkingName, setCheckingName] = useState(false);
  const [publishedSite, setPublishedSite] = useState<PublishedSite | null>(null);

  const { toast } = useToast();
  const [, navigate] = useLocation();

  const cleanName = projectName.trim().toLowerCase().replace(/[^a-z0-9._-]/g, "");
  const isValidName = /^[a-z0-9]([a-z0-9._-]*[a-z0-9])?$/.test(cleanName) && cleanName.length >= 1;

  const checkNameMutation = useMutation({
    mutationFn: async () => {
      setCheckingName(true);
      const res = await apiRequest("POST", "/api/names/check", { name: cleanName });
      return res.json();
    },
    onSuccess: (data: { available: boolean }) => {
      setNameAvailable(data.available);
      setCheckingName(false);
    },
    onError: () => {
      setCheckingName(false);
      toast({ title: "Error checking name", variant: "destructive" });
    },
  });

  const publishMutation = useMutation({
    mutationFn: async () => {
      const payload: InsertSite = {
        siteName,
        domain: cleanName,
        tld: publishTarget === "playstore" ? "playstore" : "web",
        fullDomain: cleanName,
        description: description || null,
        htmlContent: codeContent || null,
        siteUrl: siteUrl || null,
        language,
        publishTarget,
        packageName: packageName || null,
        appCategory: appCategory || null,
      };
      const res = await apiRequest("POST", "/api/sites", payload);
      return res.json();
    },
    onSuccess: (data: PublishedSite) => {
      setPublishedSite(data);
      setStep("published");
      queryClient.invalidateQueries({ queryKey: ["/api/sites"] });
      toast({ title: publishTarget === "playstore" ? "App submitted to Play Store!" : "Project published!" });
    },
    onError: (err: Error) => {
      toast({ title: "Failed to publish", description: err.message, variant: "destructive" });
    },
  });

  const handleCheckName = () => {
    if (!isValidName) {
      toast({ title: "Enter a valid project name", variant: "destructive" });
      return;
    }
    setNameAvailable(null);
    checkNameMutation.mutate();
  };

  const handlePublish = () => {
    if (!siteName.trim()) {
      toast({ title: "Enter a project name", variant: "destructive" });
      return;
    }
    if (!codeContent.trim() && !siteUrl.trim()) {
      toast({ title: "Add your code or a URL", variant: "destructive" });
      return;
    }
    if (publishTarget === "playstore" && !packageName.trim()) {
      toast({ title: "Enter a package name for Play Store", variant: "destructive" });
      return;
    }
    publishMutation.mutate();
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      setCodeContent(content);
      toast({ title: `Loaded ${file.name}` });
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  const selectedLang = SUPPORTED_LANGUAGES.find((l) => l.id === language);

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="flex items-center gap-3 mb-8">
          <Button data-testid="button-back-home" variant="ghost" size="icon" onClick={() => navigate("/")}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold">Publish Your Code</h1>
            <p className="text-sm text-muted-foreground">
              {step === "setup" ? "Set up your project" : step === "code" ? "Add your code" : "Published!"}
            </p>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {step === "setup" && (
            <motion.div key="setup" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Package className="h-5 w-5 text-primary" />
                      Project Setup
                    </CardTitle>
                    <CardDescription>Configure your project details</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-5">
                    <div>
                      <Label className="mb-2 block text-sm">Project Name</Label>
                      <Input
                        data-testid="input-site-name"
                        placeholder="My Awesome App"
                        value={siteName}
                        onChange={(e) => setSiteName(e.target.value)}
                      />
                    </div>

                    <div>
                      <Label className="mb-2 block text-sm">Unique ID (for URL)</Label>
                      <div className="flex gap-2">
                        <Input
                          data-testid="input-project-name"
                          placeholder="my-awesome-app"
                          value={projectName}
                          onChange={(e) => {
                            setProjectName(e.target.value.replace(/[^a-zA-Z0-9._-]/g, "").toLowerCase());
                            setNameAvailable(null);
                          }}
                          onKeyDown={(e) => e.key === "Enter" && handleCheckName()}
                          className="font-mono"
                        />
                        <Button
                          data-testid="button-check-name"
                          variant="secondary"
                          onClick={handleCheckName}
                          disabled={!isValidName || checkingName}
                        >
                          {checkingName ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
                        </Button>
                      </div>
                      {nameAvailable === true && (
                        <p className="text-sm text-green-600 dark:text-green-400 mt-1 flex items-center gap-1">
                          <Check className="h-3 w-3" /> Available
                        </p>
                      )}
                      {nameAvailable === false && (
                        <p className="text-sm text-red-600 dark:text-red-400 mt-1 flex items-center gap-1">
                          <X className="h-3 w-3" /> Already taken
                        </p>
                      )}
                    </div>

                    <div>
                      <Label className="mb-2 block text-sm">Description (optional)</Label>
                      <Input
                        data-testid="input-description"
                        placeholder="A brief description of your project"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                      />
                    </div>

                    <div>
                      <Label className="mb-2 block text-sm">Programming Language</Label>
                      <Select value={language} onValueChange={setLanguage}>
                        <SelectTrigger data-testid="select-language">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {SUPPORTED_LANGUAGES.map((lang) => (
                            <SelectItem key={lang.id} value={lang.id}>
                              <span className="flex items-center gap-2">
                                <span>{lang.icon}</span>
                                <span>{lang.label}</span>
                              </span>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label className="mb-2 block text-sm">Publish To</Label>
                      <div className="grid grid-cols-2 gap-3">
                        {PUBLISH_TARGETS.map((target) => (
                          <Card
                            key={target.id}
                            data-testid={`card-target-${target.id}`}
                            className={`cursor-pointer transition-all ${
                              publishTarget === target.id
                                ? "border-primary ring-2 ring-primary/20"
                                : "hover:border-muted-foreground/30"
                            }`}
                            onClick={() => setPublishTarget(target.id)}
                          >
                            <CardContent className="p-4 flex items-center gap-3">
                              {target.id === "web" ? (
                                <Globe className="h-6 w-6 text-primary shrink-0" />
                              ) : (
                                <Smartphone className="h-6 w-6 text-primary shrink-0" />
                              )}
                              <div>
                                <p className="font-semibold text-sm">{target.label}</p>
                                <p className="text-xs text-muted-foreground">{target.description}</p>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>

                    {publishTarget === "playstore" && (
                      <div className="space-y-4 p-4 rounded-md bg-muted/50 border">
                        <div className="flex items-center gap-2 mb-2">
                          <Smartphone className="h-4 w-4 text-primary" />
                          <span className="font-semibold text-sm">Play Store Details</span>
                        </div>
                        <div>
                          <Label className="mb-2 block text-sm">Package Name</Label>
                          <Input
                            data-testid="input-package-name"
                            placeholder="com.example.myapp"
                            value={packageName}
                            onChange={(e) => setPackageName(e.target.value)}
                            className="font-mono"
                          />
                          <p className="text-xs text-muted-foreground mt-1">e.g. com.company.appname</p>
                        </div>
                        <div>
                          <Label className="mb-2 block text-sm">App Category</Label>
                          <Select value={appCategory} onValueChange={setAppCategory}>
                            <SelectTrigger data-testid="select-category">
                              <SelectValue placeholder="Select category" />
                            </SelectTrigger>
                            <SelectContent>
                              {PLAY_STORE_CATEGORIES.map((cat) => (
                                <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    )}

                    <Button
                      data-testid="button-next-code"
                      onClick={() => setStep("code")}
                      disabled={!isValidName || nameAvailable !== true || !siteName.trim()}
                      className="w-full"
                    >
                      Next: Add Your Code
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          )}

          {step === "code" && (
            <motion.div key="code" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Code2 className="h-5 w-5 text-primary" />
                    Your {selectedLang?.label} Code
                  </CardTitle>
                  <CardDescription>
                    Paste your code below or upload a file
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-5">
                  <div className="flex items-center gap-2 p-3 rounded-md bg-muted/50">
                    <span className="text-lg">{selectedLang?.icon}</span>
                    <span className="font-semibold text-sm">{selectedLang?.label}</span>
                    <Badge variant="outline" className="ml-auto font-mono text-xs">
                      {publishTarget === "playstore" ? "Play Store" : "Web"}
                    </Badge>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <Label className="text-sm">Code</Label>
                      <label htmlFor="file-upload" className="cursor-pointer">
                        <input
                          id="file-upload"
                          type="file"
                          accept=".html,.css,.js,.ts,.py,.java,.kt,.swift,.dart,.go,.rs,.rb,.php,.cpp,.cs,.jsx,.tsx,.txt"
                          className="hidden"
                          onChange={handleFileUpload}
                          data-testid="input-file-upload"
                        />
                        <Button variant="outline" size="sm" asChild>
                          <span>
                            <Upload className="h-3 w-3 mr-1" />
                            Upload File
                          </span>
                        </Button>
                      </label>
                    </div>
                    <Textarea
                      data-testid="textarea-code"
                      placeholder={`// Paste your ${selectedLang?.label} code here...`}
                      value={codeContent}
                      onChange={(e) => setCodeContent(e.target.value)}
                      className="min-h-[400px] font-mono text-sm leading-relaxed"
                    />
                    {codeContent && (
                      <p className="text-xs text-muted-foreground mt-1">
                        {codeContent.split("\n").length} lines
                      </p>
                    )}
                  </div>

                  {language === "html" && (
                    <div>
                      <Label className="mb-2 block text-sm text-muted-foreground">
                        Or provide a website URL instead
                      </Label>
                      <Input
                        data-testid="input-site-url"
                        placeholder="https://example.com"
                        value={siteUrl}
                        onChange={(e) => setSiteUrl(e.target.value)}
                      />
                    </div>
                  )}

                  {language === "html" && codeContent && (
                    <div>
                      <Label className="mb-2 block text-sm">Preview</Label>
                      <div className="border rounded-md overflow-hidden bg-white">
                        <iframe
                          data-testid="iframe-preview"
                          srcDoc={codeContent}
                          className="w-full h-48"
                          title="HTML Preview"
                          sandbox="allow-scripts"
                        />
                      </div>
                    </div>
                  )}

                  <div className="flex gap-3">
                    <Button
                      data-testid="button-back-setup"
                      variant="secondary"
                      onClick={() => setStep("setup")}
                      className="flex-1"
                    >
                      <ArrowLeft className="h-4 w-4 mr-2" />
                      Back
                    </Button>
                    <Button
                      data-testid="button-publish"
                      onClick={handlePublish}
                      disabled={publishMutation.isPending}
                      className="flex-1"
                    >
                      {publishMutation.isPending ? (
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      ) : publishTarget === "playstore" ? (
                        <Play className="h-4 w-4 mr-2" />
                      ) : (
                        <Sparkles className="h-4 w-4 mr-2" />
                      )}
                      {publishTarget === "playstore" ? "Publish to Play Store" : "Publish to Web"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {step === "published" && publishedSite && (
            <motion.div key="published" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }}>
              <Card>
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 rounded-full bg-green-500/10 dark:bg-green-500/20 flex items-center justify-center mx-auto mb-6">
                    <Check className="h-8 w-8 text-green-600 dark:text-green-400" />
                  </div>
                  <h2 className="text-2xl font-bold mb-2">
                    {publishedSite.publishTarget === "playstore"
                      ? "Submitted to Play Store!"
                      : "Your Project is Live!"}
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    {publishedSite.siteName} has been {publishedSite.publishTarget === "playstore" ? "submitted for review" : "published"} successfully.
                  </p>

                  {publishedSite.publishTarget === "web" && (
                    <div className="bg-muted/50 rounded-md p-4 mb-6 flex items-center justify-center gap-3">
                      <Globe className="h-5 w-5 text-primary shrink-0" />
                      <span className="font-mono text-sm" data-testid="text-published-domain">{publishedSite.domain}</span>
                      <Button
                        variant="ghost"
                        size="icon"
                        data-testid="button-copy-published-link"
                        onClick={() => {
                          navigator.clipboard.writeText(`${window.location.origin}/site/live/${publishedSite.domain}`);
                          toast({ title: "Copied!" });
                        }}
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                    </div>
                  )}

                  {publishedSite.publishTarget === "playstore" && (
                    <div className="bg-muted/50 rounded-md p-4 mb-6">
                      <div className="flex items-center justify-center gap-2 mb-2">
                        <Smartphone className="h-5 w-5 text-primary" />
                        <span className="font-semibold">Play Store Submission</span>
                      </div>
                      {publishedSite.packageName && (
                        <p className="font-mono text-sm text-muted-foreground">{publishedSite.packageName}</p>
                      )}
                      <p className="text-xs text-muted-foreground mt-1">Status: Under review</p>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    {publishedSite.publishTarget === "web" && (
                      <Button
                        data-testid="button-view-published-live"
                        onClick={() => window.open(`/site/live/${publishedSite.domain}`, "_blank")}
                      >
                        <ExternalLink className="h-4 w-4 mr-2" />
                        View Live
                      </Button>
                    )}
                    <Button
                      data-testid="button-view-project-detail"
                      variant="outline"
                      onClick={() => navigate(`/site/${publishedSite.id}`)}
                    >
                      View Project Details
                    </Button>
                    <Button
                      data-testid="button-publish-another"
                      variant="secondary"
                      onClick={() => {
                        setStep("setup");
                        setProjectName("");
                        setSiteName("");
                        setDescription("");
                        setCodeContent("");
                        setSiteUrl("");
                        setPackageName("");
                        setAppCategory("");
                        setNameAvailable(null);
                        setPublishedSite(null);
                      }}
                    >
                      Publish Another
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
