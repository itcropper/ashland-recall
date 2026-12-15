/*
  Ashland Recall site settings. This is the only file you should need to edit
  for day-to-day changes. Save, commit, push. GitHub Pages updates in a minute or two.

  Launch note: all three pages carry <meta name="robots" content="noindex"> so search
  engines skip them while the site is private. At launch, delete that one line from
  index.html, ferguson/index.html and dyson/index.html.

  Rules:
  - vote: do not fill in until you have the Dec 17, 2026 record (minutes or recording)
    in front of you. Leave every value null until then.
  - verified: do not flip a flag to true until you have checked the document yourself.
*/
window.RECALL = {
  campaignName: "Ashland Recall",              // working name
  stage: "pledge",                             // "pledge" | "circulating" | "submitted"
  formUrl: "https://forms.gle/EuKGXb6TutJ6z2kMA",                                 // Google Form link. Empty = buttons show "Pledge form opens soon"
  contactUrl: "",                              // Instagram DM or email link. Empty = hide
  signatureGoal: null,                         // the one number shown on the site. null = fall back to signaturesRequired + bufferPct
  signaturesRequired: 2190,                    // exact number from Jackson County Clerk. null = show estimate text
  signaturesEstimateText: "about 1,600 to 1,900 (estimate, awaiting the county's number)",
  bufferCount: 400,                            // goal = required + this many. null = use bufferPct
  bufferPct: 25,                               // goal = required * 1.25
  pledges: { ferguson: 0, dyson: 0 },          // update by hand, or set countCsvUrl
  countCsvUrl: "",                             // optional: published Google Sheet CSV with columns ferguson,dyson in row 2
  circulators: 2,
  filedDate: "",                               // "2027-01-11" once SEL 350 is stamped. Drives the 90-day countdown
  vote: {                                      // Dec 17, 2026 vote on the TSC Plan. Leave null until confirmed from the record
    ferguson: null,                            // "yes" | "no" | "abstain" | "absent"
    dyson: null,
    tally: "",                                 // e.g. "4-0"
    sourceUrl: ""
  },
  verified: {                                  // flip to true only after checking the document
    fergusonVotedJuly2025Consent: false,
    dysonChairYears: false
  },
  sponsorLine: "Organized by Ashland parents and residents. Not affiliated with the Ashland School District."
};
