/*
  Ashland Recall site settings. This is the only file you should need to edit
  for day-to-day changes. Save, commit, push. GitHub Pages updates in a minute or two.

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
  pledges: { ruby: 125, ferguson: 147, dyson: 147, hatch: 122 },          // update by hand, or set countCsvUrl
  countsUpdated: "December 29 at 12:08 PM",     // shown under the counts. Change it whenever pledges change
  countCsvUrl: "",                             // optional: published Google Sheet CSV with columns ruby,ferguson,dyson,hatch (numbers in row 2)
  circulators: 27,
  filedDate: "",                               // "2027-01-11" once SEL 350 is stamped. Drives the 90-day countdown
  vote: {                                      // Dec 17, 2026 vote on the TSC Plan. Leave null until confirmed from the record
    ruby: "yes",
    hatch: "yes",
    ferguson: "yes",                            // "yes" | "no" | "abstain" | "absent"
    dyson: "yes",
    tally: "4-0",                                 // e.g. "4-0"
    sourceUrl: "https://videoplayer.telvue.com/player/w9sPsSE7vna3XTN_39bs1rEXjVWF0kfP/playlists/5237/media/1074497"
  },
  verified: {                                  // flip to true only after checking the document
    dysonChairYears: true
  },
  sponsorLine: "Organized by Ashland parents and residents. Not affiliated with the Ashland School District."
};
