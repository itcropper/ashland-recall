# Ashland Recall site

Three static pages, no build step:

- `index.html` overview (both seats)
- `ferguson/index.html` the case for Position 3
- `dyson/index.html` the case for Position 4
- `assets/styles.css`, `assets/site.js`, `assets/config.js`

Day-to-day changes happen in `assets/config.js` only. The pages are fully readable with JavaScript off; they then show the pre-launch defaults (pledge-stage banner, "Pledge count coming soon", "Pledge form opens soon").

## config.js, value by value

| Value | What it does |
|---|---|
| `campaignName` | Name in the header on every page. |
| `stage` | Status banner on every page. `"pledge"`: no petition filed, collecting pledges. `"circulating"`: petitions approved, sign in person, with "Day N of 90". `"submitted"`: county is verifying. |
| `formUrl` | Google Form link used by both "Pledge to sign" and "Volunteer to collect signatures". Paste the URL exactly as Google gives it. Empty shows a "Pledge form opens soon" notice instead of buttons. |
| `contactUrl` | Instagram DM link, other https link, or `mailto:` address. Empty hides the "Contact the organizers" link in the footer. |
| `signaturesRequired` | The exact number from the Jackson County Clerk. While `null`, the pages show `signaturesEstimateText` and the trackers measure against 1,600 (low end of the estimate). |
| `signaturesEstimateText` | Estimate wording shown while the number above is `null`. |
| `bufferPct` | Cushion for the goal tick. Goal = required x (1 + bufferPct/100). 30 means 130%. |
| `pledges` | Pledge counts per board member, edited by hand. Ignored if `countCsvUrl` loads. |
| `countCsvUrl` | Optional live counts, see below. |
| `circulators` | Number of volunteers signed up to collect. Shown on the overview page. |
| `filedDate` | `"YYYY-MM-DD"` date stamped on the SEL 350. With `stage: "circulating"` it drives "Day N of 90". |
| `vote` | The Dec 17, 2026 TSC Plan vote. **Do not set without the document in front of you** (minutes or the meeting recording). Each board member: `"yes"`, `"no"`, `"abstain"` or `"absent"`. `tally` like `"4-0"`, `sourceUrl` a link to the record. While a director's value is `null`, every vote line about them stays hidden. A `"yes"` also shows the "She voted for the TSC Plan" ground on that director's page. |
| `verified.fergusonVotedJuly2025Consent` | **Do not set without the document in front of you.** Shows the July 10, 2025 minutes card on the Ferguson page. Check the minutes that she was sworn in before the consent agenda and voted on it. |
| `verified.dysonChairYears` | **Do not set without the document in front of you.** Shows "Chaired the board in 2024-25 and 2025-26." on the Dyson page. Check the organizational meeting minutes for both years. |
| `sponsorLine` | First line of the footer on every page. |

## Google Form (pledges and volunteers)

Create one form with these fields:

1. Full name (short answer, required)
2. Street address (short answer, required)
3. Email (short answer, required)
4. Phone (short answer, optional)
5. "I am registered to vote in the Ashland School District" (Yes / No, required)
6. "I pledge to sign" (checkboxes: Ferguson, Dyson, both)
7. "I can also" (checkboxes: collect signatures, host a signing table, print and mail my e-sheet, other)
8. Consent line (required checkbox): "Organizers may contact me about signing"

Then:

- Open Responses > Link to Sheets, and restrict that response sheet to the organizers. Do not share it by link. It holds names and home addresses.
- In the form description, say who sees the responses (the organizers only).
- Copy the form's "Send > link" URL into `formUrl`.

## Optional live pledge counts

1. In a separate Google Sheet (not the response sheet), make a two-row tab:

   ```
   ferguson,dyson
   212,187
   ```

   Row 2 can be formulas that count rows in the response sheet.
2. File > Share > Publish to web > that tab > Comma-separated values (.csv) > Publish.
3. Paste the published URL into `countCsvUrl`.

If the fetch fails, the pages fall back to the numbers in `pledges`.

## Deploy to GitHub Pages

1. Create a new GitHub repository. Consider who the account names: a repo under a personal account shows that account in the URL and in commit history.
2. Push the contents of this `site/` folder (not the folder itself) to the `main` branch, including the empty `.nojekyll` file.
3. Settings > Pages > Build and deployment > Source: "Deploy from a branch". Branch `main`, folder `/ (root)`. Save.
4. The site appears at `https://<account>.github.io/<repo>/` in a minute or two. All links are relative, so the project path works.
5. Custom domain later: add a file named `CNAME` containing only the domain (for example `example.org`), set the DNS records GitHub lists, then enter the domain under Settings > Pages.
6. At launch, remove `<meta name="robots" content="noindex">` from all three `index.html` files.

To update "Last updated" in the footer, edit the date by hand in each of the three HTML files.

## Pre-publish checklist

- [ ] Dec 17, 2026 vote: fill `vote` from the minutes or recording, with `sourceUrl`.
- [ ] VERIFY: Ferguson on the July 10, 2025 consent agenda (`verified.fergusonVotedJuly2025Consent`).
- [ ] VERIFY: Dyson chaired the board in 2024-25 and 2025-26 (`verified.dysonChairYears`).
- [ ] Attorney review of both draft 200-word petition statements (Ferguson page and Dyson page).
- [ ] Signature number from the Jackson County Clerk into `signaturesRequired`.
- [ ] Google Form live, response sheet restricted, URL in `formUrl`.
- [ ] `contactUrl` set if you want a contact link.
- [ ] Remove the noindex meta tag from all three pages.
- [ ] Update "Last updated" in all three footers.
