# Source Review: 2026-12-21

A tool re-read the official sources behind the corpus and corrected the records that were wrong. No
named person has confirmed any of it. Every corrected record is `needs_reverification`, so the site
withholds it until a person does.

## What was checked

- All 427 cited URLs and form links were requested with the project's own user-agent, after reading
  each site's robots.txt. 368 opened, 40 refused us (403), 9 are disallowed by robots.txt, and 10
  returned 404.
- For English records whose page opened, every dollar figure and quotation was looked up in
  today's text, and the differences from the saved snapshot were read. Most were menus, dates and
  banners.
- Limits: Spanish-only sources were not reviewed separately. The Texas minor name-change guide was
  too long to compare in full. PDFs have no saved older text to compare with. South Dakota's license
  page loads by script, so its "unchanged" result proves nothing.

## Records corrected (English and Spanish)

| Record | What was wrong or out of date | Official source |
|---|---|---|
| `ms.drivers-license.gender-marker` | Missed Senate Bill 2322, in effect since July 1, 2026: licenses must show the sex determined at birth, with three narrow exceptions | <https://billstatus.ls.state.ms.us/documents/2026/pdf/SB/2300-2399/SB2322SG.pdf> |
| `sc.birth-certificate.gender-marker` | Said no process was published. The state now says a court order is required, and lists the steps and fees | <https://dph.sc.gov/public/vital-records/birth-certificates> |
| `sc.birth-certificate.name` | Left out the $12 search fee; said $3 buys a replacement, but $3 is for each additional copy | same page |
| `sd.birth-certificate.gender-marker` | Missed the 2026 state Supreme Court ruling (2026 S.D. 12) | <https://ujs.sd.gov/media/iz0bwub5/30970.pdf> |
| `ms.birth-certificate.gender-marker` | Rule rewritten October 10, 2025: names a Mississippi chancery court order, no longer lists a medical statement; old link dead | <https://msdh.ms.gov/resources/media/21420.pdf> |
| `ms.birth-certificate.name` | Same rule: names a Mississippi chancery court order; old link dead | same document |
| `ms.birth-certificate.fees` | Dead link; $17 and $6 confirmed on the new page | <https://msdh.ms.gov/programs-services/public-health-services/vital-records/birth-certificates> |
| `ia.court-order.name` | Filing fee is $215, not $195. Another page on the court's own site still says $195 | <https://www.iowacourts.gov/for-the-public/representing-yourself/name-change/> |
| `ca.drivers-license.name` | Said an office visit is always needed. The DMV now says not if you keep your photo | <https://www.dmv.ca.gov/portal/driver-licenses-identification-cards/updating-information-on-your-driver-license-or-identification-dl-id-card/> |
| `us.selective-service.name` | Quoted "call us for legal name changes", which is gone; the site now offers a paper application | <https://www.sss.gov/faq/> |
| `us.selective-service.gender-marker` | Quoted text is gone; automatic registration and the end of status letters were missing | <https://www.sss.gov/faq/> |
| `ks.birth-certificate.gender-marker.law` | Statute amended February 26, 2026 to define "gender" as well as "sex" | <https://ksrevisor.gov/statutes/chapters/ch77/077_002_0007.html> |
| `il.court-order.name.eligibility` | Described older versions the page no longer shows; the 3-month rule stands | <https://ilga.gov/Documents/legislation/ilcs/documents/073500050K21-101.htm> |
| `us.ead.gender-marker` | Chapter retitled, and its text does not name the EAD in its list of documents | <https://www.uscis.gov/policy-manual/volume-11-part-a-chapter-2> |

## Form links replaced (all seven old links returned 404)

`ca-vs-23`, `ca-vs-24b`, `co-jdf-205`, `ia-petition-change-of-name-adult`,
`ia-petition-change-of-name-minor-child`, `ms-form-1126-affidavit-amend-birth-certificate` and
`ut-vitalrecords-902-amendment-court-order`. Each new file was opened and is the named form. VS 23
and Form 1126 are byte-for-byte the files already on record; the other five are new versions or had
no baseline.

## Still open

- **South Dakota license.** News reports describe a mid-2026 policy asking for an amended birth
  certificate. No official text was found, so `sd.drivers-license.gender-marker` was not changed.
- **Passports.** All three travel.state.gov pages refuse our tool, and search results suggest the
  name-change page has moved. A person needs to read them first.
- **Forms that changed since their baseline and were not compared:** `al-adph-hs-33`,
  `az-aocdfgf1f-fee-waiver`, `il-affidavit-correction`, `nv-family-cover-sheet`,
  `ne-dc-6-9-5-request-waiver-publication`, `or-courts-name-sex-packet`,
  `ok-osdh-birth-certificate-request-form`. Their baselines were left alone.
