# Owner PIN access

The public page for offer `01U-1126` is available at `/pl/oferta/01U-1126`. The owner PIN opens the dashboard and its Dokumenty section. Reports use fictional data by default. A configured Google Drive folder link appears in Dokumenty after sign-in.

## Set up the persistent PIN limiter

1. Sign in to the Upstash Console. Open **Redis → + Create Database** and give the Production database a dedicated name such as `serpak-owner-pin-production`. Select a **Primary Region** near the Vercel functions, leave **Read Regions** empty, choose a plan and create the database. Keep **Eviction** disabled so active limits remain in place. [Create a Redis database](https://upstash.com/docs/redis/overall/getstarted) · [Upstash eviction](https://upstash.com/docs/redis/features/eviction)
2. Open that database and copy the **HTTPS** REST endpoint and the writable **Token** from its connection details. The limiter needs permission to execute a script that records failures. [Upstash REST credentials](https://upstash.com/docs/redis/features/restapi#get-started)
3. In the Vercel project, open **Settings → Environment Variables**. Add the HTTPS endpoint as `UPSTASH_REDIS_REST_URL` and the writable token as `UPSTASH_REDIS_REST_TOKEN`. Select **Production** for both and use the **Secret** type for the token. All Production instances must use the same database. Select **Enable access to System Environment Variables** so Vercel supplies `VERCEL=1` at runtime. [Vercel environment variables](https://vercel.com/docs/environment-variables) · [Vercel system environment variables](https://vercel.com/docs/environment-variables/system-environment-variables#enable-system-environment-variables)
4. Create a separate Upstash database for Preview testing and repeat the Vercel setup with the **Preview** scope. Use separate PINs and a separate signing secret for Preview. [Vercel Secret variables](https://vercel.com/docs/environment-variables/sensitive-environment-variables)

## Configure the first property on Vercel

1. In the project's Vercel dashboard, open **Settings → Environment Variables**. Choose **Production** for the public deployment. If testing in **Preview**, use separate values scoped to that environment.
2. Add `OWNER_PIN_01U_1126` as a **Secret** (formerly **Sensitive**). For future properties, use `OWNER_PIN_` followed by the offer number with its hyphen replaced by `_`. Set it to a randomly chosen PIN of exactly six digits `0`–`9`. Leading zeroes are valid. Use a unique PIN for each property.
3. Keep the existing `OWNER_SESSION_SECRET` or generate one with `openssl rand -hex 32` for a new environment. Store the 64 hexadecimal characters as a **Secret** in the same environment. Use the same value across instances and deployments in that environment.
4. Configure both Upstash variables before releasing the code so new PIN sign-ins are available on the first deployment. Leave `OWNER_REPORTS_MODE` unset or set it to `demo`. When you deploy the reviewed code, open the property page and verify that the PIN unlocks the demonstration report.

Keep the PIN, signing secret and Redis credentials in server-side environment configuration. Use the variable names as shown, without a `NEXT_PUBLIC_` prefix. A missing or malformed PIN or signing secret keeps the owner area locked. [Vercel environment variables](https://vercel.com/docs/environment-variables)

## Set up the owner's Google Drive folder

1. Create a dedicated folder in Google Drive for each property. Put only files intended for that property's owner in the folder. Keep internal agency folders private.
2. Open **Share** and set **General access** to **Restricted**. Keep public link sharing disabled.
3. Grant **Viewer** access only to the owner's individual Google account email address and copy the folder link.
4. In **Settings → Environment Variables** on Vercel, add the HTTPS folder link as the optional server-side value `OWNER_DRIVE_FOLDER_01U_1126`. For future properties, use `OWNER_DRIVE_FOLDER_` followed by the offer number with its hyphen replaced by `_`. Keep folder URLs out of GitHub.
5. Redeploy the intended environment to activate the setting.
6. On the property page, sign in with the PIN and open **Otwórz dokumenty w Google Drive**. Verify that the intended owner can browse and download the shared files while signed into their Google account. Check that a Google account without permission is denied access by Drive.

The PIN unlocks the website dashboard. Google Drive separately checks the Google account's access to the folder. The agency manages sharing manually in Drive. The website does not verify or manage Drive permissions and needs no Google credentials.

To revoke access, remove the owner's permission in Google Drive. This also applies to previously copied links. To remove the dashboard link, delete the property's `OWNER_DRIVE_FOLDER_…` variable in Vercel and redeploy.

## Sessions and revocation

The property URL already uses `01U-1126`, the identifier used to scope owner cookies, session signatures and Redis rate limits. When replacing legacy `01U/1126` in the workbook and Sanity, keep the existing PIN and Drive environment variables, signing secret and Redis database. Existing sessions keep their original expiry.

The server verifies the PIN and the persistent limit before issuing a signed cookie for the property. The cookie is `HttpOnly`, `Secure` and `SameSite=Lax`. The server validates the signature, property and expiry before rendering the report. Existing demo sessions continue to work in demo mode through their original expiry. Switching to `sheet` requires signing in again with Redis active. Sessions expire eight hours after sign-in. Signing out clears the cookie in the current browser. A copied cookie can still grant access until it expires or the PIN or signing secret changes.

To change the PIN, replace `OWNER_PIN_01U_1126` in Vercel and redeploy. Changing the PIN invalidates the property's sessions on the new deployment. To disable access entirely, remove the PIN variable and redeploy. Replacing `OWNER_SESSION_SECRET` and redeploying invalidates sessions for all properties on that deployment.

Vercel environment changes apply to new deployments. Restrict or remove access to older deployment URLs that still have the previous credentials when revoking access. [Vercel environment variables](https://vercel.com/docs/environment-variables)

## Rate limits and security limitations

Redis enforces five failed attempts per address per property and 30 failed attempts per property over the preceding 15 minutes. A single atomic Redis operation checks both limits and records an incorrect PIN. All Vercel instances configured for the environment share these limits. If Redis is missing or unavailable, new PIN sign-ins are unavailable in both modes. Existing sheet sessions keep access to their Google Drive link and logout while Redis is unavailable. The report itself shows as unavailable.

The server uses a single valid IP address from Vercel's `x-vercel-forwarded-for` header. Requests without a usable Vercel address share an address bucket per property, including local requests. People behind a shared NAT or proxy can also share an address limit. Redis receives keyed hashes of addresses derived from `OWNER_SESSION_SECRET`. [Vercel request headers](https://vercel.com/docs/headers/request-headers#x-vercel-forwarded-for)

A six-digit PIN has one million possible values. Reaching either limit also blocks correct PIN submissions for the affected address or property until enough failures expire. Someone who reaches the property-wide limit can temporarily block new sign-ins for all owners of that property. Replacing the Redis database or deleting its limiter keys resets the stored failure history. Rotating the signing secret also changes the address hashes. See the [manual checklist for enabling live reports](owner-reports.md#manually-activate-production-sheet-reports).
