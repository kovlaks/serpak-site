# Owner reports in Google Sheets

SERPAKOWSKI can maintain several properties in one private spreadsheet. Each owner signs in on the property page with the existing six-digit PIN. Google Drive document folders use their own sharing permissions. See the [owner PIN and Drive setup](owner-pin.md).

Use `01U-1126` for the first property's rows and `/pl/oferta/01U-1126` for its website page. Use the canonical offer number from the listing in every row, preserving leading zeroes. The schema accepts two digits, an uppercase ASCII letter, a hyphen and four digits. Existing exact slash-separated numbers such as `01U/1126` identify the same property while rows are migrated.

## Spreadsheet template

Create the four tabs below, with the exact tab names and column order shown. Put the column headers in row 1 and paste each tab-separated block into cell A1 of its tab. Leave the column immediately following the last documented field empty. All example figures and entries are fictional.

Before pasting or entering dates, format `Statistics!G:G`, `Viewings!B:B`, and `Updates!B:B` as **Format → Number → Plain text**. Enter dates as `YYYY-MM-DD`, including leading zeroes. This keeps the API values independent of spreadsheet locale and date formats.

### Statistics

```tsv
offerId	olxViews	otodomViews	inquiries	scheduledViewings	completedViewings	updatedAt
01U-1126	128	74	9	3	2	2026-10-15
```

Maintain one row per property. Record OLX and Otodom views independently. The agency enters these counts manually. Use whole numbers greater than or equal to zero. Leave a metric blank when it is unknown and enter `0` for a confirmed zero. Set `updatedAt` to the date these statistics were last updated, or leave it blank if the date is unknown. An invalid metric or date excludes the row. When multiple valid statistics rows match one offer, the statistics for that offer are omitted until the duplicate is resolved.

### Viewings

```tsv
offerId	date	status	feedback
01U-1126	2026-10-12	Odbyta	Osoba oglądająca poprosiła o więcej informacji o warunkach najmu.
01U-1126	2026-10-16	Zaplanowana
```

Add one row per viewing. Update the row when its status changes. Enter a date and a short Polish status of up to 80 characters. Feedback is optional and limited to 500 characters. Keep feedback anonymous and leave out names, phone numbers, email addresses and identifying details. The dashboard shows up to 50 of the most recent valid viewings in chronological order.

### Progress

```tsv
offerId	stageId	state	note
01U-1126	preparation	done	Materiały do ogłoszenia są gotowe.
01U-1126	publication	done
01U-1126	marketing	done
01U-1126	viewings	current	Trwają prezentacje nieruchomości.
01U-1126	tenant-selection	pending
01U-1126	agreement	pending
01U-1126	handover	pending
```

Maintain one row per stage for each property. Set `state` to `done`, `current` or `pending`. Optionally add a note of up to 500 characters. The dashboard follows the rental workflow order shown in the template. An omitted or conflicting stage has no reported state. Edit the existing row to update a stage.

### Updates

```tsv
offerId	date	message
01U-1126	2026-10-15	Agencja zebrała informacje po pierwszych prezentacjach.
01U-1126	2026-10-09	Ogłoszenie zostało opublikowane.
```

Add one row per agency update. A date and message are required. The message can be up to 500 characters. The dashboard shows up to 50 of the most recent valid updates, newest first.

### Add another property

Add the property through the spreadsheet and configure its owner PIN and optional Drive folder. Add report rows in the four reporting tabs using the same canonical offer number with the hyphen. [Property catalog setup and publishing](property-catalog.md)

## Configure private Google access