- **Iowa's new petition form** says the court must wait 30 days after filing, which matches
  `ia.court-order.waiting-period`.

## Sources our tool cannot read

A person has to open these. Nothing here was confirmed or changed on 2026-12-21, except that
Mississippi's license record now cites the new law instead of the blocked page.

| Record or form | Source | Why |
|---|---|---|
| `ak-dmv-427-cert-change-of-sex` | <https://doa.alaska.gov/dmv/forms/pdfs/427.pdf> | Refuses our tool (403) |
| `ak.drivers-license.name`, `ak.drivers-license.gender-marker` | <https://doa.alaska.gov/dmv/akol/namchg.htm> | Refuses our tool (403) |
| `ar-fee-waiver-ifp` | <https://a.arlawhelp.org/ld.php?content_id=77022344> | robots.txt disallows it |
| `az.birth-certificate.fees` | <https://www.azdhs.gov/includes/content/director/vital-records.php?cont=fee-schedule> | robots.txt disallows it |
| `az.birth-certificate.gender-marker` | <https://www.azdhs.gov/includes/content/director/vital-records.php?cont=corrections-amendments-other> | robots.txt disallows it |
| `az.birth-certificate.name` | <https://www.azdhs.gov/includes/content/director/vital-records.php?cont=corrections-amendments-registrants-name> | robots.txt disallows it |
| `az.drivers-license.name` | <https://azdot.gov/mvd/services/driver-license-ID/change-your-name> | Refuses our tool (403) |
| `dc.court-order.name`, `dc-name-change-adult` | <https://www.dccourts.gov/sites/default/files/2024-01/Name_Change_Application_Full_Fillable.pdf> | Refuses our tool (403) |
| `hi.drivers-license.gender-marker`, `hi-dl-application` | <https://www4.honolulu.gov/docushare/dsweb/Get/Document-325980/State%20of%20Hawaii%20Driver_s%20License%20Application.pdf> | robots.txt disallows it |
| `ks-kdhe-amendment-request-form` | <https://www.kdhe.ks.gov/DocumentCenter/View/46270> | Refuses our tool (403) |
| `ks.birth-certificate.gender-marker`, `ks.birth-certificate.name` | <https://www.kdhe.ks.gov/FAQ.aspx?QID=265> | Refuses our tool (403) |
| `la.birth-certificate.gender-marker.agency-guidance`, `la.birth-certificate.name` | <https://ldh.la.gov/vital-records/amendments-to-birth-records> | Refuses our tool (403) |
| `md-cc-dr-60` | <https://www.courts.state.md.us/sites/default/files/court-forms/ccdr060.pdf> | Refuses our tool (403) |
| `md.court-order.name` | <https://www.courts.state.md.us/legalhelp/family/namechange> | Refuses our tool (403) |
| `me-drvs-vs7` | <https://www.maine.gov/dhhs/mecdc/sites/maine.gov.dhhs.mecdc/files/Application%20to%20Correct%20a%20Vital%20Record%20in%20Maine%20%28VS-7%29.pdf> | Refuses our tool (403) |
| `me.birth-certificate.gender-marker` | <https://www.maine.gov/dhhs/mecdc/vital-records/amend-correct-or-complete-vital-records/change-the-gender-marker-on-your-birth-record> | Refuses our tool (403) |
| `me.birth-certificate.name` | <https://www.maine.gov/dhhs/mecdc/vital-records/amend-correct-or-complete-vital-records/court-records> | Refuses our tool (403) |
| `me.drivers-license.gender-marker.law` | <https://www.maine.gov/sos/sites/maine.gov.sos/files/inline-files/Guidance%20about%20Gender%20Designations%20on%20Maine%20Drivers%20Licenses_1.pdf> | Refuses our tool (403) |
| `me.drivers-license.gender-marker`, `me-bmv-mvl20` | <https://www.maine.gov/sos/sites/maine.gov.sos/files/inline-files/GENDER%20DESIGNATION%20FORM2019.pdf> | Refuses our tool (403) |
| `me.drivers-license.name` | <https://www.maine.gov/sos/bmv/driver-licenses-and-ids/car-license/how-to-obtain-a-license> | Refuses our tool (403) |
| `mi-mdhhs-sex-designation-form` | <https://www.michigan.gov/-/media/Project/Websites/mdhhs/Folder3/Folder17/Folder217/Sex-Designation-Form-New.pdf> | Refuses our tool (403) |
| `mi-mdos-sex-designation-form` | <https://www.michigan.gov/sos/-/media/Project/Websites/sos/License-and-ID/Forms/MDOS_Sex_designation_form.pdf> | Refuses our tool (403) |
| `mi-vital-records-correction-application` | <https://www.michigan.gov/-/media/Project/Websites/mdhhs/Folder1/Folder3/DCH-0847-CHGBX.pdf> | Refuses our tool (403) |
| `mi.birth-certificate.name`, `mi.birth-certificate.gender-marker` | <https://www.michigan.gov/mdhhs/doing-business/vitalrecords/correct-change-a-vital-record-and-legal-name-change> | Refuses our tool (403) |
| `mi.drivers-license.gender-marker` | <https://www.michigan.gov/sos/all-services/license-or-id-sex-designation-correction> | Refuses our tool (403) |
| `mi.drivers-license.name` | <https://www.michigan.gov/sos/all-services/license-or-id-name-correction> | Refuses our tool (403) |
| `ms.court-order.name.age-of-majority` | <https://courts.ms.gov/images/Opinions/CO182514.pdf> | Refuses our tool (403) |
| `ms.drivers-license.name`, `ms.drivers-license.gender-marker` | <https://www.driverservicebureau.dps.ms.gov/node/303> | Refuses our tool (403) |
| `nh.court-order.fee` | <https://www.courts.nh.gov/sites/g/files/ehbemt471/files/documents/2021-06/filing_fees.pdf> | Refuses our tool (403) |
| `nh.drivers-license.name`, `nh.drivers-license.gender-marker` | <https://www.dmv.nh.gov/drivers-licensenon-driver-ids/update-personal-information> | Refuses our tool (403) |
| `ny-doh-5303` | <https://www.health.ny.gov/forms/doh-5303.pdf> | Refuses our tool (403) |
| `ny-doh-5305` | <https://www.health.ny.gov/forms/doh-5305.pdf> | Refuses our tool (403) |
| `ny.birth-certificate.gender-marker`, `ny.birth-certificate.gender-marker.affidavit`, `ny.birth-certificate.name`, `ny.birth-certificate.gender-marker.minor` | <https://www.health.ny.gov/vital_records/gender_designation_corrections.htm> | Refuses our tool (403) |
| `ny.court-order.name.minor` | <https://www.nycourts.gov/courthelp/NameChange/childNameChange.shtml> | Refuses our tool (403) |
| `ny.court-order.name` | <https://www.nycourts.gov/courthelp/Family/nameChange.shtml> | Refuses our tool (403) |
| `oh.birth-certificate.gender-marker` | <https://odh.ohio.gov/know-our-programs/vital-statistics/changing-correcting-birth-record> | Returns 404 to our tool only (known) |
| `ok.birth-certificate.gender-marker` | <https://www.oscn.net/applications/oscn/DeliverDocument.asp?CiteID=98034> | robots.txt disallows it |
| `ok.court-order.name` | <https://www.oscn.net/applications/oscn/DeliverDocument.asp?CiteID=94759> | robots.txt disallows it |
| `ri-dmv-li-1` | <https://dmv.ri.gov/media/391/download> | Refuses our tool (403) |
| `ri.birth-certificate.amendment-request` | <https://health.ri.gov/vital-records/changes-birth-death-or-marriage-records> | Refuses our tool (403) |
| `ri.drivers-license.gender-marker.form`, `ri-dmv-gender-designation` | <https://dmv.ri.gov/media/41/download> | Refuses our tool (403) |
| `ri.drivers-license.name`, `ri.drivers-license.gender-marker` | <https://dmv.ri.gov/licenses-permits-ids/drivers-licenses/name-address-change> | Refuses our tool (403) |
| `sc.court-order.fees` | <https://www.sccourts.org/courts/trial-courts/family-court/court-fees/> | robots.txt disallows it |
| `tn.court-order.name` | <https://www.shelbycountytn.gov/3826/Name-Changes> | Refuses our tool (403) |
| `tn.drivers-license.gender-marker.law` | <https://www.capitol.tn.gov/Bills/113/Bill/SB1440.pdf> | robots.txt disallows it |
| `us-dd-149` | <https://www.esd.whs.mil/Portals/54/Documents/DD/forms/dd/dd0149.pdf> | Refuses our tool (403) |
| `us-ss-5` | <https://www.ssa.gov/forms/ss-5.pdf> | Refuses our tool (403) |
| `us.passport.gender-marker` | <https://travel.state.gov/en/passports/apply/unique-needs/sex-markers.html> | Refuses our tool (403) |
| `us.passport.name.es` | <https://travel.state.gov/es/pasaportes/renovar-o-reemplazar/cambiar-o-corregir.html> | Refuses our tool (403) |
| `us.passport.name` | <https://travel.state.gov/content/travel/en/passports/have-passport/change-correct.html> | Refuses our tool (403) |
