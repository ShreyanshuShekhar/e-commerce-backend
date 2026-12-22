/** pg warns on sslmode=require; verify-full keeps TLS and silences the warning. */
export function withVerifyFullSsl(connectionString: string): string {
  return connectionString.replaceAll('sslmode=require', 'sslmode=verify-full');
}
