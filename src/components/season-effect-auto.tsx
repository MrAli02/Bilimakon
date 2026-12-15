"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import SeasonEffect, { type Season } from "./season-effect";

const VALID: Season[] = ["auto", "winter", "spring", "summer", "autumn", "off"];

export default function SeasonEffectAuto() {
  const [season, setSeason] = useState<Season | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const supabase = createClient();
        const { data } = await supabase
          .from("settings")
          .select("value")
          .eq("key", "season_effect")
          .maybeSingle();
        const v = data?.value as Season | undefined;
        if (!cancelled) setSeason(v && VALID.includes(v) ? v : "auto");
      } catch {
        if (!cancelled) setSeason("auto");
      }
    }
    load();
    window.addEventListener("season-changed", load);
    return () => {
      cancelled = true;
      window.removeEventListener("season-changed", load);
    };
  }, []);

  if (season === null) return null;
  return <SeasonEffect season={season} />;
}