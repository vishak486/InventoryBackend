create table items (
  id bigint generated always as identity primary key,
  name text not null check (char_length(trim(name)) > 0),
  quantity integer not null check (quantity > 0),
  created_at timestamptz not null default now()
);

alter table items enable row level security;