# Long service pages: what to write next

Owner's order, 23 December 2026: every service page 2,500 words or more, every guide 3,000 or more.
Rules: `content/SERVICE-RULES.md`. The daily run takes the first three open lines.

## Queue

### Service pages (English and Arabic) and Arabic guides

Order: the new pages, then the pages that Google already shows highest or most often.

Arabic guides (owner, 24 December 2026: "put the arabic topics to get ranking"): an item that
starts with "guide: (Arabic)" is a new Arabic guide, `content/guides-ar/<slug>.md`, written as the
section "Arabic guides" of `content/GUIDE-RULES.md` says (2,400 words or more, Arabic official
pages opened on the day, model `content/guides-ar/visa-cancellation-dubai.md`). Check it with
`node scripts/check-guides.mjs ar/<slug>`. Its live address is `https://bizzaxiss.com/ar/guides/<slug>`.
The first Arabic guide, visa-cancellation-dubai (إلغاء الإقامة في دبي), was written on 24 December 2026.

- [x] 1. trade-license-renewal (new page)
- [x] 2. investor-partner-visa (new page)
- [x] 3. ejari-registration (new page; the guide ejari-al-qusais covers the area)
- [x] 4. company-amendments (new page: trade name, activity, partner, manager, address)
- [x] 5. golden-visa (Search Console 21 Dec: Arabic page near position 7 for تكلفة الاقامة الذهبية الامارات, 54 for الاقامة الذهبية دبي)
- [x] 6. trademark-registration (Arabic page near position 12 to 17 for تسجيل علامة تجارية دبي and مكاتب تسجيل العلامات التجارية في الإمارات)
- [x] 7. wps-payroll (the landing page /wps-salary-processing-dubai is about the offer; do not repeat it) (position 22 for خدمات الرواتب دبي)
- [x] 8. certificate-attestation (most seen service page, position 90)
- [x] 9. guide: (Arabic) typing-center-dubai — keyword: مركز طباعة دبي. Also: مراكز الطباعة في دبي، مكتب طباعة دبي، مراكز آمر وتسهيل
- [x] 10. visa-renewal-cancellation
- [x] 11. typing-document-clearing
- [x] 12. guide: (Arabic) mofa-attestation-charges-dubai — keyword: رسوم تصديق وزارة الخارجية دبي. Also: تصديق الشهادات في دبي، تصديق عقد الزواج، رسوم تصديق الشهادة الجامعية
- [x] 13. employment-visa
- [x] 14. pro-services
- [x] 15. guide: (Arabic) wps-uae-wage-protection-system — keyword: نظام حماية الأجور. Also: نظام حماية الأجور الإمارات، خدمات الرواتب دبي، غرامات تأخير الرواتب
- [x] 16. business-setup (the landing page /business-setup-uae is about the offer; do not repeat it)
- [x] 17. family-visa
- [x] 18. guide: (Arabic) employment-visa-dubai — keyword: تأشيرة العمل في دبي. Also: إقامة العمل دبي، خطوات إصدار إقامة عمل، تكلفة إقامة العمل
- [x] 19. emirates-id
- [x] 20. vat-corporate-tax
- [x] 21. guide: (Arabic) family-visa-dubai-requirements — keyword: شروط إقامة الزوجة والأبناء في دبي. Also: الإقامة العائلية دبي، كفالة الزوجة، الراتب المطلوب لكفالة العائلة
- [x] 22. bank-account-opening
- [x] 23. company-liquidation
- [x] 24. guide: (Arabic) establishment-card-dubai — keyword: بطاقة المنشأة دبي. Also: تجديد بطاقة المنشأة، رسوم بطاقة المنشأة
- [x] 25. municipality-services
- [x] 26. legal-translation
- [x] 27. guide: (Arabic) labour-card-dubai — keyword: بطاقة العمل في دبي. Also: تصريح العمل الإمارات، تجديد بطاقة العمل، رسوم تصريح العمل
- [x] 28. court-notary
- [x] 29. accounts-auditing
- [x] 30. guide: (Arabic) business-setup-dubai — keyword: تأسيس شركة في دبي. Also: تأسيس شركة في الإمارات، تأسيس الأعمال في الإمارات، تكلفة تأسيس شركة في دبي (Search Console shows these Arabic searches at position 86 to 97; do not repeat the landing page /business-setup-uae)
- [x] 31. medical-insurance
- [x] 32. guide: (Arabic) pro-services-dubai — keyword: تعقيب المعاملات في دبي. Also: مندوب علاقات حكومية دبي، خدمات رجال الأعمال دبي
- [x] 33. guide: (Arabic) document-clearing-services-dubai — keyword: تخليص المعاملات في دبي. Also: مكتب تخليص معاملات دبي، تخليص المستندات
- [ ] 34. guide: (Arabic) small-business-ideas-in-dubai — keyword: أفكار مشاريع صغيرة في دبي. Also: مشروع صغير في دبي، رخصة مشروع منزلي دبي

