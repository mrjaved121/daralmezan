# BizzAxiss guide queue

The daily routine publishes the first unticked item, one guide a day.
Each line: keyword — service slug — angle.

## Owner's instructions (18 December 2026)

These apply to every item below. Where they ask for more than an older instruction, they win.

- The items in "Queue" come from the owner's keyword list of 18 December 2026 (53 UAE keywords,
  Ahrefs KD 0 to 38). The owner approved all of them for bizzaxiss.com. Keywords with the same
  search intent are grouped into one guide: use the extra keywords in headings or sentences.
- Every guide is at least 2,500 words, from real and sourced detail. No padding.
- Follow `content/GUIDE-RULES.md` (file format, content rules, what BizzAxiss may say).
- File name: use the slug given in the item (`file: ...`).
- Internal links are written without the language: `/services/pro-services`,
  `/guides/labour-card-dubai`, `/business-setup-uae`. Never `/en/...`.
- Before pushing, run `node scripts/check-guides.mjs <slug>`. It must end with
  "All ... guides passed." Push nothing if it fails.
- Format guides to copy: `content/guides/establishment-card-dubai.md` and
  `content/guides/labour-card-dubai.md`.

## Target customers (owner, 18 December 2026)

1. Dubai first. 2. Then the rest of the UAE. 3. Then customers in Saudi Arabia.
No guide is written for readers in any other country. The queue below is in that order:
Dubai items first, UAE-wide items next, other emirates after them, Saudi Arabia last.
Do not change the order.

## Queue
- [x] A. establishment card dubai — pro-services — file: establishment-card-dubai.
- [x] B. labour card dubai — employment-visa — file: labour-card-dubai.
- [ ] 1. business setup dubai — business-setup — file: business-setup-dubai. A comparison guide: mainland vs free zone vs offshore, who each one suits, steps and documents. The site already has /business-setup-uae and /services/business-setup, so do not repeat them; link to both.
- [ ] 2. renew trade license dubai — business-setup — file: renew-trade-license-dubai. Also: trade license dubai renewal. DET steps, documents, Ejari, what the renewal fees are made of, late renewal, what happens to visas and the establishment card.
- [ ] 3. ejari registration dubai — municipality-services — file: ejari-registration-dubai. Dubai Land Department steps, documents and fees for a home and for a business, when a company needs Ejari.
- [ ] 4. freelance license dubai — business-setup — file: freelance-license-dubai. Also: freelance permit dubai. Freelance licence vs freelance permit vs MOHRE freelance work permit, who can apply, where, documents, what a visa adds.
- [ ] 5. instant license dubai — business-setup — file: instant-license-dubai. Also: online trade license dubai. Who can get the DET instant licence, limits, steps, what is still needed afterwards.
- [ ] 6. trade license dubai cost — business-setup — file: trade-license-dubai-cost. Also: trade license dubai price, trade license dubai with visa. What the cost is made of, line by line, from official fee pages; no single invented total.
- [ ] 7. investor visa dubai — pro-services — file: investor-visa-dubai. Also: partner visa dubai. Investor and partner residence visa through a company: who qualifies, documents, steps, validity.
- [ ] 8. trade license dubai online check — business-setup — file: trade-license-dubai-online-check. Also: check trade license dubai. How to check a Dubai licence on the official DET and national registers, what each field means, how to spot a fake.
- [ ] 9. e trader license dubai — business-setup — file: e-trader-license-dubai. DED Trader licence for home and social media sellers: who can apply, limits, steps, fees.
- [ ] 10. technical services license cost in dubai — business-setup — file: technical-services-license-dubai. Also: technical services license in dubai, technical services license activities in dubai. AC, plumbing, electrical and maintenance activities, approvals, what the cost is made of.
- [ ] 11. ecommerce license dubai — business-setup — file: ecommerce-license-dubai. Also: e commerce trade license dubai, ecommerce license dubai cost, how to get ecommerce license in uae, ecommerce business license. Mainland, free zone and DED Trader options compared.
- [ ] 12. company liquidation in dubai — company-liquidation — file: company-liquidation-dubai. Also: how to cancel trade license in dubai. The steps of closing a company: liquidator, visas, labour and immigration files, tax deregistration, final cancellation.
- [ ] 13. how to add activities in trade license — business-setup — file: add-activities-trade-license-dubai. Adding or changing a business activity on a Dubai licence: rules, approvals, steps, fees.
- [ ] 14. certificate of incorporation dubai — business-setup — file: certificate-of-incorporation-dubai. What it is, which companies get one (free zone and offshore vs mainland licence), how to get a copy, attestation for use abroad.
- [ ] 15. offshore business setup dubai — business-setup — file: offshore-business-setup-dubai. Also: offshore company formation dubai. What an offshore company can and cannot do, the registries, steps, who it suits.
- [ ] 16. ifza license cost — business-setup — file: ifza-license-cost. Use IFZA's own price page read in this run, with the date. Packages, visas, what is extra.
- [ ] 17. meydan free zone license cost — business-setup — file: meydan-free-zone-license-cost. Use Meydan Free Zone's own price page read in this run, with the date.
- [ ] 20. trade name reservation dubai — business-setup — file: trade-name-reservation-dubai. DET naming rules, steps, fee, validity.
- [ ] 21. general trading license dubai — business-setup — file: general-trading-license-dubai. Activities, what it allows, steps, how it differs from a normal trading licence.
- [ ] 22. trade license cancellation cost in dubai — company-liquidation — file: trade-license-cancellation-cost-dubai. Only what the cancellation costs are made of. Link to item 12 and do not repeat its steps.
- [ ] 25. transport company license in dubai — business-setup — file: transport-company-license-dubai. Activities, RTA approvals, vehicles, steps.
- [ ] 26. attestation services dubai — certificate-attestation — file: attestation-services-dubai. Company and personal papers: home-country steps, UAE embassy, MOFA attestation, official fees.
- [ ] 27. vat registration uae — vat-corporate-tax — file: vat-registration-uae. Mandatory and voluntary thresholds from tax.gov.ae, EmaraTax steps, documents, penalties.
- [ ] 28. professional license dubai — business-setup — file: professional-license-dubai. Activities, ownership rules, steps, how it differs from a commercial licence.
- [ ] 29. real estate license dubai — business-setup — file: real-estate-license-dubai. Brokerage licence: DET and RERA steps, training and exam, documents.

