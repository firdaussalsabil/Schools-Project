import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceRoleKey) {
  console.error("Error: butuh NEXT_PUBLIC_SUPABASE_URL dan SUPABASE_SERVICE_ROLE_KEY di environment");
  console.error("Contoh: set NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co && set SUPABASE_SERVICE_ROLE_KEY=xxx && node scripts/seed-users.mjs");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
});

const users = [
  { email: "admin@school.com", password: "test123456", fullName: "Admin", role: "ADMIN" },
  { email: "teacher@school.com", password: "test123456", fullName: "Teacher", role: "TEACHER" },
  { email: "student@school.com", password: "test123456", fullName: "Student", role: "STUDENT" },
];

async function seed() {
  for (const user of users) {
    const { data: existing } = await supabase
      .from("profiles")
      .select("id")
      .eq("email", user.email)
      .maybeSingle();

    if (existing) {
      console.log(`SKIP: ${user.email} sudah ada`);
      continue;
    }

    const { data, error } = await supabase.auth.admin.createUser({
      email: user.email,
      password: user.password,
      email_confirm: true,
      user_metadata: { full_name: user.fullName, role: user.role },
    });

    if (error) {
      console.error(`ERROR: ${user.email} — ${error.message}`);
      continue;
    }

    const { error: profileError } = await supabase.from("profiles").upsert({
      id: data.user.id,
      email: user.email,
      full_name: user.fullName,
      role: user.role,
    });

    if (profileError) {
      console.error(`ERROR profile: ${user.email} — ${profileError.message}`);
    } else {
      console.log(`OK: ${user.email} (${user.role}) — ${user.password}`);
    }
  }
}

seed().catch(console.error);
