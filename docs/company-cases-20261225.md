# ESGlint: real-company cases

Prepared 2026-12-25. These are historical company cases, not claims about current 2026 performance. Public pages link original documents and identify the reporting period. Do not silently turn these into current news.

## Microsoft

- 2024 Environmental Sustainability Report, FY2023 (July 2022–June 2023) against restated FY2020.
- Report p.5: Scopes 1+2 down 6.3% (market-based electricity), Scope 3 up 30.9%, combined up 29.1%. Scope 3/headline total use management’s criteria.
- Data Fact Sheet Table 1A: GHG Protocol total FY2020 12,227,000, FY2023 17,162,000 mtCO2e. Own calculation: 40.3615%, rounded 40.4%.
- Do not mix Table 1A (GHG Protocol) and 1B (management’s criteria), or market-based and location-based electricity. Do not treat all growth as attributable solely to AI.
- The external review covers FY2023 data within its stated scope, not assurance on prior periods or target progress.
- https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/msc/documents/presentations/CSR/Microsoft-2024-Environmental-Sustainability-Report.pdf
- https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/msc/documents/presentations/CSR/2024-Environmental-Sustainability-Report-Data-Fact.pdf

## Ørsted

- Development cessation announcement 2023-10-31 for Ocean Wind 1 and 2.
- Annual Report 2023 pp.12,41,149,170,181: total impairments DKK26.8bn; Ocean Wind 1 is DKK19.9bn of that total. Ocean Wind 1 cancellation fees DKK9.6bn reported separately.
- DKK28.4bn is the interim nine-month impairment, not the final annual number. Do not use it as the FY2023 total.
- Neither impairment nor provision is equivalent to cash already paid. Do not assume every impairment is non-cash; onerous-contract provisions are included.
- Do not assign Ocean Wind 1 impairment to Ocean Wind 2, or describe the decision as a complete exit from all US offshore wind.
- https://orsted.com/en/company-announcement-list/2023/10/oersted-ceases-development-of-its-us-offshore-wind-73751
- https://cdn.orsted.com/-/media/annual-report-2023/orsted-ar-2023.pdf?rev=526307f68e2047b3a1df8dd2cdf719ec

## Apple

- 2024 Environmental Progress Report pp.4–5,10,28–29; supplier count as of March2024; official announcement2024-04-17.
- Over320 suppliers committed, representing95% of direct manufacturing spend. Commitments concern renewable electricity for Apple production, not all energy across the suppliers’ whole businesses and not already completed transitions.
- Report describes a Supplier Code change requiring direct suppliers to transition Apple manufacturing electricity, and support including Clean Energy Academy/Portal. Avoid unsupported claims about supplier-level deadlines, sanctions, contract termination or measured cost amounts.
- Do not quote the full Supplier Code v4.10 as independently reviewed; the article relies on the directly reviewed Environmental Progress Report’s description of the requirement.
- https://www.apple.com/environment/pdf/Apple_Environmental_Progress_Report_2024.pdf
- https://www.apple.com/newsroom/2024/04/apple-ramps-up-investment-in-clean-energy-and-water-around-the-world/

## Source workflow

`scripts/write-company-cases.mjs` writes the bilingual case content into `../trackc/site_skeleton`. Run `scripts/use-editorial-photos.mjs` afterward if regenerating cases, then `scripts/prepare-static.mjs`. Refresh cache-version strings if changing assets.

Earlier `revise-editorial.mjs` is a superseded migration containing fictional examples; do not run it for current editorial content.
