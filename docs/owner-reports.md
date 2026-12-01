# Owner reports in Google Sheets

SERPAKOWSKI can maintain several properties in one private spreadsheet. Each owner signs in on the property page with the existing six-digit PIN. Google Drive document folders use their own sharing permissions. See the [owner PIN and Drive setup](owner-pin.md).

The first property uses the offer number `01U/1126` in the spreadsheet and the page `/pl/oferta/01U-1126` on the website. Use the canonical offer number from the property listing in every row. The schema accepts two digits, an uppercase ASCII letter, a slash, and four digits. Match the exact offer number, including any leading zeroes.

## Spreadsheet template

Create the four tabs below, with the exact tab names and column order shown. Put the column headers in row 1 and paste each tab-separated block into cell A1 of its tab. Leave the column immediately following the last documented field empty. All example figures and entries are fictional.

Before pasting or entering dates, format `Statistics!G:G`, `Viewings!B:B`, and `Updates!B:B` as **Format → Number → Plain text**. Enter dates as `YYYY-MM-DD`, including leading zeroes. This keeps the API values independent of spreadsheet locale and date formats.

### Statistics

```tsv
offerId	olxViews	otodomViews	inquiries	scheduledViewings	completedViewings	updatedAt
01U/1126	128	74	9	3	2	2026-10-15
```

Maintain one row per property. Record OLX and Otodom views independently. The agency enters these counts manually. Use whole numbers greater than or equal to zero. Leave a metric blank when it is unknown and enter `0` for a confirmed zero. Set `updatedAt` to the date these statistics were last updated, or leave it blank if the date is unknown. An invalid metric or date excludes the row. When multiple valid statistics rows match one offer, the statistics for that offer are omitted until the duplicate is resolved.

### Viewings

```tsv
offerId	date	status	feedback
01U/1126	2026-10-12	Odbyta	Osoba oglądająca poprosiła o więcej informacji o warunkach najmu.
01U/1126	2026-10-16	Zaplanowana
```

Add one row per viewing. Update the row when its status changes. Enter a date and a short Polish status of up to 80 characters. Feedback is optional and limited to 500 characters. Keep feedback anonymous and leave out names, phone numbers, email addresses and identifying details. The dashboard shows up to 50 of the most recent valid viewings in chronological order.

### Progress

```tsv
offerId	stageId	state	note
01U/1126	preparation	done	Materiały do ogłoszenia są gotowe.
01U/1126	publication	done
01U/1126	marketing	done
01U/1126	viewings	current	Trwają prezentacje nieruchomości.
01U/1126	tenant-selection	pending
01U/1126	agreement	pending
01U/1126	handover	pending
```

Maintain one row per stage for each property. Set `state` to `done`, `current` or `pending`. Optionally add a note of up to 500 characters. The dashboard follows the rental workflow order shown in the template. An omitted or conflicting stage has no reported state. Edit the existing row to update a stage.

### Updates

```tsv
offerId	date	message
01U/1126	2026-10-15	Agencja zebrała informacje po pierwszych prezentacjach.
01U/1126	2026-10-09	Ogłoszenie zostało opublikowane.
```

Add one row per agency update. A date and message are required. The message can be up to 500 characters. The dashboard shows up to 50 of the most recent valid updates, newest first.

### Add another property

1. Make the property available through the existing public property registry and listing configuration in `lib/properties.ts`.
2. Set up a unique PIN for that property using the [owner PIN configuration](owner-pin.md). Configure its Drive folder separately if needed.
3. Add rows under the new property's canonical offer number in the same four tabs. Use the offer number with the slash in each row. Once the property's page and PIN are configured, changes to its report go through the spreadsheet without a code change.

## Configure private Google access

