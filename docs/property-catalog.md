# Add and manage rental properties

The Polish property pages use the private Google Sheets workbook already configured for owner reports. A property with offer number `02U/1226` opens at `/pl/oferta/02U-1226` when published. Property pages are accessible to anyone with the URL. They carry `noindex, nofollow` and are outside the site navigation and sitemap. The homepage video lookup continues to use its existing registry.

## Prepare the workbook

Use the reporting workbook selected by `OWNER_REPORTS_SHEET_ID`. Keep the workbook **Restricted**, disable **Publish to web**, and keep the reporting service account as a **Viewer**. Agency staff edit the workbook. Owners use their PIN to see their own report on the website. [Service-account setup](owner-reports.md#configure-private-google-access)

Create tabs named `Properties`, `Media` and `Features`. Put the headers in row 1 in the order shown. The `Properties` tab has an additional optional eighth column `availabilityStatus` after `description`. The app accepts both the previous seven-column header and the new eight-column header during migration. Use one row per record, starting in row 2. Format `offerId` columns as **Plain text**. Use the same exact offer number in all seven tabs. The format is two digits, an uppercase ASCII letter, `/` and four digits. Keep `Statistics`, `Viewings`, `Progress` and `Updates` with their existing headers and formats. [Reporting schemas](owner-reports.md#spreadsheet-template)

Only enter information intended for the public page in the three catalog tabs. Keep PINs, signing keys, service-account credentials and owner document URLs in server-side configuration. Keep statistics, viewings, progress and agency updates in the reporting tabs.

The examples below use a fictional offer number, address, image URLs and video ID. Paste each tab-separated block into cell A1 of the matching tab and replace the example values. Leave the column immediately following the last documented field empty. The site trims surrounding whitespace from display text before checking character limits.

### Properties

```tsv
offerId	status	streetAddress	city	country	rent	description	availabilityStatus
02U/1226	draft	ul. Przykładowa 22	Warszawa	Polska	4 300 zł / miesiąc	Jasne mieszkanie z balkonem i osobną kuchnią.	available
```

| Column | Accepted value |
| --- | --- |
| `offerId` | Required canonical offer number, for example `02U/1226`. |
| `status` | Required. Use exactly `draft`, `active` or `archived`. Only `active` publishes a page. |
| `streetAddress` | Required text, up to 180 characters. Enter the street and building number. |
| `city` | Required text, up to 100 characters. |
| `country` | Required text, up to 100 characters. |
| `rent` | Optional text, up to 100 characters. Include currency and billing period as they should appear on the page. Format the column as **Plain text**. |
| `description` | Optional text, up to 4,000 characters. Format the column as **Plain text**. |
| `availabilityStatus` | Optional public availability badge. Use `available` (Dostępne), `reserved` (Zarezerwowane), `signed` (Umowa podpisana), or `rented` (Wynajęte). Leave empty to show no badge. |

The existing `status` controls **publication** (`draft`, `active`, `archived`), independently of `availabilityStatus`, which controls the **public badge** above the offer number and street address. An unknown availability value shows no badge rather than implying the property is available. To edit availability, use the validation dropdown in column H of the Production sheet. No redeployment is needed when changing the value.

Keep exactly one row per offer number across all statuses. A duplicate, a conflicting row or a second form of the same number with different case or surrounding whitespace hides the offer until the conflict is resolved. An invalid field hides the offer. Blank optional fields show the existing placeholders.

### Media

```tsv
offerId	type	urlOrVideoId	altText	displayOrder
02U/1226	photo	https://lh3.googleusercontent.com/d/FICTIONAL_PHOTO_ID	Salon z wyjściem na balkon	10
02U/1226	floorplan	https://lh3.googleusercontent.com/d/FICTIONAL_PLAN_ID	Rzut mieszkania z dwoma pokojami	10
02U/1226	youtube	FakeVideo01		10
```

| Column | Accepted value |
| --- | --- |
| `offerId` | Required canonical offer number matching the property. |
| `type` | Required. Use exactly `photo`, `floorplan` or `youtube`. |
| `urlOrVideoId` | Required. For images use a validated HTTPS URL. For YouTube use the 11-character video ID, allowing ASCII letters, digits, underscores and hyphens. |
| `altText` | Required for images and optional for YouTube, up to 200 characters. Describe the image in Polish. |
| `displayOrder` | Required whole number from 0 to 9,007,199,254,740,991. Use a numeric cell or plain digits without spaces or leading zeroes. Use small numbers such as 10, 20 and 30 to leave room for later additions. Lower numbers appear first and sheet row order breaks ties. |

The built-in image format is `https://lh3.googleusercontent.com/d/PUBLIC_FILE_ID` without a query string. The file ID uses 1–200 ASCII letters, digits, underscores or hyphens. Use only a separate file cleared for public viewing. Verify the URL displays the image in a private browser window. You can configure additional exact HTTPS image hosts using `PROPERTY_MEDIA_HOSTS`. Approve only hosts you trust to serve public images directly. Enter URLs of up to 2,048 characters without credentials, a custom port or a fragment. The visitor's browser loads the image without sending the property page's address as a referrer. Keep public image links separate from the restricted owner folders. No paid media service is required.

Invalid rows are skipped. The page shows up to 24 different photos, using the first photo as the main image, plus the first valid floor plan and YouTube video in display order. Leave the tab header-only if no media is ready. Missing photos and floor plans show the existing placeholders. The page opens without a video.

### Features

```tsv
offerId	label	value	displayOrder
02U/1226	Powierzchnia	52 m²	10
02U/1226	Pokoje	2 pokoje	20
```

| Column | Accepted value |
| --- | --- |
| `offerId` | Required canonical offer number matching the property. |
| `label` | Required text, up to 80 characters. Use a unique label per property. |
| `value` | Required text, up to 250 characters. Format the column as **Plain text**, particularly for numeric values and units. |
| `displayOrder` | Required whole number in the same range and order as in `Media`. |

The page displays up to 50 valid features and keeps the first valid occurrence of a repeated label in display order. Leave the tab header-only when there are no features. Keep the header row in every tab.

## Configure owner access on Vercel

In **Settings → Environment Variables**, choose the scope for the intended deployment. Properties with public content can be published before owner access is configured. To enable owner access for the example offer, add a unique random PIN of exactly six digits as the Vercel Secret `OWNER_PIN_02U_1226`. Leading zeroes are valid. To derive the variable suffix, replace the slash in the canonical offer number with an underscore. Use a hyphen in the public route.

| Variable | Setting |
| --- | --- |
| `OWNER_REPORTS_MODE` | Keep `sheet` for live owner reporting. |
| `OWNER_REPORTS_SHEET_ID` | ID of the private workbook containing all seven tabs. Copy the ID between `/d/` and `/edit` in its URL. |
| `OWNER_REPORTS_GOOGLE_CREDENTIALS` | Existing service-account JSON, stored as a Vercel Secret. Preserve the JSON escapes in `private_key`. |
| `OWNER_PIN_02U_1226` | New property's six-digit PIN, stored as a Vercel Secret. Keep `OWNER_PIN_01U_1126` for the first property. |
| `OWNER_SESSION_SECRET` | Existing 64-character hexadecimal signing secret, stored as a Vercel Secret. Keep the existing value to preserve current sessions. |
| `UPSTASH_REDIS_REST_URL` | Existing HTTPS REST endpoint for this deployment scope. |
| `UPSTASH_REDIS_REST_TOKEN` | Existing writable token for that Upstash database, stored as a Vercel Secret. |
| `VERCEL` | Enable access to Vercel System Environment Variables so Vercel supplies `VERCEL=1` and the limiter can use the Vercel-provided client address. |
| `OWNER_DRIVE_FOLDER_02U_1226` | Optional HTTPS Google Drive folder URL for the new property. Keep `OWNER_DRIVE_FOLDER_01U_1126` for the first property. |
| `PROPERTY_MEDIA_HOSTS` | Optional comma-separated list of exact HTTPS image hostnames, such as `images.example.com,photos.example.com`. Wildcards are unsupported. The allowlist excludes `drive.google.com` and `docs.google.com`. |

After adding or changing any environment variable, manually **Redeploy** the intended environment so it receives the new configuration. Use separate credentials, a signing secret, PINs and an Upstash database for a protected Preview. Keep all variables server-side and omit the `NEXT_PUBLIC_` prefix. The PIN limits remain five failures per address for a property and 30 failures total for a property within 15 minutes. A Redis outage blocks new sign-ins. [Owner PIN and Upstash setup](owner-pin.md)

### Set up Google Drive documents

1. Create a dedicated folder for the property's owner documents. Under **Share**, set **General access** to **Restricted** and grant **Viewer** access to the owner's individual Google account.
2. Copy the folder link, such as `https://drive.google.com/drive/folders/FICTIONAL_FOLDER_ID`. Add it as `OWNER_DRIVE_FOLDER_02U_1226` in the same Vercel scope as the property's PIN and redeploy that environment.
3. Sign in on the property page and follow the link from **Dokumenty**. Verify that Google Drive grants access to the intended account. Google Drive evaluates folder permissions independently of the website session. The website displays the link only inside the authenticated dashboard.

Manage access and revocation in Google Drive. Removing the Vercel variable and redeploying removes the dashboard link. To revoke access to already copied folder links, remove the owner's Google Drive permission. [Drive setup and revocation](owner-pin.md#set-up-the-owners-google-drive-folder)

## Migrate `01U/1126` before rollout

1. Prepare a protected Preview with a separate restricted workbook, Upstash database, test owner permissions and fictional reporting data.
2. Before deploying the reviewed code to Preview, add the three catalog tabs to its workbook. Add one `Properties` row for `01U/1126` with status `active` and use the existing address `ul. Pieskowa Skała 15`, `Warszawa`, `Polska`. Leave `rent` and `description` blank to keep the current placeholders. Add a `Media` row for `01U/1126` with type `youtube`, ID `Xm7hcoBWiHQ` and `displayOrder` of `10`. Leave the other media and features empty to keep the current presentation. [Existing video registry](../lib/property-video/registry.ts)
3. Verify `/pl/oferta/01U-1126` in Preview. Check the address, video and Polish homepage video lookup. Verify that a signed-out request shows no owner report or Drive link, then sign in and check the test report and folder. Add a fictional second offer and verify that it appears through its own route with an `active` row.
4. Before releasing the reviewed code, add the verified catalog rows and all three headers to the existing Production workbook. Keep the four reporting tabs and their rows tagged `01U/1126`. Keep the current PIN, Drive folder variable, signing secret, Redis configuration and report variables. Keep the current deployment in place until the catalog rows and service-account access have been checked.
5. After the manual release, repeat the first-offer check at `/pl/oferta/01U-1126` and verify the Polish homepage lookup. If the catalog is unavailable, the route returns 404. Use the rollback below if the first offer cannot be restored by correcting the workbook or service access.

## Publish another property

1. Add one `Properties` row with a new offer number and set its status to `draft`. Enter the address and any rent and description ready for publication.
2. Add any optional `Media` and `Features` rows. Check each public image URL and the intended YouTube ID. Add private report rows to the four reporting tabs under the same canonical offer number.
3. Configure the new property's PIN and optional Drive folder as described above, then redeploy to activate those environment variables. Reuse the existing Sheets, session and Upstash configuration for this deployment scope.
4. Change the `Properties` row to `active`. Allow the catalog cache to refresh, then open the exact property URL. Verify the signed-out presentation and check that signing in opens only that property's report and document link. Sign out after checking.

Edit the existing rows to update an active property's content. The server batches the three catalog tabs and caches a successful catalog read for 30 seconds in each warm server process. After that interval the next request refreshes it, and requests in the same process share an in-progress refresh. If a catalog read fails, affected pages return 404 and the process retries on the first request after a five-second failure cache. The server serves no stale catalog after a failed refresh. Report edits appear on the next authenticated page load, with private report reads uncached. These spreadsheet edits require no redeploy. Manually redeploy for changes to PINs, Drive URLs or other Vercel environment variables.

To unpublish an offer, change its `Properties.status` to `archived`. Once the catalog refreshes, the property URL returns 404. Keep its record and offer number for reference. Allocate a different offer number to each new property, since reports, PINs, sessions and document links use the offer number as their key.

## Troubleshooting and rollback

| Symptom | Check |
| --- | --- |
| The new URL returns 404 | Wait for the refresh interval and check the URL uses `-`. Check the sheet tab names, exact headers, canonical offer number, required fields and `active` status. Resolve conflicting rows for the same offer. |
| An image, floor plan or video is missing | Check the `Media` row's offer number, type, alternative text and order. Open the image URL without signing in to verify it serves a public image. For YouTube, use the video ID and check that the video can be embedded. |
| The owner PIN will not unlock | Confirm the Vercel scope, exact variable name, six-digit value, signing secret and Upstash settings. Check the deployment applied the values. If an attempt limit is active, wait for failures in the 15-minute window to expire. |
| The Drive link is missing or Google Drive denies access | Verify the signed-in offer, the configured HTTPS folder link and the applied Vercel scope. Check the recipient's Google account and access on the folder in Drive. |
| The owner report is unavailable | Confirm `OWNER_REPORTS_MODE=sheet`, Redis availability and the service account's **Viewer** access to the configured workbook. Validate the four reporting tabs and their exact offer numbers. Sign in again if the environment recently switched to `sheet` mode. Live report failure shows an unavailable state. |
| Multiple property URLs return 404 | Check that the Sheets API is enabled, the service account retains access and the exact three catalog tabs exist. Inspect the workbook's headers and check Google API quota and service status. |

For an incorrect catalog edit, restore the previous cells or set the affected offer back to `draft` while correcting its rows. Leave the working deployment and private reporting data in place. For a release-level issue, manually roll back to the last verified deployment in Vercel and verify the first offer and its owner dashboard again. The old deployment uses its original environment settings. Review access to older deployment URLs if the rollback involves secret rotation or revoked owner access.
