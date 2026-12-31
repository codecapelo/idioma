-- O que as outras contas veem de alguém. Nada aqui vem do e-mail: quem não escolheu um nome
-- aparece como "Capivara 1234".
create table if not exists public.profiles (
  user_id uuid primary key references neon_auth."user" (id) on delete cascade,
  -- Identificador que vai no endereço do perfil, para não expor o da conta.
  public_id text not null unique default substr(replace(gen_random_uuid()::text, '-', ''), 1, 12),
  name text not null default 'Capivara ' || (1000 + floor(random() * 9000))::int,
  -- Se a pessoa escolheu o nome.
  named boolean not null default false,
  tint text not null default 'cobalt',
  visible boolean not null default true,
  xp integer not null default 0,
  -- Resumo do progresso (Stats, em src/lib/profile.ts), refeito a cada gravação.
  stats jsonb,
  created_at timestamptz not null default now()
);
create index if not exists profiles_xp on public.profiles (xp desc) where visible;

create table if not exists public.weekly_xp (
  user_id uuid not null references neon_auth."user" (id) on delete cascade,
  week date not null,
  xp integer not null,
  primary key (user_id, week)
);
create index if not exists weekly_xp_rank on public.weekly_xp (week, xp desc);

-- Seguir é um pedido: só vale depois que a outra pessoa aceita. Recusar apaga a linha.
create table if not exists public.follows (
  follower uuid not null references public.profiles (user_id) on delete cascade,
  followed uuid not null references public.profiles (user_id) on delete cascade,
  accepted boolean not null default false,
  created_at timestamptz not null default now(),
  primary key (follower, followed),
  check (follower <> followed)
);
create index if not exists follows_followed on public.follows (followed);

-- Uma comemoração por pessoa e por lição.
create table if not exists public.cheers (
  from_user uuid not null references public.profiles (user_id) on delete cascade,
  to_user uuid not null references public.profiles (user_id) on delete cascade,
  lesson_id text not null,
  created_at timestamptz not null default now(),
  primary key (from_user, to_user, lesson_id),
  check (from_user <> to_user)
);
create index if not exists cheers_to on public.cheers (to_user, created_at desc);

-- Quem já tinha conta entra na lista; o XP chega na próxima vez que a pessoa abrir o app.
insert into public.profiles (user_id) select id from neon_auth."user" on conflict do nothing;