### After the keyword list (topics planned on 17 December 2026)
- [ ] 30. Golden visa for investors and business owners in the UAE — golden-visa — ICP and GDRFA criteria, property and company routes, documents, steps.
- [ ] 31. Emirates ID renewal — emirates-id — ICP app and website steps, fees, fines for late renewal, lost card replacement.
- [ ] 32. legal translation in Dubai — legal-translation — Ministry of Justice sworn translators, which documents need it, how prices are built.
- [ ] 33. corporate tax registration in the UAE — vat-corporate-tax — FTA EmaraTax registration, deadlines, rate and threshold (verify), small business relief, penalties.
- [ ] 34. business bank account opening in the UAE — bank-account-opening — documents banks ask for, timelines, why applications are refused, checklist.
- [ ] 35. trademark registration in the UAE — trademark-registration — Ministry of Economy steps, official fees, timeline, classes.

### Stage 2: other emirates (after every Dubai and UAE-wide item above)
- [ ] 18. business setup sharjah — business-setup — file: business-setup-sharjah. Mainland (Sharjah Economic Development Department) and free zone options, steps and documents.
- [ ] 24. pro services sharjah — pro-services — file: pro-services-sharjah. Which authorities a PRO deals with in Sharjah, how it differs from Dubai.
- [ ] 19. pro services abu dhabi — pro-services — file: pro-services-abu-dhabi. Which authorities a PRO deals with in Abu Dhabi (ADDED, ICP, MOHRE), how it differs from Dubai. Say plainly that BizzAxiss is based in Dubai.
- [ ] 23. business setup abu dhabi — business-setup — file: business-setup-abu-dhabi. Steps and documents with ADDED and the Abu Dhabi free zones.

### Stage 3: customers in Saudi Arabia (after stage 2)
- [ ] 36. dubai company setup for saudi and gcc nationals — business-setup — file: dubai-company-setup-saudi-gcc-nationals. For a reader who lives in Saudi Arabia. What the UAE and Dubai rules say about GCC nationals owning a mainland or free zone company, which documents a Saudi national or a Saudi company gives, attestation of Saudi documents, whether the owner needs a UAE residence visa, steps that can be done without travelling and steps that need a visit, bank account. Official sources only (u.ae, DET / investindubai.gov.ae, MOFA, the free zone). Do not repeat /guides/business-setup-dubai; link to it.
- [ ] 37. open a branch of a saudi company in dubai — business-setup — file: saudi-company-branch-dubai. Branch vs new company vs representative office, parent-company documents and their attestation in Saudi Arabia and the UAE, DET steps, who can be the manager, visas, what it costs is made of. Official sources only.

## Already on the site (no new guide needed)
- typing center dubai: /guides/typing-center-dubai
- pro services dubai, corporate pro services dubai: /guides/pro-services-dubai
- document clearing services dubai: /guides/document-clearing-services-dubai
- employment visa dubai: /guides/employment-visa-dubai
- family visa dubai requirements: /guides/family-visa-dubai-requirements
- visa cancellation dubai: /guides/visa-cancellation-dubai
- WPS: /guides/wps-uae-wage-protection-system

## Done notes
A. 2026-12-18 – https://bizzaxiss.com/en/guides/establishment-card-dubai
B. 2026-12-18 – https://bizzaxiss.com/en/guides/labour-card-dubai
