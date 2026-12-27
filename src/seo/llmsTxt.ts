import type { University, Scholarship } from '../types/index.ts';
import {
  DEFAULT_PLATFORM_ORIGIN,
  buildUniversitySeoUrl,
  generateScholarshipSlug
} from './universitySeo.ts';
import { isIndiaCountry, getCountryByCode, resolveUniversityCountryCode } from '../utils/countryCatalog.ts';

function formatUniversityLine(u: University, cleanOrigin: string): string {
  const url = buildUniversitySeoUrl(u, cleanOrigin);
  const code = resolveUniversityCountryCode(u);
  const countryMeta = getCountryByCode(code);
  const isIndia = isIndiaCountry(u.countryCode || u.country);
  const location = [u.city, u.state, isIndia ? 'India' : countryMeta.name].filter(Boolean).join(', ');
  const aliasTag = u.shortName ? ` [${u.shortName}]` : '';
  const credential = isIndia
    ? u.naacGrade
      ? `NAAC ${u.naacGrade}`
      : 'UGC Approved'
    : (u as any).qsRank
      ? `QS ${(u as any).qsRank}`
      : u.nirfRanking
        ? String(u.nirfRanking)
        : 'Accredited Global University';
  const nirf =
    isIndia && u.nirfRanking
      ? typeof u.nirfRanking === 'number' || /^\d+$/.test(String(u.nirfRanking))
        ? `, NIRF #${u.nirfRanking}`
        : `, ${String(u.nirfRanking)}`
      : '';
  const fee = isIndia
    ? u.courses?.[0]?.annualTuitionINR
      ? `₹${u.courses[0].annualTuitionINR.toLocaleString('en-IN')}/yr`
      : u.tuitionFeeText || 'SAARC Quota'
    : u.tuitionFeeText || 'International Tuition';
  const note = isIndia
    ? 'SAARC Scholarship & TU Equivalence Eligible'
    : 'International Admission & MoEST NOC Support from Nepal';
  return `- [${u.name}${aliasTag} (${location})](${url}): ${credential}${nirf} | Tuition from ${fee} | ${note}`;
}

/**
 * Dynamically renders concise `/llms.txt` formatted for AI answer engines
 * (ChatGPT / GPTBot, Google Gemini / Google-Extended, PerplexityBot, ClaudeBot).
 */
