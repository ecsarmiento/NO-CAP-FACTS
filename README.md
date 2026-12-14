# NO CAP FACTS

Weird facts, mini-games and a ranking. Plain HTML/CSS/JS, no build step.

## Put it on GitHub Pages
1. Create a repo, upload index.html, style.css, data.js, app.js (keep them in the same folder).
2. Repo Settings > Pages > Source: "Deploy from a branch" > main / root > Save.
3. Your site appears at https://YOUR-NAME.github.io/REPO-NAME/

## Optional: real online ranking (free, Supabase)
1. Make a free project at supabase.com.
2. SQL Editor > run:

create table players (pid text primary key, name text, avatar text, xp numeric, updated_at text);
alter table players enable row level security;
create policy "read" on players for select using (true);
create policy "insert" on players for insert with check (true);
create policy "update" on players for update using (true);
create policy "delete" on players for delete using (true);

3. Project Settings > API: copy the Project URL and the anon public key
   into SUPABASE_URL and SUPABASE_KEY at the top of the ranking section in data.js.
Without these, the ranking only shows you on your own device.
