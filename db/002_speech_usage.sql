-- Quantas gravações cada pessoa mandou transcrever por dia. Serve só para limitar
-- o gasto com a transcrição; o áudio não é guardado.
create table if not exists public.speech_usage (
  user_id uuid not null references neon_auth."user" (id) on delete cascade,
  day date not null default current_date,
  count integer not null default 1,
  primary key (user_id, day)
);
create index if not exists speech_usage_day on public.speech_usage (day);
