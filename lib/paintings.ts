import { supabase } from "@/lib/supabase";
import type { Painting } from "@/types/painting";

export async function getPaintings(): Promise<Painting[]> {
  const { data, error } = await supabase
    .from("paintings")
    .select("id, created_at, name, demin, image, year")
    .order("year", {
      ascending: false,
      nullsFirst: false,
    })
    .order("id", { ascending: false });

  if (error) {
    console.error("Error fetching paintings:", error);
    throw error;
  }

  return data ?? [];
}
