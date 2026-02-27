import { storage } from "./storage";
import { log } from "./index";

export async function seedDatabase() {
  const existing = await storage.getAllSites();
  if (existing.length > 0) {
    log("Database already has data, skipping seed...");
    return;
  }

  log("Seeding database with sample projects...");

  const sampleSites = [
    {
      siteName: "Portfolio Site",
      domain: "portfolio-demo",
      tld: "web",
      fullDomain: "portfolio-demo",
      description: "A clean portfolio website built with HTML and CSS.",
      language: "html",
      publishTarget: "web",
      htmlContent: `<!DOCTYPE html><html><head><title>Portfolio</title><style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:system-ui,sans-serif;background:#0a0a0a;color:#fafafa;min-height:100vh;display:flex;align-items:center;justify-content:center}.container{max-width:600px;text-align:center;padding:2rem}h1{font-size:2.5rem;margin-bottom:1rem;background:linear-gradient(135deg,#7c3aed,#2563eb);-webkit-background-clip:text;-webkit-text-fill-color:transparent}p{color:#a1a1aa;line-height:1.6;margin-bottom:1.5rem}.btn{display:inline-block;padding:.75rem 2rem;background:#7c3aed;color:white;border-radius:.5rem;text-decoration:none;font-weight:600}</style></head><body><div class="container"><h1>My Portfolio</h1><p>Full-stack developer specializing in web and mobile applications.</p><a href="#" class="btn">View Projects</a></div></body></html>`,
      siteUrl: null,
      packageName: null,
      appCategory: null,
    },
    {
      siteName: "Snake Game",
      domain: "snake-python",
      tld: "web",
      fullDomain: "snake-python",
      description: "Classic snake game implemented in Python with Pygame.",
      language: "python",
      publishTarget: "web",
      htmlContent: `import pygame\nimport random\n\npygame.init()\nWIDTH, HEIGHT = 600, 400\nscreen = pygame.display.set_mode((WIDTH, HEIGHT))\npygame.display.set_caption("Snake Game")\n\nsnake = [(200, 200)]\ndirection = (20, 0)\nfood = (random.randrange(0, WIDTH, 20), random.randrange(0, HEIGHT, 20))\nrunning = True\n\nwhile running:\n    for event in pygame.event.get():\n        if event.type == pygame.QUIT:\n            running = False\n        if event.type == pygame.KEYDOWN:\n            if event.key == pygame.K_UP: direction = (0, -20)\n            elif event.key == pygame.K_DOWN: direction = (0, 20)\n            elif event.key == pygame.K_LEFT: direction = (-20, 0)\n            elif event.key == pygame.K_RIGHT: direction = (20, 0)\n    \n    head = (snake[0][0] + direction[0], snake[0][1] + direction[1])\n    snake.insert(0, head)\n    if head == food:\n        food = (random.randrange(0, WIDTH, 20), random.randrange(0, HEIGHT, 20))\n    else:\n        snake.pop()\n    \n    screen.fill((0, 0, 0))\n    for segment in snake:\n        pygame.draw.rect(screen, (0, 255, 0), (*segment, 20, 20))\n    pygame.draw.rect(screen, (255, 0, 0), (*food, 20, 20))\n    pygame.display.flip()\n    pygame.time.delay(100)\n\npygame.quit()`,
      siteUrl: null,
      packageName: null,
      appCategory: null,
    },
    {
      siteName: "Weather App",
      domain: "weather-kotlin",
      tld: "playstore",
      fullDomain: "weather-kotlin",
      description: "Android weather app built with Kotlin and Jetpack Compose.",
      language: "kotlin",
      publishTarget: "playstore",
      htmlContent: `package com.example.weatherapp\n\nimport android.os.Bundle\nimport androidx.activity.ComponentActivity\nimport androidx.activity.compose.setContent\nimport androidx.compose.foundation.layout.*\nimport androidx.compose.material3.*\nimport androidx.compose.runtime.*\nimport androidx.compose.ui.Alignment\nimport androidx.compose.ui.Modifier\nimport androidx.compose.ui.unit.dp\nimport androidx.compose.ui.unit.sp\n\nclass MainActivity : ComponentActivity() {\n    override fun onCreate(savedInstanceState: Bundle?) {\n        super.onCreate(savedInstanceState)\n        setContent {\n            WeatherApp()\n        }\n    }\n}\n\n@Composable\nfun WeatherApp() {\n    var city by remember { mutableStateOf("London") }\n    var temp by remember { mutableStateOf("22°C") }\n    \n    Column(\n        modifier = Modifier.fillMaxSize().padding(24.dp),\n        horizontalAlignment = Alignment.CenterHorizontally,\n        verticalArrangement = Arrangement.Center\n    ) {\n        Text(text = city, fontSize = 32.sp)\n        Spacer(modifier = Modifier.height(8.dp))\n        Text(text = temp, fontSize = 48.sp)\n        Spacer(modifier = Modifier.height(16.dp))\n        Text(text = "Partly Cloudy", fontSize = 18.sp)\n    }\n}`,
      siteUrl: null,
      packageName: "com.example.weatherapp",
      appCategory: "Weather",
    },
  ];

  for (const site of sampleSites) {
    await storage.createSite(site);
  }

  log(`Seeded ${sampleSites.length} sample projects`);
}
