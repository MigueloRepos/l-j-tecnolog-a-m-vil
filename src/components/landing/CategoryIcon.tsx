import { Cable, Headphones, Shield, Smartphone, Sparkles, Watch } from "lucide-react";
import type { CategoryId } from "@/data/catalog";

const map = { smartphones: Smartphone, audio: Headphones, cargadores: Cable, smartwatches: Watch, fundas: Shield, otros: Sparkles };

export function CategoryIcon({ icon, className }: { icon: CategoryId; className?: string }) {
  const Icon = map[icon];
  return <Icon className={className} aria-hidden="true" />;
}
