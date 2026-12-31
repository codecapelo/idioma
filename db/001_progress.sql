-- Um registro por pessoa e por curso. O conteúdo é o mesmo objeto Progress do
-- navegador (src/lib/progress.ts), já validado e fundido pelo servidor.
create table if not exists public.progress (
  user_id uuid not null references neon_auth."user" (id) on delete cascade,
  course_id text not null,
  data jsonb not null,
  -- Trava otimista: dois aparelhos salvando juntos não se sobrescrevem.
  version integer not null default 1,
  updated_at timestamptz not null default now(),
  primary key (user_id, course_id)
);
