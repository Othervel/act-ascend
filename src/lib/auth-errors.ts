/** Plain-language versions of Supabase Auth errors students actually hit. Anything else gets a general message. */
const MESSAGES: [RegExp, string][] = [
  [/email rate limit|over_email_send/i, "Too many emails were sent recently. Please wait a bit and try again."],
  [/rate limit|too many requests/i, "Too many tries. Please wait a few minutes and try again."],
  [/for security purposes/i, "We just sent you an email. Wait a minute before asking for another."],
  [/session missing|session not found|jwt|user not found|(token|link).*(expired|invalid)|invalid.*token/i, "Your link has expired or was already used. Ask for a new one."],
  [/address.*not authorized/i, "We can't send email to that address right now. Please try again later."],
  [/invalid login credentials/i, "That email and password don't match. Check them and try again."],
  [/email not confirmed/i, "Please confirm your email first. Check your inbox and spam folder for the link."],
  [/already registered|already exists/i, "An account with this email already exists. Sign in instead."],
  [/password should be at least/i, "That password is too short. Use at least 8 characters."],
  [/different from the old password/i, "That's already your password. Pick a new one, or just sign in with it."],
  [/password/i, "That password is too easy to guess. Try a longer one with letters and numbers."],
  [/validate email|invalid format|email address.*invalid/i, "That email address doesn't look right. Check it and try again."],
  [/sending.*email/i, "We couldn't send the email. Please try again in a few minutes."],
  [/banned/i, "This account can't sign in. Use the Feedback button on the home page if you think that's a mistake."],
  [/signups? not allowed|signup is disabled/i, "New sign-ups are turned off right now."],
  [/failed to fetch|load failed|network/i, "Couldn't reach the server. Check your connection and try again."],
];

export function friendlyAuthError(message: string): string {
  return MESSAGES.find(([re]) => re.test(message))?.[1] ?? "Something went wrong. Please try again.";
}

/** What a sign-in or email link that failed left in the address, or null. Supabase words an old or used email link as "Email link is invalid or has expired". */
export function linkError(href: string): "expired" | "other" | null {
  if (!/[?&#]error(_code|_description)?=/.test(href)) return null;
  return /otp_|email[^&]{0,3}link/i.test(href) ? "expired" : "other";
}

/** The address this tab opened on. The Supabase client can take an email link's details out of it before the page that explains them is ready. */
let landed = typeof window === "undefined" ? "" : window.location.href;
export const landingHref = () => landed;
export const forgetLanding = () => { landed = ""; };
