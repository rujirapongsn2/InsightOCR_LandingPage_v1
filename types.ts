import { LucideIcon } from "lucide-react";

export interface FeatureItem {
  title: string;
  description: string;
  icon: LucideIcon;
  color: string;
}

export interface UseCase {
  industry: string;
  icon: LucideIcon;
  items: string[];
  description: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface ComparisonPoint {
  feature: string;
  cloud: string;
  softnix: string;
}