/** Plain-language versions of Supabase Auth errors students actually hit. Anything else passes through. */
const MESSAGES: [RegExp, string][] = [
  [/rate limit/i, "Too many emails were sent recently. Please wait a bit and try again."],
  [/address.*not authorized/i, "We can't send email to that address right now. Please try again later."],
  [/invalid login credentials/i, "That email and password don't match. Check them and try again."],
  [/email not confirmed/i, "Please confirm your email first. Check your inbox and spam folder for the link."],
  [/already registered|already exists/i, "An account with this email already exists. Sign in instead."],
  [/password should be at least/i, "That password is too short. Use at least 8 characters."],
  [/signups? not allowed|signup is disabled/i, "New sign-ups are turned off right now."],
  [/failed to fetch|network/i, "Couldn't reach the server. Check your connection and try again."],
];

export function friendlyAuthError(message: string): string {
  return MESSAGES.find(([re]) => re.test(message))?.[1] ?? message;
}
