-- Create Expenses Table
create table public.expenses (
  id uuid default uuid_generate_v4() primary key,
  society_id uuid references public.societies(id) on delete cascade not null,
  title text not null,
  amount numeric not null check (amount > 0),
  date date not null default CURRENT_DATE,
  category text,
  description text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table public.expenses enable row level security;

-- Create Policies (allowing all operations for now as auth is disabled)
create policy "Allow public select access" on public.expenses for select using (true);
create policy "Allow public insert access" on public.expenses for insert with check (true);
create policy "Allow public update access" on public.expenses for update using (true);
create policy "Allow public delete access" on public.expenses for delete using (true);
