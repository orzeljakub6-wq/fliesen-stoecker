import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { DEFAULT_SETTINGS } from "@/lib/siteData";

export function useSiteSettingsRecord() {
  return useQuery({
    queryKey: ["site-settings"],
    queryFn: () => base44.entities.SiteSettings.list("-updated_date", 1),
    staleTime: 5 * 60 * 1000,
  });
}

export function useSiteSettings() {
  const { data } = useSiteSettingsRecord();
  const record = data?.[0] || {};
  const merged = { ...DEFAULT_SETTINGS };
  Object.entries(record).forEach(([k, v]) => {
    if (v !== null && v !== undefined && v !== "") merged[k] = v;
  });
  return merged;
}