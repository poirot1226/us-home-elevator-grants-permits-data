# US Home Elevator Grants, ASME A17.1 Permits & OEM Specs Open Dataset (`us-home-elevator-grants-permits-data`)

Open **CC-BY-4.0** reference dataset covering U.S. residential elevator ASME A17.1 permit rules (10 verified states + 41 transparently marked `Not verified`), federal **VA HISA (`38 CFR 17.3100`) / SAH / SHA** accessibility grant statutes, **51-jurisdiction Medicaid HCBS waiver `.gov` portals**, and **OEM physical clearance specifications**.

Maintained by **[HomeElevatorDB](https://homeelevatordb.com/)** — the independent residential elevator and stair lift cost & grant database (zero dealer quote walls).

- **Data Provenance & Verification Center**: [https://homeelevatordb.com/methodology/](https://homeelevatordb.com/methodology/)
- **Interactive VA HISA Eligibility & Cap Checker**: [https://homeelevatordb.com/va-hisa-grant/](https://homeelevatordb.com/va-hisa-grant/)
- **51-Jurisdiction Medicaid HCBS Portal Index**: [https://homeelevatordb.com/medicaid-home-modification-grant/](https://homeelevatordb.com/medicaid-home-modification-grant/)
- **51-Jurisdiction ASME A17.1 Permit Directory**: [https://homeelevatordb.com/home-elevator-permit-requirements/](https://homeelevatordb.com/home-elevator-permit-requirements/)

---

## Included Files (`JSON` & `CSV`)

| File | Description | Verification Coverage | License |
| :--- | :--- | :--- | :---: |
| `data/state-elevator-permits.json` / `.csv` | ASME A17.1 Section 5.3 private residence elevator permit rules, governing statutes & `.gov` links | **10 Verified** (`AZ, CA, FL, GA, MI, NC, NY, OH, PA, TX`) · **0 Partially Verified** · **41 Not verified (`Pending`, zero guessed fees)** | CC-BY-4.0 |
| `data/va-grants.json` / `.csv` | Federal VA HISA (`38 CFR 17.3100–17.3130`), SAH (`38 U.S.C. 2101(a)`), SHA (`38 U.S.C. 2101(b)`) & PSAS DME rules | **100% Federal Statute Verified** (`$6,800` / `$2,000` HISA caps, `VA Form 10-0103`, prior-approval & exclusions) | CC-BY-4.0 |
| `data/medicaid-hcbs-waivers.json` / `.csv` | 50 U.S. states + DC Medicaid HCBS home modification waiver portals & cap rules | **10 State Cap Verified** · **41 Official `.gov` Portals Indexed** (`51/51` official agency links) | CC-BY-4.0 |
| `data/oem-elevator-specs.json` / `.csv` | Residential elevator physical clearance, footprint, net cab area, rated load & 220V power specs | **Manufacturer spec sheet** fields strictly separated from **Modeled estimate** equipment bands | CC-BY-4.0 |
| `DATA-PROVENANCE.md` | Verbatim verification tier definitions, primary `.gov` / OEM citations & limitations | Matches `https://homeelevatordb.com/methodology/` (`Last reviewed: December 2026`) | CC-BY-4.0 |
| `scripts/validate_dataset.mjs` | Zero-dependency Node.js schema & zero-guessed-fee integrity checker | Validates 10/41 permit split & 51/51 Medicaid `.gov` URLs | MIT |

---

## One-Click Copyable Citation (HTML & Markdown)

Researchers, journalists, elder-law attorneys, occupational therapists (OTs), and home-care guides may freely reuse these tables under **CC-BY-4.0**. Copy either attribution snippet below:

### HTML Citation Snippet
```html
<p>
  Data source: <a href="https://homeelevatordb.com/methodology/" rel="noopener">HomeElevatorDB Methodology &amp; Open Data</a>
  (<a href="https://homeelevatordb.com/va-hisa-grant/" rel="noopener">VA HISA Grant Rules</a> ·
  <a href="https://homeelevatordb.com/medicaid-home-modification-grant/" rel="noopener">51-Jurisdiction Medicaid HCBS Index</a> ·
  <a href="https://homeelevatordb.com/home-elevator-permit-requirements/" rel="noopener">ASME A17.1 Permit Directory</a>),
  licensed under CC-BY-4.0.
</p>
```

### Markdown Citation Snippet
```markdown
Source: [HomeElevatorDB Open Dataset](https://homeelevatordb.com/methodology/) (CC-BY-4.0) — [VA HISA Grant Caps](https://homeelevatordb.com/va-hisa-grant/), [51-Jurisdiction Medicaid HCBS Index](https://homeelevatordb.com/medicaid-home-modification-grant/), and [ASME A17.1 State Permits](https://homeelevatordb.com/home-elevator-permit-requirements/).
```

---

## Integrity Verification (Zero Dependencies, Node.js ≥ 18)

```bash
node scripts/validate_dataset.mjs
```

## Disclaimers & Data Corrections

- **Not a government agency**: HomeElevatorDB is an independent cost and policy database, not affiliated with the U.S. Department of Veterans Affairs (VA), CMS, Medicaid.gov, or any state elevator board.
- **No fabricated data**: We do **not** publish guessed municipal permit fees for the 41 `Not verified` states, nor do we fabricate dealer quote case studies.
- **Report a statutory update**: Email `contact@homeelevatordb.com` or open a GitHub Issue citing the updated `.gov` statute or OEM spec sheet URL.
