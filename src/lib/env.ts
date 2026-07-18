// Centralized environment validation

export function getAdminPassword(): string {
  const pw = process.env.ADMIN_PASSWORD;
  if (!pw) {
    throw new Error(
      "ADMIN_PASSWORD environment variable is not set. " +
      "Create a .env file with ADMIN_PASSWORD=\"your-secure-password\""
    );
  }
  return pw;
}

export function getDatabaseUrl(): string {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error(
      "DATABASE_URL environment variable is not set. " +
      "Add your Supabase connection string to .env"
    );
  }
  return url;
}
