# Owner PIN access

The public page for offer `01U/1126` is available at `/pl/oferta/01U-1126`. The owner PIN unlocks the fictional report, which contains the Statystyki, Prezentacje, Postęp wynajmu and Dokumenty sections.

## Configure the first property on Vercel

1. In the project's Vercel dashboard, open **Settings → Environment Variables**. Choose **Production** for the public deployment. If testing in **Preview**, use separate values scoped to that environment.
2. Add `OWNER_PIN_01U_1126` as a **Secret** (formerly **Sensitive**). Set it to a randomly chosen PIN of exactly six digits `0`–`9`. Leading zeroes are valid. Use a unique PIN for each property.
3. Generate a signing secret with `openssl rand -hex 32`. Add the resulting 64 hexadecimal characters as `OWNER_SESSION_SECRET`, also as a **Secret** in the same environment.
4. Redeploy the selected environment so the new deployment picks up the values. Open the property page and verify that the PIN unlocks the demonstration report.

Keep both values in server-side environment configuration. A missing or malformed value keeps the owner area locked. [Vercel environment variables](https://vercel.com/docs/environment-variables)

## Sessions and revocation

The server verifies the PIN and issues a signed cookie for the property. The cookie is `HttpOnly`, `Secure` and `SameSite=Lax`. The server validates the signature, property and expiry before rendering the report. Sessions expire eight hours after sign-in. Signing out clears the cookie in the current browser. A copied cookie can still grant access until it expires or the PIN or signing secret changes.

To change the PIN, replace `OWNER_PIN_01U_1126` in Vercel and redeploy. Changing the PIN invalidates the property's sessions on the new deployment. To disable access entirely, remove the PIN variable and redeploy. Replacing `OWNER_SESSION_SECRET` and redeploying invalidates sessions for all properties on that deployment.

Vercel environment changes apply to new deployments. Restrict or remove access to older deployment URLs that still have the previous credentials when revoking access. [Vercel environment variables](https://vercel.com/docs/environment-variables)

## Rate limiting and report contents

The server limits each property to five failed attempts per client address and 30 failed attempts overall per process in a 15-minute window. Requests without a trusted client address share a bucket. Reaching the property limit temporarily blocks sign-in on that process. The counters live in memory and reset on process restart. Vercel serverless instances keep independent counters, so the limits provide basic protection on a warm instance only.

A six-digit PIN has one million possible values. Keep the report limited to fictional data while persistent protection against guessing is unavailable. Real owner reports require a separate security review before activation.

The document list contains fictional entries. Future confidential Google Drive files must use **Restricted** sharing granted to the relevant owner's individual email address. Never choose **Anyone with the link** for those files. Google Drive verifies its own permissions independently of the website PIN.
