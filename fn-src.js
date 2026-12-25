// Returns the full Cloud Functions source (index.js + lib/ + handlers/) as one string,
// so source-level checks keep working now that the code is split across files.
const fs = require("fs"), path = require("path");
module.exports = function fnSource() {
  const root = path.join(__dirname, "../functions");
  const files = [path.join(root, "index.js")];
  for (const d of ["lib", "handlers"]) for (const f of fs.readdirSync(path.join(root, d)).sort()) if (f.endsWith(".js")) files.push(path.join(root, d, f));
  return files.map((f) => fs.readFileSync(f, "utf8")).join("\n");
};
