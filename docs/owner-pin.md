# Owner PIN access

The public page for offer `01U/1126` is available at `/pl/oferta/01U-1126`. The owner PIN opens the dashboard with a fictional report and a Dokumenty section. A configured Google Drive folder link appears in Dokumenty after sign-in.

## Configure the first property on Vercel

1. In the project's Vercel dashboard, open **Settings → Environment Variables**. Choose **Production** for the public deployment. If testing in **Preview**, use separate values scoped to that environment.
2. Add `OWNER_PIN_01U_1126` as a **Secret** (formerly **Sensitive**). Set it to a randomly chosen PIN of exactly six digits `0`–`9`. Leading zeroes are valid. Use a unique PIN for each property.
3. Generate a signing secret with `openssl rand -hex 32`. Add the resulting 64 hexadecimal characters as `OWNER_SESSION_SECRET`, also as a **Secret** in the same environment.
4. Redeploy the selected environment so the new deployment picks up the values. Open the property page and verify that the PIN unlocks the demonstration report.

Keep both values in server-side environment configuration. A missing or malformed value keeps the owner area locked. [Vercel environment variables](https://vercel.com/docs/environment-variables)

## Set up the owner's Google Drive folder

1. Create a dedicated folder in Google Drive for each property. Put only files intended for that property's owner in the folder. Keep internal agency folders private.
2. Open **Share** and set **General access** to **Restricted**. Keep public link sharing disabled.
3. Grant **Viewer** access only to the owner's individual Google account email address and copy the folder link.
4. In **Settings → Environment Variables** on Vercel, add the HTTPS folder link as the optional server-side value `OWNER_DRIVE_FOLDER_01U_1126`. For future properties, use `OWNER_DRIVE_FOLDER_` followed by the offer number with `/` replaced by `_`. Keep folder URLs out of GitHub.
5. Redeploy the intended environment to activate the setting.
6. On the property page, sign in with the PIN and open **Otwórz dokumenty w Google Drive**. Verify that the intended owner can browse and download the shared files while signed into their Google account. Check that a Google account without permission is denied access by Drive.

The PIN unlocks the website dashboard. Google Drive separately checks the Google account's access to the folder. The agency manages sharing manually in Drive. The website does not verify or manage Drive permissions and needs no Google credentials.

To revoke access, remove the owner's permission in Google Drive. This also applies to previously copied links. To remove the dashboard link, delete the property's `OWNER_DRIVE_FOLDER_…` variable in Vercel and redeploy.

## Sessions and revocation

The server verifies the PIN and issues a signed cookie for the property. The cookie is `HttpOnly`, `Secure` and `SameSite=Lax`. The server validates the signature, property and expiry before rendering the report. Sessions expire eight hours after sign-in. Signing out clears the cookie in the current browser. A copied cookie can still grant access until it expires or the PIN or signing secret changes.

To change the PIN, replace `OWNER_PIN_01U_1126` in Vercel and redeploy. Changing the PIN invalidates the property's sessions on the new deployment. To disable access entirely, remove the PIN variable and redeploy. Replacing `OWNER_SESSION_SECRET` and redeploying invalidates sessions for all properties on that deployment.

Vercel environment changes apply to new deployments. Restrict or remove access to older deployment URLs that still have the previous credentials when revoking access. [Vercel environment variables](https://vercel.com/docs/environment-variables)

## Rate limiting and report contents

The server limits each property to five failed attempts per client address and 30 failed attempts overall per process in a 15-minute window. Requests without a trusted client address share a bucket. Reaching the property limit temporarily blocks sign-in on that process. The counters live in memory and reset on process restart. Vercel serverless instances keep independent counters, so the limits provide basic protection on a warm instance only.

A six-digit PIN has one million possible values. Keep the report limited to fictional data while persistent protection against guessing is unavailable. Real owner reports require a separate security review before activation.
