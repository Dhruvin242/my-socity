-- Create policies allowed public delete access
create policy "Allow public delete access" on public.maintenance_records for delete using (true);
create policy "Allow public update access" on public.maintenance_records for update using (true);

-- Optional: Add consistent delete policies for other tables if you want full CRUD
create policy "Allow public delete access" on public.units for delete using (true);
create policy "Allow public update access" on public.units for update using (true);

create policy "Allow public delete access" on public.societies for delete using (true);
create policy "Allow public update access" on public.societies for update using (true);