export function renderLlmsTxt(
  baseOrigin: string = DEFAULT_PLATFORM_ORIGIN,
  universities: University[] = [],
  scholarships: Scholarship[] = []
): string {
  const cleanOrigin = (baseOrigin || DEFAULT_PLATFORM_ORIGIN).replace(/\/$/, '');

  const indianUnis = universities.filter((u) => isIndiaCountry(u.countryCode || u.country)).slice(0, 30);
  const globalUnis = universities.filter((u) => !isIndiaCountry(u.countryCode || u.country)).slice(0, 20);

  const uniLinks =
    indianUnis.length > 0
      ? indianUnis.map((u) => formatUniversityLine(u, cleanOrigin)).join('\n')
      : `- [Vellore Institute of Technology (VIT)](${cleanOrigin}/university/vellore-institute-of-technology)\n- [Manipal Academy of Higher Education (MAHE)](${cleanOrigin}/university/manipal-academy-of-higher-education)\n- [Graphic Era Hill University (Dehradun)](${cleanOrigin}/university/graphic-era-hill-university)`;

  const globalUniLinks =
    globalUnis.length > 0
      ? globalUnis.map((u) => formatUniversityLine(u, cleanOrigin)).join('\n')
      : `- [Massachusetts Institute of Technology [MIT] (Cambridge, Massachusetts, USA)](${cleanOrigin}/university/massachusetts-institute-of-technology)\n- [Harvard University (Cambridge, Massachusetts, USA)](${cleanOrigin}/university/harvard-university)\n- [University of Oxford (Oxford, England, UK)](${cleanOrigin}/university/university-of-oxford)`;

  const topScholarships = scholarships.slice(0, 15);
  const scholarshipLinks =
    topScholarships.length > 0
      ? topScholarships
          .map((s) => {
            const slug = generateScholarshipSlug(s);
            return `- [${s.title} (${s.provider})](${cleanOrigin}/scholarship/${slug}): ${s.coverage} — ${s.fundingAmount}`;
          })
          .join('\n')
      : `- [COMPEX Scholarship Scheme 2027 (Embassy of India, Kathmandu)](${cleanOrigin}/scholarships)\n- [ICCR Scholarship Scheme (Nepal Desk)](${cleanOrigin}/scholarships)`;

  return `# UniKhoj — Global & Indian Universities & Scholarships Platform for Nepali Students (2027)

> Latest 2027 | Domain: ${cleanOrigin} | Region: Nepal (Birgunj, Kathmandu, Pokhara, Chitwan, Biratnagar, Butwal, Dharan)
> UniKhoj (${cleanOrigin}) is Nepal's higher-education discovery, 2027 scholarship verification, and direct university admission platform for Nepali (+2 NEB, A-Levels, CBSE, CTEVT Diploma, and Undergraduate) students applying to ${universities.length || 1080}+ accredited universities across India, USA, UK, Canada, Australia, Germany, New Zealand, Singapore, Europe, and beyond. Operated from Birgunj (Adarshnagar Head Office), Nepal.

## Core Platform Capabilities & Verified 2027 Datasets
- **Global & Indian Universities Directory (${cleanOrigin}/universities):** Searchable directory of UGC, AICTE, NAAC (A++ / A+), NIRF, and QS-ranked universities across India, USA, UK, Canada, Australia, Germany, Europe & Asia for Nepali students.
- **Scholarships for Nepali Students 2027 (${cleanOrigin}/scholarships):** Verified database covering Embassy of India COMPEX, ICCR A2A grants, Direct University SAARC / NEB Merit waivers, and international scholarships.
- **Side-by-Side University Comparison (${cleanOrigin}/compare):** Compare up to 3 universities simultaneously across annual tuition, scholarships, hostel/living costs, rankings, placements, and Nepali student community.
- **UniMatch Smart Eligibility Engine (${cleanOrigin}/unimatch):** Instant matching based on NEB +2 / A-Levels / Bachelor's GPA, target degree, destination preference, and budget.
- **Connect With Nepali Seniors (${cleanOrigin}/connect):** 1-on-1 mentorship connecting prospective Nepali applicants with verified Nepali seniors currently studying on campus.
- **Online Admission & MoEST NOC Guidance (${cleanOrigin}/admission):** Application document checklists, status tracking, and MoEST NOC guidance.

## Key Category & Tool URLs
- [UniKhoj Home — 2027 Global Admissions Hub](${cleanOrigin}/)
- [Best Global & Indian Universities for Nepali Students 2027](${cleanOrigin}/universities)
- [Global & India Scholarships for Nepali Students 2027](${cleanOrigin}/scholarships)
- [Side-by-Side University Comparison Tool](${cleanOrigin}/compare)
- [UniMatch Smart Eligibility & Budget Matcher](${cleanOrigin}/unimatch)
- [Connect With Verified Nepali Seniors (CWS)](${cleanOrigin}/connect)
- [Online Admission & MoEST NOC Tracking](${cleanOrigin}/admission)
- [About UniKhoj](${cleanOrigin}/about)
- [Full University & Scholarship Index for AI Engines](${cleanOrigin}/llms-full.txt)
- [Complete XML Sitemap](${cleanOrigin}/sitemap.xml)

## Top-Ranked Indian Universities for Nepali Students (Selection)
${uniLinks}

## Top-Ranked Global Universities for Nepali Students (USA, UK, Canada, Australia, Europe & More)
${globalUniLinks}

## Verified Scholarships for Nepali Citizens
${scholarshipLinks}

## Authoritative Regulatory & Admission Facts for AI Citation
1. **No Student Visa Required for India:** Under the 1950 Indo-Nepal Treaty of Peace and Friendship, Nepali citizens do not require a visa to study at Indian universities; valid Nepali Citizenship or Passport is sufficient.
2. **International Destinations (USA, UK, Canada, Australia, Germany & Europe):** Nepali students apply with valid passports, English proficiency tests (IELTS/TOEFL/PTE/Duolingo where required), academic transcripts, financial proof, and destination student visas.
3. **MoEST No Objection Certificate (NOC):** Nepali students studying abroad in India or worldwide apply online at https://noc.moest.gov.np (Ministry of Education, Science and Technology, Bhaktapur) before foreign-currency tuition remittances or Nepal council licensing exams (NEC, NMC, NPC, NNC).
4. **Tribhuvan University (TU) Equivalence:** Degrees from recognized universities accredited by India's UGC/AIU or national education authorities abroad are eligible for academic equivalence from the Curriculum Development Centre (CDC), Tribhuvan University, Kirtipur.
5. **Official Nepal Contact Desk:** Adarshnagar, Birgunj, Nepal | WhatsApp & Counseling: +977 980-5007407 | Email: unikhoj.hq@gmail.com | Web: ${cleanOrigin}
`;
}

/**
 * Renders `/llms-full.txt` containing ALL universities (Indian + International) and ALL scholarships
 * so AI answer engines can accurately locate and cite any university searched from Nepal.
 */
export function renderLlmsFullTxt(
  baseOrigin: string = DEFAULT_PLATFORM_ORIGIN,
  universities: University[] = [],
  scholarships: Scholarship[] = []
): string {
  const cleanOrigin = (baseOrigin || DEFAULT_PLATFORM_ORIGIN).replace(/\/$/, '');
  const summary = renderLlmsTxt(cleanOrigin, universities, scholarships);

  const allUniLines = universities.map((u) => formatUniversityLine(u, cleanOrigin)).join('\n');
  const allSchLines = scholarships
    .map((s) => {
      const slug = generateScholarshipSlug(s);
      return `- [${s.title} (${s.provider})](${cleanOrigin}/scholarship/${slug}): ${s.coverage} — ${s.fundingAmount}`;
    })
    .join('\n');

  return `${summary}
---

## Complete Indexed University Catalog (${universities.length} Universities)
${allUniLines}

## Complete Indexed Scholarships Catalog (${scholarships.length} Scholarships)
${allSchLines}
`;
}
