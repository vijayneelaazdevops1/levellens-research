#!/usr/bin/env node
"use strict";
const fs = require("node:fs");
const {parse,csv,prompt} = require("../web/engine.js");
const args = process.argv.slice(2);
if (args.includes("--help") || !args.length) {
  console.log("Usage: node bin/levellens.cjs <notes.txt|-> [--csv|--prompt] [--symbol LABEL]\nInput is plain text, one explicitly labeled level per line, optional [MM:SS]. No trading, network or API calls.");
  process.exit(0);
}
try {
  const input = args[0] === "-" ? fs.readFileSync(0,"utf8") : fs.readFileSync(args[0],"utf8");
  const result = parse(input);
  if (args.includes("--csv")) {
    process.stdout.write(csv(result.rows)+"\n");
    if (result.review.length) process.stderr.write(result.review.length+" line(s) require manual review. Run without --csv to inspect.\n");
  } else if (args.includes("--prompt")) {
    const i=args.indexOf("--symbol");
    console.log(prompt(input,i>=0?args[i+1]||"unspecified instrument":"unspecified instrument"));
  } else console.log(JSON.stringify(result,null,2));
} catch(e) { console.error("Could not read notes: "+e.message); process.exitCode=1; }
