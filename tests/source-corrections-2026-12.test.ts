// Regression guard for the 2026-12-21 source review (docs/audits/source-review-2026-12.md).
// Each check pins a claim that was wrong against its official source on that date, in both
// languages, so an old value cannot come back through a merge or a bulk edit.

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { loadCorpus } from "../api/corpus.ts";
import { loadForms } from "../api/forms.ts";
import { isCurrent } from "../api/freshness.ts";
import type { CorpusRecord } from "../api/types.ts";

const byId = new Map(loadCorpus().map((r) => [r.id, r]));
const get = (id: string): CorpusRecord => {
  const r = byId.get(id);
  assert.ok(r, `missing record ${id}`);
  return r;
};
const both = (id: string): [CorpusRecord, CorpusRecord] => [get(id), get(`${id}.es`)];
const text = (r: { statement: string; detail?: string; cost?: { note?: string } }) =>
  `${r.statement} ${r.detail ?? ""} ${r.cost?.note ?? ""}`;

const CORRECTED = [
  "sc.birth-certificate.gender-marker",
  "sc.birth-certificate.name",
  "ia.court-order.name",
  "ca.drivers-license.name",
  "us.selective-service.name",
  "us.selective-service.gender-marker",
  "ks.birth-certificate.gender-marker.law",
  "ms.birth-certificate.gender-marker",
  "ms.birth-certificate.name",
  "ms.birth-certificate.fees",
  "ms.drivers-license.gender-marker",
  "sd.birth-certificate.gender-marker",
  "il.court-order.name.eligibility",
  "us.ead.gender-marker",
];

test("a record corrected by a tool is never served as current, even on the day it was read", () => {
  for (const r of CORRECTED.flatMap(both)) {
    assert.equal(r.verification_status, "needs_reverification", r.id);
    assert.equal(r.source.last_verified, "2026-12-21", r.id);
    assert.equal(isCurrent(r, "2026-12-21"), false, r.id);
  }
});

test("South Carolina: the birth-certificate sex change needs a court order, with both fees stated", () => {
  const [en, es] = both("sc.birth-certificate.gender-marker");
  assert.match(en.statement, /can only be changed by an order from a court/);
  assert.match(es.statement, /solo puede cambiarse con una orden de un tribunal/);
  for (const r of [...both("sc.birth-certificate.gender-marker"), ...both("sc.birth-certificate.name")]) {
    assert.equal(r.cost?.amount_usd, 15);
    assert.match(r.cost?.note ?? "", /\$12/);
  }
});

test("Iowa: the name-change filing fee is $215, not $195", () => {
  for (const r of both("ia.court-order.name")) {
    assert.equal(r.cost?.amount_usd, 215);
    assert.match(r.statement, /\$215/);
    assert.doesNotMatch(text(r), /\$195/);
  }
});

test("California: a DMV office visit is not stated as required for every name change", () => {
  const [en, es] = both("ca.drivers-license.name");
  assert.match(en.statement, /without an office visit/);
  assert.doesNotMatch(en.statement, /not complete until/);
  assert.match(es.statement, /sin ir a una oficina/);
  assert.doesNotMatch(es.statement, /no se completa hasta/);
});

test("Mississippi: the 2026 license law and the 2025 birth-certificate rule are what the records state", () => {
  for (const r of both("ms.drivers-license.gender-marker")) {
    assert.match(r.statement, /2322/);
    assert.match(r.source.url, /SB2322/);
  }
  const [en, es] = both("ms.birth-certificate.gender-marker");
  assert.doesNotMatch(en.statement, /medical statement/);
  assert.doesNotMatch(es.statement, /declaración médica/);
  assert.match(en.statement, /chancery court/);
  assert.match(es.statement, /chancery court/);
});

test("South Dakota: the birth-certificate record cites the 2026 Supreme Court ruling", () => {
  for (const r of both("sd.birth-certificate.gender-marker")) assert.match(r.statement, /2026 S\.D\. 12/);
});

test("Selective Service: the removed 'call us for legal name changes' text is not quoted as current", () => {
  const [en, es] = both("us.selective-service.name");
  assert.doesNotMatch(en.statement, /call us/i);
  assert.doesNotMatch(es.statement, /llámenos/i);
});

test("links that were dead on 2026-12-21 are not cited by any record, form or baseline", () => {
  const dead = [
    "https://www.cdph.ca.gov/CDPH%20Document%20Library/ControlledForms/VS23.pdf",
    "https://www.cdph.ca.gov/CDPH%20Document%20Library/ControlledForms/VS24B.pdf",
    "https://www.coloradojudicial.gov/sites/default/files/2024-05/JDF205.pdf",
    "https://www.iowacourts.gov/browse/files/642d2f50936e41a095396f8fd7f2277c/download",
    "https://www.iowacourts.gov/browse/files/7e131a3beca64fb4bce6f3cb50687cc1/download",
    "https://msdh.ms.gov/page/resources/7983.pdf",
    "https://msdh.ms.gov/phs/VR_rules_2023_new_format.pdf",
    "https://msdh.ms.gov/msdhsite/_static/31,0,109,808.html",
    "https://vitalrecords.utah.gov/wp-content/uploads/902-Affidavit-to-Amend-by-Court-Order.pdf",
  ];
  const live = new Set([
    ...[...byId.values()].map((r) => r.source.url),
    ...loadForms().map((f) => f.source.url),
    ...Object.keys(JSON.parse(readFileSync("corpus/source-hashes.json", "utf8"))),
    ...Object.keys(JSON.parse(readFileSync("forms/form-hashes.json", "utf8"))),
  ]);
  for (const url of dead) assert.ok(!live.has(url), url);
});
