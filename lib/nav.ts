export type NavItem = { label: string; href: string; icon: string };
export type NavGroup = { title: string; items: NavItem[] };

export const NAV: NavGroup[] = [
  { title: "Atlas", items: [
    { label: "Overview", href: "/", icon: "Home" },
    { label: "Ecosystem Map", href: "/ecosystem", icon: "Orbit" },
    { label: "Domain Encyclopedia", href: "/domains", icon: "BookOpen" },
    { label: "AI & Technology", href: "/technologies", icon: "Cpu" },
  ]},
  { title: "Sectors", items: [
    { label: "Life Sciences", href: "/life-sciences", icon: "Dna" },
    { label: "Clinical Healthcare", href: "/clinical-healthcare", icon: "Stethoscope" },
    { label: "Medical Devices", href: "/medical-devices", icon: "Activity" },
    { label: "Healthcare IT", href: "/healthcare-it", icon: "Database" },
    { label: "Healthcare Economics", href: "/economics", icon: "Banknote" },
  ]},
  { title: "Industry", items: [
    { label: "Stakeholders", href: "/stakeholders", icon: "Users" },
    { label: "Company Directory", href: "/companies", icon: "Building2" },
    { label: "Industry Workflows", href: "/workflows", icon: "Workflow" },
    { label: "Business Opportunities", href: "/opportunities", icon: "Lightbulb" },
  ]},
  { title: "Knowledge", items: [
    { label: "Knowledge Graph", href: "/knowledge-graph", icon: "Share2" },
    { label: "Standards", href: "/standards", icon: "FileJson" },
    { label: "Regulatory Atlas", href: "/regulations", icon: "Scale" },
    { label: "Data Sources", href: "/data-sources", icon: "Library" },
    { label: "Scientific Disciplines", href: "/disciplines", icon: "FlaskConical" },
  ]},
  { title: "Systems", items: [
    { label: "Multiscale Systems", href: "/multiscale", icon: "Layers" },
    { label: "Critical Infrastructure", href: "/infrastructure", icon: "Zap" },
    { label: "Simulation Lab", href: "/simulations", icon: "LineChart" },
  ]},
  { title: "Learn", items: [
    { label: "Learning Paths", href: "/learning", icon: "GraduationCap" },
    { label: "Glossary", href: "/glossary", icon: "BookA" },
    { label: "AI Tutor (optional)", href: "/tutor", icon: "MessageSquare" },
    { label: "Methodology", href: "/methodology", icon: "ClipboardCheck" },
    { label: "About", href: "/about", icon: "Info" },
  ]},
];