1. In Google Cloud Console, select a project for this integration or create one under your organization's policy. Open the **Google Sheets API** in the API Library, confirm the selected project, and click **Enable**. [Sheets API in Google Cloud](https://console.cloud.google.com/apis/library/sheets.googleapis.com)
2. Open **IAM & Admin → Service Accounts → Create service account** in that project. Give the account a name such as `owner-reports-reader`. Skip the optional project roles and user-access grants. Save the account and copy its service-account email address. [Create a service account](https://cloud.google.com/iam/docs/service-accounts-create)
3. Open the service account, go to **Keys → Add key → Create new key**, select **JSON**, then click **Create**. Keep the downloaded key outside the repository. If organization policy blocks service-account key creation, ask your Google Cloud administrator for an approved setup. [Create a service-account key](https://cloud.google.com/iam/docs/keys-create-delete)
4. Open the spreadsheet and click **Share**. Set **General access** to **Restricted**. Add the service-account email as a **Viewer**. Share only this reporting spreadsheet with the dedicated account. Keep **File → Share → Publish to web** disabled. Owners use their PIN to see the website report and need no direct spreadsheet access. [Google Drive sharing](https://support.google.com/drive/answer/2494822)
5. Copy the spreadsheet ID from the URL `https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit`. Use only the ID. The server requests the OAuth scope `https://www.googleapis.com/auth/spreadsheets.readonly`. [Sheets API scopes](https://developers.google.com/workspace/sheets/api/scopes)

## Server configuration

| Variable | Value |
| --- | --- |
| `OWNER_REPORTS_MODE` | `demo` by default. `sheet` enables spreadsheet reads in local development for fictional test data. |
| `OWNER_REPORTS_SHEET_ID` | ID of the private spreadsheet. Required in `sheet` mode. |
| `OWNER_REPORTS_GOOGLE_CREDENTIALS` | Service-account JSON as a single-line secret, preserving the JSON escapes in `private_key`. Required in `sheet` mode. |

Keep all three variables server-side. Keep credential files, private keys and secret values out of Git, logs and support messages. Use names without the `NEXT_PUBLIC_` prefix. Keep owner reporting data in the restricted spreadsheet and use only fictional rows in repository templates and test fixtures.

To run a local test with an explicitly shared spreadsheet containing only fictional data, start the app with disposable owner access settings. Point `jq` at the downloaded key file outside the repository.

```sh
export OWNER_REPORTS_MODE=sheet
export OWNER_REPORTS_SHEET_ID='replace-with-the-fictional-spreadsheet-id'
export OWNER_REPORTS_GOOGLE_CREDENTIALS="$(jq -c . /path/outside/repository/service-account.json)"
export OWNER_PIN_01U_1126=809517
export OWNER_SESSION_SECRET="$(openssl rand -hex 32)"
npm run dev
```

Open the property page and sign in with the local PIN. To return to the demonstration report, stop the dev server, run `unset OWNER_REPORTS_SHEET_ID OWNER_REPORTS_GOOGLE_CREDENTIALS`, set `OWNER_REPORTS_MODE=demo` or unset it, then restart the server. The demonstration report works without Google credentials and labels its figures, dates and entries as fictional.

## How updates appear and when live data can be used

After the server verifies the PIN session for the requested property, it reads the spreadsheet using the backend service account and only renders validated rows for that exact offer. In sheet mode, changes appear on the next authenticated page load or refresh. Each report request reads from Sheets without caching. A sheet or credentials error produces an unavailable state. Invalid rows are omitted and missing metrics stay missing. The update date beside the statistics comes only from `Statistics.updatedAt`.

The existing PIN attempt limits live in a single process. They reset when the process restarts, and separate instances keep independent counters. Until persistent brute-force protection is implemented and reviewed, keep spreadsheets used by the app fictional. The app blocks `sheet` mode in production builds, including Vercel Preview deployments and local `npm run start`. Setting `sheet` in those environments yields an unavailable report. Production stays in `demo` mode by default. Activation for confidential data requires a separate code change after the security review.

Treat the reporting spreadsheet as agency-only. The dedicated service account has read access to the whole shared spreadsheet, and the website enforces property isolation when it selects and renders rows. Agency staff are responsible for keeping entries anonymous and assigning each row to the correct offer. The document folder continues to enforce its own Google Drive permissions.
