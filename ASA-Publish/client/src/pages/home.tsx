import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { SUPPORTED_LANGUAGES } from "@shared/schema";
import {
  Globe, Zap, Shield, ArrowRight, Code2,
  Smartphone, Play, Layers, Upload,
} from "lucide-react";
import { motion } from "framer-motion";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

export default function Home() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen">
      <section className="relative py-24 md:py-36 overflow-visible">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent pointer-events-none" />
        <div className="absolute top-20 left-1/4 w-72 h-72 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-40 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div {...fadeUp} className="text-center max-w-4xl mx-auto">
            <Badge variant="secondary" className="mb-6 text-sm px-4 py-1.5">
              16+ Languages Supported — Free — No login required
            </Badge>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
              Publish Code{" "}
              <span className="text-primary">Anywhere</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-4">
              Paste your code in any language, publish to the web or directly to the{" "}
              <span className="font-semibold text-foreground">Google Play Store</span>.
            </p>
            <p className="text-base text-muted-foreground mb-10">
              HTML, Python, JavaScript, Swift, Kotlin, Dart, and more.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center mb-10">
              <Button
                data-testid="button-publish-web"
                size="lg"
                onClick={() => navigate("/publish")}
                className="h-12 px-8 gap-2"
              >
                <Globe className="h-5 w-5" />
                Publish to Web
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                data-testid="button-publish-playstore"
                size="lg"
                variant="outline"
                onClick={() => navigate("/publish")}
                className="h-12 px-8 gap-2"
              >
                <Play className="h-5 w-5" />
                Publish to Play Store
              </Button>
            </div>

            <div className="flex flex-wrap justify-center gap-2 max-w-xl mx-auto">
              {SUPPORTED_LANGUAGES.slice(0, 10).map((lang) => (
                <Badge
                  key={lang.id}
                  variant="outline"
                  className="text-sm px-3 py-1"
                  data-testid={`badge-lang-${lang.id}`}
                >
                  {lang.icon} {lang.label}
                </Badge>
              ))}
              <Badge variant="outline" className="text-sm px-3 py-1">
                +{SUPPORTED_LANGUAGES.length - 10} more
              </Badge>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Everything You Need to Ship
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              From code to production — web or Play Store — in seconds.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              {
                icon: Layers,
                title: "16+ Languages",
                description: "HTML, CSS, JavaScript, Python, Swift, Kotlin, Dart, Go, Rust, Ruby, PHP, C++, C#, Java, TypeScript, and React.",
              },
              {
                icon: Upload,
                title: "Paste or Upload Code",
                description: "Paste your code directly or upload a file. Supports all major programming languages out of the box.",
              },
              {
                icon: Smartphone,
                title: "Play Store Publishing",
                description: "Publish your app directly to the Google Play Store. Set your package name, category, and submit.",
              },
              {
                icon: Globe,
                title: "Web Hosting",
                description: "HTML projects go live instantly as websites. Other languages are displayed with syntax highlighting.",
              },
              {
                icon: Zap,
                title: "Instant Publishing",
                description: "Your code goes live in seconds. No build steps, no deployment config. Just paste and publish.",
              },
              {
                icon: Shield,
                title: "No Login Required",
                description: "Start publishing immediately. No accounts, no passwords, no hassle. Completely free.",
              },
            ].map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <Card className="h-full hover-elevate">
                  <CardContent className="p-6">
                    <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center mb-4">
                      <feature.icon className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-card/50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              How It Works
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Three steps from code to published.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                step: "01",
                title: "Set Up Your Project",
                description: "Pick a name, choose your language, and select where to publish — Web or Play Store.",
              },
              {
                step: "02",
                title: "Paste or Upload Code",
                description: "Paste your code directly or upload a file. Supports 16+ programming languages.",
              },
              {
                step: "03",
                title: "Publish",
                description: "Hit publish and your code goes live on the web or gets submitted to the Google Play Store.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.15 }}
                className="text-center"
              >
                <div className="text-5xl font-bold text-primary/20 mb-4">{item.step}</div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-2xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Publish?
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Publish your code to the web or Play Store in under a minute. Free, no account needed.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                data-testid="button-get-started"
                size="lg"
                onClick={() => navigate("/publish")}
                className="h-12 px-10 text-base"
              >
                Get Started Free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                data-testid="button-browse-cta"
                size="lg"
                variant="outline"
                onClick={() => navigate("/sites")}
                className="h-12 px-10 text-base"
              >
                Browse Projects
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="border-t py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Code2 className="h-5 w-5 text-primary" />
              <span className="font-bold text-lg">ASApublish</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Publish code to the web or Play Store. Free, forever.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
