# Student Life Hub cloud setup
1. Create a project at supabase.com.
2. SQL Editor: run `supabase.sql` once.
3. Authentication: keep Email sign-in and "Confirm email" on.
4. Authentication > URL Configuration: Site URL and Redirect URL =
   https://barakatgbadebo454-star.github.io/student-life-hub/
5. Put the Project URL and publishable (or anon) key in `config.js`.
6. Upload index.html, config.js, cloud.js, service-worker.js (and keep the manifest and icons) at the top level of the repository.
7. Test with two accounts: the second must not see the first one's data.

Notes: PDFs are not synced. Password reset is not included yet.
Supabase's built-in email sender is very limited; set up your own SMTP before inviting students.
If two devices edit the same item while offline, the one that syncs last wins.
