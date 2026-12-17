-- Fix: la app habla con Supabase con la clave publica anon (no hay login),
-- asi que estas tablas necesitan una politica que permita leer y escribir.
-- En produccion se quedaron con RLS activado y sin politicas: leer devolvia 0
-- filas y escribir fallaba con
--   42501 new row violates row-level security policy for table "..."
-- Sintoma: "Marcar para repaso" no guardaba nada, y la simulacion de examen
-- no podia crear la sesion (session_questions).
--
-- Deja RLS activado con una politica permisiva, que es el estado que describe
-- supabase/schema.sql, sin que el advisor de Supabase lo marque como tabla sin RLS.
-- Ejecutar en el SQL Editor del proyecto y repetir en cualquier proyecto nuevo.

alter table public.question_bookmarks enable row level security;
alter table public.question_notes enable row level security;
alter table public.session_questions enable row level security;
alter table public.question_quality_flags enable row level security;

drop policy if exists app_anon_all on public.question_bookmarks;
create policy app_anon_all on public.question_bookmarks
  for all to anon, authenticated using (true) with check (true);

drop policy if exists app_anon_all on public.question_notes;
create policy app_anon_all on public.question_notes
  for all to anon, authenticated using (true) with check (true);

drop policy if exists app_anon_all on public.session_questions;
create policy app_anon_all on public.session_questions
  for all to anon, authenticated using (true) with check (true);

drop policy if exists app_anon_all on public.question_quality_flags;
create policy app_anon_all on public.question_quality_flags
  for all to anon, authenticated using (true) with check (true);

grant select, insert, update, delete on public.question_bookmarks to anon, authenticated;
grant select, insert, update, delete on public.question_notes to anon, authenticated;
grant select, insert, update, delete on public.session_questions to anon, authenticated;
grant select, insert, update, delete on public.question_quality_flags to anon, authenticated;

notify pgrst, 'reload schema';
