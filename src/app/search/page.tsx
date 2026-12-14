import { createServerSupabaseClient, type Note } from "../../lib/supabase";

export const dynamic = "force-dynamic";

type SearchPageProps = {
  searchParams: Promise<{ q?: string }>;
};

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q = "" } = await searchParams;
  const query = q.trim();
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return (
      <main>
        <h1>Search notes</h1>
        <p>Sign in on the home page before searching your notes.</p>
      </main>
    );
  }

  let notes: Note[] = [];
  if (query) {
    const { data } = await supabase
      .from("notes")
      .select("id, user_id, title, content, created_at")
      .textSearch("search_vector", query, { type: "websearch", config: "simple" })
      .order("created_at", { ascending: false });
    if (data) {
      notes = data as Note[];
    }
  }

  return (
    <main>
      <h1>Search notes</h1>
      <form method="get" action="/search">
        <input type="search" name="q" defaultValue={query} placeholder="Search notes" required />
        <button type="submit">Search</button>
      </form>
      {!query && <p>Enter a term to search across your notes.</p>}
      {query && notes.length === 0 && <p>No notes match the current query.</p>}
      <ul>
        {notes.map((note) => (
          <li key={note.id}>
            <h2>{note.title}</h2>
            <p>{note.content}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
