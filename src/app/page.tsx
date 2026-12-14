import { createServerSupabaseClient, type Note } from "../lib/supabase";
import { createNote, deleteNote, signIn } from "./actions";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let notes: Note[] = [];
  if (user) {
    const { data } = await supabase
      .from("notes")
      .select("id, user_id, title, content, created_at")
      .order("created_at", { ascending: false });
    if (data) {
      notes = data as Note[];
    }
  }

  if (!user) {
    return (
      <main>
        <h1>Supabase RLS Starter</h1>
        <p>Sign in to keep private notes that only your user can read or write.</p>
        <form action={signIn}>
          <input type="email" name="email" placeholder="you@example.com" required />
          <input type="password" name="password" placeholder="Password" required />
          <button type="submit">Sign in</button>
        </form>
      </main>
    );
  }

  return (
    <main>
      <h1>Your notes</h1>
      <p>Signed in as {user.email}</p>
      <form action={createNote}>
        <input type="text" name="title" placeholder="Title" required />
        <textarea name="content" placeholder="Write something..." />
        <button type="submit">Add note</button>
      </form>
      <ul>
        {notes.map((note) => (
          <li key={note.id}>
            <h2>{note.title}</h2>
            <p>{note.content}</p>
            <form action={deleteNote}>
              <input type="hidden" name="id" value={note.id} />
              <button type="submit">Delete</button>
            </form>
          </li>
        ))}
      </ul>
    </main>
  );
}
