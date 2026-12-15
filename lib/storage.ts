import { supabase } from "@/lib/supabase";

const PAINTINGS_BUCKET = "paintings";

export function getPaintingImageUrl(filename: string): string {
  const { data } = supabase.storage
    .from(PAINTINGS_BUCKET)
    .getPublicUrl(filename);

  return data.publicUrl;
}
