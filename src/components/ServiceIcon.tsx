import React from "react";
import {
  Facebook,
  Layout,
  MapPin,
  Monitor,
  Palette,
  Search,
  Share2,
  TrendingUp,
  Video,
} from "lucide-react";
import type { ServiceIconName } from "@/lib/content";

interface ServiceIconProps {
  name: ServiceIconName;
  className?: string;
}

export function ServiceIcon({ name, className = "w-5 h-5" }: ServiceIconProps) {
  switch (name) {
    case "facebook":
      return <Facebook className={className} aria-hidden="true" />;
    case "search":
      return <Search className={className} aria-hidden="true" />;
    case "trending-up":
      return <TrendingUp className={className} aria-hidden="true" />;
    case "map-pin":
      return <MapPin className={className} aria-hidden="true" />;
    case "monitor":
      return <Monitor className={className} aria-hidden="true" />;
    case "layout":
      return <Layout className={className} aria-hidden="true" />;
    case "video":
      return <Video className={className} aria-hidden="true" />;
    case "palette":
      return <Palette className={className} aria-hidden="true" />;
    case "share-2":
      return <Share2 className={className} aria-hidden="true" />;
  }
}
