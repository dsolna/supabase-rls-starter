alter table public.notes
  add column if not exists search_vector tsvector
  generated always as (
    to_tsvector('simple', coalesce(title, '') || ' ' || coalesce(content, ''))
  ) stored;

create index if not exists notes_search_vector_idx
  on public.notes using gin (search_vector);
