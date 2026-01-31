-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Societies Table
create table public.societies (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  address text not null,
  description text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Units Table
create table public.units (
  id uuid default uuid_generate_v4() primary key,
  society_id uuid references public.societies(id) on delete cascade not null,
  number text not null,
  floor integer not null,
  type text not null,
  status text check (status in ('occupied', 'vacant')) default 'occupied',
  owner_name text,
  owner_contact text,
  maintenance_amount numeric not null default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Maintenance Records Table
create table public.maintenance_records (
  id uuid default uuid_generate_v4() primary key,
  society_id uuid references public.societies(id) on delete cascade not null,
  unit_id uuid references public.units(id) on delete cascade not null,
  month integer not null check (month between 1 and 12),
  year integer not null,
  amount numeric not null,
  paid_at timestamp with time zone default timezone('utc'::text, now()) not null,
  status text default 'PAID',
  
  -- Prevent double payment for same month/year
  unique(unit_id, month, year)
);

-- Expenses Table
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
alter table public.societies enable row level security;
alter table public.units enable row level security;
alter table public.maintenance_records enable row level security;
alter table public.expenses enable row level security;

-- Create policies that allow public access (since we are not adding Auth yet)

-- Societies
create policy "Allow public read access" on public.societies for select using (true);
create policy "Allow public insert access" on public.societies for insert with check (true);
create policy "Allow public delete access" on public.societies for delete using (true);
create policy "Allow public update access" on public.societies for update using (true);

-- Units
create policy "Allow public read access" on public.units for select using (true);
create policy "Allow public insert access" on public.units for insert with check (true);
create policy "Allow public delete access" on public.units for delete using (true);
create policy "Allow public update access" on public.units for update using (true);

-- Maintenance Records
create policy "Allow public read access" on public.maintenance_records for select using (true);
create policy "Allow public insert access" on public.maintenance_records for insert with check (true);
create policy "Allow public delete access" on public.maintenance_records for delete using (true);
create policy "Allow public update access" on public.maintenance_records for update using (true);

-- Expenses
create policy "Allow public read access" on public.expenses for select using (true);
create policy "Allow public insert access" on public.expenses for insert with check (true);
create policy "Allow public delete access" on public.expenses for delete using (true);
create policy "Allow public update access" on public.expenses for update using (true);
