/** Top-right Login. The host can override this with NEXT_PUBLIC_APP_LOGIN_URL. */
export const APP_LOGIN_URL =
  process.env.NEXT_PUBLIC_APP_LOGIN_URL?.trim() || 'https://app.earndlt.com/login'
