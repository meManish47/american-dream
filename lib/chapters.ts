export interface ChapterConfig {
  id: string;
  label: string;   // used in topnav
  navLabel: string; // shorter label for nav bar
}

export const CHAPTERS: ChapterConfig[] = [
  { id: "intro",         label: "American Dream",  navLabel: "Home" },
  { id: "about",         label: "About",            navLabel: "About" },
  { id: "retail",        label: "Retail & Luxury",  navLabel: "Retail" },
  { id: "dining",        label: "Dining",           navLabel: "Dining" },
  { id: "entertainment", label: "Entertainment",    navLabel: "Entertainment" },
  { id: "events",        label: "Events",           navLabel: "Events" },
  { id: "leasing",       label: "Contact",          navLabel: "Contact" },
];

export interface ChapterProps {
  onNext: () => void;
  onNavigate: (index: number) => void;
}
