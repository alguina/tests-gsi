-- Avance de lectura por perfil, compartido entre dispositivos.
--
-- Hasta ahora el avance de cada tema (completado y pagina donde se quedo)
-- vivia solo en el localStorage del navegador, asi que el Mac y el iPhone
-- tenian avances distintos. Esta tabla lo guarda por perfil para que cualquier
-- aparato con el mismo perfil vea lo mismo.
--
-- `status = 'not-started'` es la lápida de un tema reiniciado ("Reiniciar
-- tema"): se guarda la fila con la fecha del reinicio para que el reinicio
-- viaje al resto de aparatos y no vuelva el avance viejo.
--
-- Igual que el resto de tablas de la app (no hay login), RLS queda activado con
-- una politica permisiva para anon. Es idempotente: se puede repetir.

create table if not exists public.study_progress (
  user_id uuid not null,
  topic_key text not null,
  status text not null default 'in-progress'
    check (status in ('not-started', 'in-progress', 'completed')),
  page integer not null default 1 check (page >= 1),
  device_id text,
  updated_at timestamptz not null default now(),
  primary key (user_id, topic_key)
);

create index if not exists study_progress_user_id_idx
  on public.study_progress (user_id);

alter table public.study_progress enable row level security;

drop policy if exists app_anon_all on public.study_progress;
create policy app_anon_all on public.study_progress
  for all to anon, authenticated using (true) with check (true);

grant select, insert, update, delete on public.study_progress to anon, authenticated;

notify pgrst, 'reload schema';
