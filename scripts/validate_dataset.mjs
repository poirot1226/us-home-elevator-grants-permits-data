#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const readJson = (rel) => JSON.parse(fs.readFileSync(path.join(root, rel), "utf8"));

const permits = readJson("data/state-elevator-permits.json");
const va = readJson("data/va-grants.json");
const medicaid = readJson("data/medicaid-hcbs-waivers.json");
const oem = readJson("data/oem-elevator-specs.json");

const errors = [];
const assert = (cond, msg) => {
  if (!cond) errors.push(msg);
};

// 1. Permits strict 10 Verified / 41 Not verified + zero guessed fees
assert(permits.jurisdictions.length === 51, `Expected 51 permit jurisdictions, got ${permits.jurisdictions.length}`);
const verifiedPermits = permits.jurisdictions.filter((j) => j.verificationStatus === "Verified");
const unverifiedPermits = permits.jurisdictions.filter((j) => j.verificationStatus === "Not verified");
assert(verifiedPermits.length === 10, `Expected 10 Verified permits, got ${verifiedPermits.length}`);
assert(unverifiedPermits.length === 41, `Expected 41 Not verified permits, got ${unverifiedPermits.length}`);
for (const u of unverifiedPermits) {
  assert(u.status === "Pending", `${u.stateCode} unverified status must be Pending`);
  assert(!("permitFeeEstimateUsd" in u), `${u.stateCode} leaked permitFeeEstimateUsd`);
  assert(u.permitFeeNote === "Not verified — see local AHJ", `${u.stateCode} bad permitFeeNote: ${u.permitFeeNote}`);
  assert(u.officialUrl === null, `${u.stateCode} unverified should have null officialUrl`);
}
for (const v of verifiedPermits) {
  assert(typeof v.officialUrl === "string" && v.officialUrl.startsWith("https://"), `${v.stateCode} missing verified officialUrl`);
}

// 2. VA Grants statutory check
assert(va.programs.HISA.capsUsd.serviceConnectedOrSingle50Plus === 6800, "HISA service-connected cap must be 6800");
assert(va.programs.HISA.capsUsd.nonServiceConnected === 2000, "HISA non-service-connected cap must be 2000");
assert(va.programs.HISA.officialForm === "VA Form 10-0103", "HISA form must be VA Form 10-0103");
assert(va.programs.HISA.priorApprovalRequired === true, "HISA priorApprovalRequired must be true");
assert(va.programs.HISA.coverageByDevice.stair_lift.covered === false, "HISA stair_lift must be excluded");

// 3. Medicaid 51/51 official URLs + 10 Cap Verified
assert(medicaid.jurisdictions.length === 51, `Expected 51 Medicaid jurisdictions, got ${medicaid.jurisdictions.length}`);
const medVerified = medicaid.jurisdictions.filter((j) => j.verificationStatus === "State Cap Verified");
assert(medVerified.length === 10, `Expected 10 Medicaid State Cap Verified, got ${medVerified.length}`);
for (const m of medicaid.jurisdictions) {
  assert(typeof m.officialUrl === "string" && m.officialUrl.startsWith("https://"), `${m.stateCode} missing Medicaid officialUrl`);
}

// 4. OEM specs provenance separation
assert(oem.elevators.length === 7, `Expected 7 elevator specs, got ${oem.elevators.length}`);
for (const e of oem.elevators) {
  assert(e.physicalSpecsProvenance === "Manufacturer spec sheet", `${e.id} missing Manufacturer spec sheet tag`);
  assert(e.costBandProvenance === "Modeled estimate", `${e.id} missing Modeled estimate tag`);
}

if (errors.length) {
  console.error("DATASET VALIDATION FAILED:\n - " + errors.join("\n - "));
  process.exit(1);
}
console.log("DATASET VALIDATION PASS: 10 Verified / 41 Not verified (0 guessed fees), 51/51 Medicaid portals, VA 38 CFR 17.3100 verified, 7 OEM classes verified.");
