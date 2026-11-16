import { getSupabase } from "./supabase";

export interface ClassifiedListing {
  id: string;
  title: string;
  description: string;
  price: string;
  badge: "New" | "Sale" | "Used" | "Used — Like New";
  sold: boolean;
  createdAt: string;
  updatedAt: string;
}

interface ClassifiedRow {
  id: string;
  title: string;
  description: string;
  price: string;
  badge: string;
  sold: boolean;
  sort: number;
  created_at: string;
  updated_at: string;
}

function toListing(row: ClassifiedRow): ClassifiedListing {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    price: row.price,
    badge: row.badge as ClassifiedListing["badge"],
    sold: row.sold,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

// Listings live in the Supabase `classifieds` table (project: karnipier).
// Reads are public; writes require the admin sign-in (row level security).
export async function getListings(): Promise<ClassifiedListing[]> {
  const { data, error } = await getSupabase()
    .from("classifieds")
    .select("*")
    .order("sort", { ascending: true })
    .order("created_at", { ascending: true });
  if (error) throw error;
  return (data as ClassifiedRow[]).map(toListing);
}

export async function saveListing(listing: ClassifiedListing): Promise<void> {
  const supabase = getSupabase();
  const payload = {
    title: listing.title,
    description: listing.description,
    price: listing.price,
    badge: listing.badge,
    sold: listing.sold,
    updated_at: new Date().toISOString(),
  };
  if (listing.id) {
    const { error } = await supabase
      .from("classifieds")
      .update(payload)
      .eq("id", listing.id);
    if (error) throw error;
    return;
  }
  const { data: last, error: sortError } = await supabase
    .from("classifieds")
    .select("sort")
    .order("sort", { ascending: false })
    .limit(1);
  if (sortError) throw sortError;
  const nextSort = last && last.length > 0 ? (last[0].sort as number) + 1 : 1;
  const { error } = await supabase
    .from("classifieds")
    .insert({ ...payload, sort: nextSort });
  if (error) throw error;
}

export async function deleteListing(id: string): Promise<void> {
  const { error } = await getSupabase()
    .from("classifieds")
    .delete()
    .eq("id", id);
  if (error) throw error;
}
