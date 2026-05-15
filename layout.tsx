@import 'tailwindcss';
@import 'tw-animate-css';

@font-face {
  font-family: 'Cormorant Garamond';
  font-style: normal;
  font-weight: 400 700;
  font-display: swap;
  src: url('https://fonts.gstatic.com/s/cormorantgaramond/v16/co3YmX5slCNuHLi8bLeY9MK7whWMhyjornFLsS6P.woff2') format('woff2');
}

@font-face {
  font-family: 'Great Vibes';
  font-style: normal;
  font-weight: 400;
  font-display: swap;
  src: url('https://fonts.gstatic.com/s/greatvibes/v18/RWmMoKWR9v4ksMfaWd_JN-XCg6UKDXlq.woff2') format('woff2');
}

@custom-variant dark (&:is(.dark *));

:root {
  /* Warm cream/ivory palette for wedding */
  --background: oklch(0.98 0.01 80);
  --foreground: oklch(0.28 0.04 40);
  
  --card: oklch(0.99 0.008 75);
  --card-foreground: oklch(0.28 0.04 40);
  
  --popover: oklch(0.99 0.008 75);
  --popover-foreground: oklch(0.28 0.04 40);
  
  /* Gold primary */
  --primary: oklch(0.65 0.12 70);
  --primary-foreground: oklch(0.99 0.01 80);
  
  /* Soft rose secondary */
  --secondary: oklch(0.92 0.03 25);
  --secondary-foreground: oklch(0.45 0.08 25);
  
  --muted: oklch(0.95 0.015 80);
  --muted-foreground: oklch(0.50 0.04 40);
  
  /* Soft rose accent */
  --accent: oklch(0.75 0.10 25);
  --accent-foreground: oklch(0.30 0.05 25);
  
  --destructive: oklch(0.577 0.245 27.325);
  --destructive-foreground: oklch(0.577 0.245 27.325);
  
  --border: oklch(0.88 0.03 70);
  --input: oklch(0.92 0.02 70);
  --ring: oklch(0.65 0.12 70);
  
  --chart-1: oklch(0.65 0.12 70);
  --chart-2: oklch(0.70 0.10 25);
  --chart-3: oklch(0.55 0.08 40);
  --chart-4: oklch(0.80 0.08 80);
  --chart-5: oklch(0.60 0.15 35);
  
  --radius: 1rem;
  
  --sidebar: oklch(0.985 0 0);
  --sidebar-foreground: oklch(0.145 0 0);
  --sidebar-primary: oklch(0.205 0 0);
  --sidebar-primary-foreground: oklch(0.985 0 0);
  --sidebar-accent: oklch(0.97 0 0);
  --sidebar-accent-foreground: oklch(0.205 0 0);
  --sidebar-border: oklch(0.922 0 0);
  --sidebar-ring: oklch(0.708 0 0);
}

.dark {
  --background: oklch(0.15 0.02 40);
  --foreground: oklch(0.95 0.01 80);
  --card: oklch(0.18 0.02 40);
  --card-foreground: oklch(0.95 0.01 80);
  --popover: oklch(0.18 0.02 40);
  --popover-foreground: oklch(0.95 0.01 80);
  --primary: oklch(0.70 0.14 70);
  --primary-foreground: oklch(0.15 0.02 40);
  --secondary: oklch(0.30 0.04 25);
  --secondary-foreground: oklch(0.90 0.03 25);
  --muted: oklch(0.25 0.02 40);
  --muted-foreground: oklch(0.70 0.02 80);
  --accent: oklch(0.55 0.10 25);
  --accent-foreground: oklch(0.95 0.01 25);
  --destructive: oklch(0.396 0.141 25.723);
  --destructive-foreground: oklch(0.637 0.237 25.331);
  --border: oklch(0.30 0.02 40);
  --input: oklch(0.25 0.02 40);
  --ring: oklch(0.65 0.12 70);
  --chart-1: oklch(0.488 0.243 264.376);
  --chart-2: oklch(0.696 0.17 162.48);
  --chart-3: oklch(0.769 0.188 70.08);
  --chart-4: oklch(0.627 0.265 303.9);
  --chart-5: oklch(0.645 0.246 16.439);
  --sidebar: oklch(0.205 0 0);
  --sidebar-foreground: oklch(0.985 0 0);
  --sidebar-primary: oklch(0.488 0.243 264.376);
  --sidebar-primary-foreground: oklch(0.985 0 0);
  --sidebar-accent: oklch(0.269 0 0);
  --sidebar-accent-foreground: oklch(0.985 0 0);
  --sidebar-border: oklch(0.269 0 0);
  --sidebar-ring: oklch(0.439 0 0);
}

@theme inline {
  --font-sans: 'Inter', 'Geist', 'Geist Fallback', system-ui, sans-serif;
  --font-serif: 'Cormorant Garamond', 'Georgia', serif;
  --font-script: 'Great Vibes', cursive;
  --font-mono: 'Geist Mono', 'Geist Mono Fallback', monospace;
  
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
  --color-chart-1: var(--chart-1);
  --color-chart-2: var(--chart-2);
  --color-chart-3: var(--chart-3);
  --color-chart-4: var(--chart-4);
  --color-chart-5: var(--chart-5);
  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);
  --color-sidebar: var(--sidebar);
  --color-sidebar-foreground: var(--sidebar-foreground);
  --color-sidebar-primary: var(--sidebar-primary);
  --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
  --color-sidebar-accent: var(--sidebar-accent);
  --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
  --color-sidebar-border: var(--sidebar-border);
  --color-sidebar-ring: var(--sidebar-ring);
}

@layer base {
  * {
    @apply border-border outline-ring/50;
  }
  body {
    @apply bg-background text-foreground;
  }
}

/* Custom utilities for wedding theme */
@layer utilities {
  .font-script {
    font-family: var(--font-script);
  }
  
  .text-balance {
    text-wrap: balance;
  }
  
  .text-pretty {
    text-wrap: pretty;
  }
  
  .animate-shimmer {
    animation: shimmer 3s ease-in-out infinite;
  }
  
  @keyframes shimmer {
    0%, 100% { opacity: 0.8; }
    50% { opacity: 1; }
  }
  
  .animate-float {
    animation: float 6s ease-in-out infinite;
  }
  
  @keyframes float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-10px); }
  }
  
  .animate-glow {
    animation: glow 2s ease-in-out infinite;
  }
  
  @keyframes glow {
    0%, 100% { 
      text-shadow: 0 0 5px rgba(201, 160, 108, 0.3);
    }
    50% { 
      text-shadow: 0 0 20px rgba(201, 160, 108, 0.6), 0 0 40px rgba(201, 160, 108, 0.3);
    }
  }
  
  .bg-floral-pattern {
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath fill='none' stroke='rgba(180,150,120,0.08)' stroke-width='0.5' d='M20 20 Q30 10 40 20 T60 20 M30 15 Q35 5 45 15 M25 25 Q30 30 40 28'/%3E%3Ccircle cx='40' cy='20' r='2' fill='rgba(180,150,120,0.06)'/%3E%3C/svg%3E");
    background-size: 150px 150px;
  }
}
