import {
  AlignCenter,
  Anchor,
  FileText,
  HeartHandshake,
  Microscope,
  ScanLine,
  Shield,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Sun,
} from "lucide-react";

export function TreatmentIcon({
  name,
  className = "h-5 w-5",
}: {
  name: string;
  className?: string;
}) {
  switch (name) {
    case "sparkles":
      return <Sparkles className={className} aria-hidden="true" />;
    case "scan":
      return <ScanLine className={className} aria-hidden="true" />;
    case "anchor":
      return <Anchor className={className} aria-hidden="true" />;
    case "align":
      return <AlignCenter className={className} aria-hidden="true" />;
    case "microscope":
      return <Microscope className={className} aria-hidden="true" />;
    case "shield":
      return <Shield className={className} aria-hidden="true" />;
    case "sun":
      return <Sun className={className} aria-hidden="true" />;
    case "fileText":
      return <FileText className={className} aria-hidden="true" />;
    case "heart":
      return <HeartHandshake className={className} aria-hidden="true" />;
    case "shieldCheck":
      return <ShieldCheck className={className} aria-hidden="true" />;
    default:
      return <Stethoscope className={className} aria-hidden="true" />;
  }
}