1. In Google Cloud Console, select a project for this integration or create one under your organization's policy. Open the **Google Sheets API** in the API Library, confirm the selected project, and click **Enable**. [Sheets API in Google Cloud](https://console.cloud.google.com/apis/library/sheets.googleapis.com)
2. Open **IAM & Admin → Service Accounts → Create service account** in that project. Give the account a name such as `owner-reports-reader`. Skip the optional project roles and user-access grants. Save the account and copy its service-account email address. [Create a service account](https://cloud.google.com/iam/docs/service-accounts-create)
3. Open the service account, go to **Keys → Add key → Create new key**, select **JSON**, then click **Create**. Keep the downloaded key outside the repository. If organization policy blocks service-account key creation, ask your Google Cloud administrator for an approved setup. [Create a service-account key](https://cloud.google.com/iam/docs/keys-create-delete)
4. Open the spreadsheet and click **Share**. Set **General access** to **Restricted**. Add the service-account email as a **Viewer**. Share only this reporting spreadsheet with the dedicated account. Keep **File → Share → Publish to web** disabled. Owners use their PIN to see the website report and need no direct spreadsheet access. [Google Drive sharing](https://support.google.com/drive/answer/2494822)
5. Copy the spreadsheet ID from the URL `https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit`. Use only the ID. The server requests the OAuth scope `https://www.googleapis.com/auth/spreadsheets.readonly`. [Sheets API scopes](https://developers.google.com/workspace/sheets/api/scopes)

## Server configuration

| Variable | Value |
| --- | --- |
| `OWNER_REPORTS_MODE` | `demo` when unset. Set `sheet` explicitly to request private Sheets data. |
| `OWNER_REPORTS_SHEET_ID` | ID of the private spreadsheet. Required for the property catalog in every mode and for live reports in `sheet` mode. |
| `OWNER_REPORTS_GOOGLE_CREDENTIALS` | Service-account JSON as a single-line secret, preserving the JSON escapes in `private_key`. Required for the property catalog in every mode and for live reports in `sheet` mode. |
| `UPSTASH_REDIS_REST_URL` | HTTPS REST endpoint for this environment's dedicated Upstash database. |
| `UPSTASH_REDIS_REST_TOKEN` | Writable REST token from that database. Store as a Vercel Secret. |
| `OWNER_SESSION_SECRET` | Stable, 64-character hexadecimal signing secret for the environment. Store as a Vercel Secret. |
| `OWNER_PIN_01U_1126` | Six-digit PIN for offer `01U-1126`. Store each property's PIN as its own Vercel Secret. |

Keep these variables server-side. Keep credential files, private keys and secret values out of Git, logs and support messages. Use names without the `NEXT_PUBLIC_` prefix. Keep owner reporting data in the restricted spreadsheet and use only fictional rows in repository templates and test fixtures. See the [complete Redis and Vercel setup](owner-pin.md#set-up-the-persistent-pin-limiter).

To run a local test, use a spreadsheet containing fictional data, a separate test Upstash database and disposable owner access settings. Prepare the four report tabs and the three catalog tabs with `01U-1126` marked `active` for the PIN below. Point `jq` at the downloaded key file outside the repository. Enter the test database's writable REST token at the prompt. [Catalog spreadsheet schema](property-catalog.md#prepare-the-workbook)

```bash
export OWNER_REPORTS_MODE=sheet
export OWNER_REPORTS_SHEET_ID='replace-with-the-fictional-spreadsheet-id'
export OWNER_REPORTS_GOOGLE_CREDENTIALS="$(jq -c . /path/outside/repository/service-account.json)"
export OWNER_PIN_01U_1126=809517
export OWNER_SESSION_SECRET="$(openssl rand -hex 32)"
export UPSTASH_REDIS_REST_URL='https://replace-with-the-test-endpoint.upstash.io'
read -rs -p 'Test Redis REST token ' UPSTASH_REDIS_REST_TOKEN
printf '\n'
export UPSTASH_REDIS_REST_TOKEN
npm run dev
```

Open the property page and sign in with the local PIN. To return to the demonstration report, stop the dev server, set `OWNER_REPORTS_MODE=demo` or unset it, then restart the server. The demonstration report labels its figures, dates and entries as fictional. Keep the spreadsheet ID and credentials for the property catalog and keep Redis configured for PIN sign-in.

## Manually activate Production sheet reports

The steps below apply to the first activation of live reports. Existing live reports use the current server settings during identifier migration. [Workbook migration](property-catalog.md#migrate-the-pilot-identifier-after-deployment)

1. Use a protected Vercel Preview with separate Redis credentials, PINs, signing secret and a restricted spreadsheet containing fictional catalog and reporting data. Scope `OWNER_REPORTS_MODE=sheet`, `OWNER_REPORTS_SHEET_ID` and `OWNER_REPORTS_GOOGLE_CREDENTIALS` to that Preview. Use the **Secret** type for the Google credentials. Apply the settings on a new Preview deployment of the reviewed code. [Vercel environment variables](https://vercel.com/docs/environment-variables)
2. Verify that a signed-out request shows no report and a correct PIN opens only the intended offer's rows. Check that a fictional row tagged to a different offer stays hidden. Check logout and the Drive link.
3. On the Preview, submit five incorrect PINs and verify that the next submission, even with the correct PIN, is blocked until a failure expires. On an isolated Preview deployment with the Redis token removed, check that sign-in is unavailable. With Redis restored, temporarily rename a reporting tab such as `Viewings` in the Preview workbook. Verify that a signed-in owner sees the report unavailable message, then restore the tab name.
4. Before releasing the reviewed code to Production, confirm the catalog has been seeded and the dedicated Production Redis variables, per-property PINs and signing secret are in place. For a first rollout of live reports, start with `OWNER_REPORTS_MODE` unset or set to `demo`. Verify that a new sign-in opens the demonstration report on the released deployment.
5. Before enabling private data, restrict or remove public access to older deployments that accept the same PINs without Redis. If those deployments must remain public, rotate the Production PINs to unique values never used on them. Confirm the existing `OWNER_REPORTS_SHEET_ID` and `OWNER_REPORTS_GOOGLE_CREDENTIALS` point to the restricted Production workbook and its dedicated Viewer service account.
6. Set `OWNER_REPORTS_MODE=sheet` in the **Production** scope and redeploy manually to apply it. If you have an existing demo session, sign out and enter the PIN again to open the sheet report. Verify the report for the intended property, logout and document access.
7. To return to the demonstration report, set `OWNER_REPORTS_MODE=demo` in **Production** and redeploy. Keep the spreadsheet ID and credentials for the property catalog and keep Redis configured for PIN sign-ins. Restrict or remove access to older sheet-enabled deployment URLs when rolling back or revoking access.

## How updates appear

In `sheet` mode, the server verifies the signed PIN session for the requested property and checks Redis availability before reading Sheets. It reads through the backend service account and renders only validated rows for that exact offer. Changes appear on the next authenticated page load or refresh. Each report request reads from Sheets without caching. A Redis, Sheets or credentials error shows the report as unavailable. Invalid rows are omitted and missing metrics stay missing. The update date beside the statistics comes only from `Statistics.updatedAt`.

Treat the reporting spreadsheet as agency-only. The dedicated service account has read access to the whole shared spreadsheet, and the website enforces property isolation when it selects and renders rows. Agency staff are responsible for keeping entries anonymous and assigning each row to the correct offer. The document folder continues to enforce its own Google Drive permissions.