### Guides to extend to 3,000 words or more

Keep the URL, title and `published` date. Add useful new sections, check every fact again and set
`updated` to the day of the work. Check with `node scripts/check-guides.mjs <slug>`.

- [ ] 35. guide: document-clearing-services-dubai
- [ ] 36. guide: dubai-south-business-hub-free-zone
- [ ] 37. guide: family-visa-dubai-requirements
- [ ] 38. guide: pro-services-dubai
- [ ] 39. guide: employment-visa-dubai
- [ ] 40. guide: typing-center-dubai
- [ ] 41. guide: small-business-ideas-in-dubai

## Done notes

1. 2026-12-23 – https://bizzaxiss.com/en/services/trade-license-renewal – 3724 / 3010 words
2. skipped 2026-12-23 – GDRFA Dubai's page for issuing the investor/partner residence would not open (robots error, tried twice), and the official pages that did open (GDRFA green visa for investor/partner, ICP residence permit) publish only the green investor route with a minimum share of AED 1,000,000; no official page confirmed the conditions, validity or fees of the ordinary partner visa of a small company
3. 2026-12-23 – https://bizzaxiss.com/en/services/ejari-registration – 3651 / 2871 words
4. 2026-12-23 – https://bizzaxiss.com/en/services/company-amendments – 3610 / 2859 words
2. 2026-12-24 – https://bizzaxiss.com/en/services/investor-partner-visa – 4086 / 3185 words
5. 2026-12-24 – https://bizzaxiss.com/en/services/golden-visa – 3962 / 3310 words
6. 2026-12-24 – https://bizzaxiss.com/en/services/trademark-registration – 3876 / 3088 words
7. 2026-12-25 – https://bizzaxiss.com/en/services/wps-payroll – 4147 / 3369 words
8. 2026-12-25 – https://bizzaxiss.com/en/services/certificate-attestation – 3606 / 2970 words
9. 2026-12-25 – https://bizzaxiss.com/ar/guides/typing-center-dubai – 2873 words
10. 2026-12-26 – https://bizzaxiss.com/en/services/visa-renewal-cancellation – 5351 / 4403 words
11. 2026-12-26 – https://bizzaxiss.com/en/services/typing-document-clearing – 4053 / 3352 words
12. 2026-12-26 – https://bizzaxiss.com/ar/guides/mofa-attestation-charges-dubai – 3845 words
13. 2026-12-27 – https://bizzaxiss.com/en/services/employment-visa – 4701 / 3813 words
14. 2026-12-27 – https://bizzaxiss.com/en/services/pro-services – 4445 / 3468 words
15. 2026-12-27 – https://bizzaxiss.com/ar/guides/wps-uae-wage-protection-system – 3465 words
16. 2026-12-28 – https://bizzaxiss.com/en/services/business-setup – 5272 / 4425 words
17. 2026-12-28 – https://bizzaxiss.com/en/services/family-visa – 4991 / 4055 words
18. 2026-12-28 – https://bizzaxiss.com/ar/guides/employment-visa-dubai – 4238 words
19. 2026-12-29 – https://bizzaxiss.com/en/services/emirates-id – 4151 / 3326 words
20. 2026-12-29 – https://bizzaxiss.com/en/services/vat-corporate-tax – 4652 / 3973 words
21. 2026-12-29 – https://bizzaxiss.com/ar/guides/family-visa-dubai-requirements – 3596 words
22. 2026-12-30 – https://bizzaxiss.com/en/services/bank-account-opening – 4540 / 3645 words
23. 2026-12-30 – https://bizzaxiss.com/en/services/company-liquidation – 5114 / 3999 words
24. 2026-12-30 – https://bizzaxiss.com/ar/guides/establishment-card-dubai – 3172 words
25. 2026-12-31 – https://bizzaxiss.com/en/services/municipality-services – 4414 / 3591 words
26. 2026-12-31 – https://bizzaxiss.com/en/services/legal-translation – 3933 / 3054 words
27. 2026-12-31 – https://bizzaxiss.com/ar/guides/labour-card-dubai – 3582 words
28. 2027-01-01 – https://bizzaxiss.com/en/services/court-notary – 4449 / 3607 words
29. 2027-01-01 – https://bizzaxiss.com/en/services/accounts-auditing – 4296 / 3571 words
30. 2027-01-01 – https://bizzaxiss.com/ar/guides/business-setup-dubai – 3469 words
31. 2027-01-02 – https://bizzaxiss.com/en/services/medical-insurance – 4916 / 4021 words
32. 2027-01-02 – https://bizzaxiss.com/ar/guides/pro-services-dubai – 3460 words
33. 2027-01-02 – https://bizzaxiss.com/ar/guides/document-clearing-services-dubai – 3228 words
