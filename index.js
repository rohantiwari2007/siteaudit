// Cloud Functions entry point. Each file under handlers/ defines the deployed
// functions for one area; lib/ holds shared helpers. Add a new handler file here.
for (const m of ["account","reports","google","seo-suite","ai-tools","chat","serp-tools","billing","scheduled","admin-api","orgs"]) {
  Object.assign(exports, require("./handlers/" + m));
}
