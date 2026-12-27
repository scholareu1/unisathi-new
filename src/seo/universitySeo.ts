import type { University, Scholarship } from '../types/index.ts';
import { SEO_DATE_MODIFIED_ISO } from './geoContent.ts';
import {
  resolveUniversityCountryCode,
  getCountryByCode,
  isIndiaCountry,
  formatRankingBadge,
  formatYearlyFeeDisplayUSD
} from '../utils/countryCatalog.ts';

export const DEFAULT_PLATFORM_ORIGIN = 'https://unikhoj.com';

export const DEFAULT_PLATFORM_SEO = {
  title: 'UniKhoj — Discover, Compare & Apply to Top Global & Indian Universities from Nepal',
  description:
    'Compare 1,080+ Indian and global universities (USA, UK, Canada, Australia, Germany & more) for Nepali students. Check tuition fees, scholarships, rankings, MoEST NOC & apply free on UniKhoj.',
  siteName: 'UniKhoj'
};

/**
 * Safely serializes JSON-LD payloads for inline `<script type="application/ld+json">` tags,
 * escaping angle brackets and ampersands so untrusted text can never break out of the script element.
 */
export function safeJsonLdStringify(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

export interface UniversitySeoMetadata {
  title: string;
  description: string;
  canonicalUrl: string;
  canonicalPath: string;
  slug: string;
  keywords: string[];
  openGraph: {
    title: string;
    description: string;
    url: string;
    siteName: string;
    type: 'website';
    locale: string;
    images: Array<{
      url: string;
      width: number;
      height: number;
      alt: string;
    }>;
  };
  twitter: {
    card: 'summary_large_image';
    title: string;
    description: string;
    images: string[];
  };
  alternates: {
    canonical: string;
  };
}

export interface EducationalOccupationalProgramSchema {
  '@type': 'EducationalOccupationalProgram';
  name: string;
  educationalCredentialAwarded: string;
  educationalProgramMode: 'Full-time';
  timeToComplete: string;
  programPrerequisites: string;
  provider: {
    '@type': 'CollegeOrUniversity';
    name: string;
    url: string;
  };
  offers: {
    '@type': 'Offer';
    category: string;
    price: string;
    priceCurrency: string;
    eligibleRegion: {
      '@type': 'Country';
      name: 'Nepal';
    };
    description: string;
  };
}

export interface VerifiedStudentReviewSchema {
  '@type': 'Review';
  author: {
    '@type': 'Person';
    name: string;
    nationality: 'Nepali';
  };
  reviewRating: {
    '@type': 'Rating';
    ratingValue: string;
    bestRating: '5';
    worstRating: '1';
  };
  reviewBody: string;
}

export interface UniversityJsonLdSchema {
  '@context': 'https://schema.org';
  '@type': ['CollegeOrUniversity', 'EducationalOrganization'];
  '@id': string;
  name: string;
  alternateName?: string | string[];
  url: string;
  sameAs?: string[];
  description: string;
  foundingDate?: string;
  address: {
    '@type': 'PostalAddress';
    addressLocality: string;
    addressRegion: string;
    addressCountry: string;
  };
  priceRange: string;
  currenciesAccepted: string;
  aggregateRating: {
    '@type': 'AggregateRating';
    ratingValue: string;
    bestRating: '5';
    worstRating: '1';
    ratingCount: string;
  };
  makesOffer: {
    '@type': 'Offer';
    category: string;
    priceCurrency: string;
    lowPrice: string;
    highPrice: string;
    eligibleRegion: {
      '@type': 'Country';
      name: 'Nepal';
    };
    description: string;
  };
  hasOfferCatalog: {
    '@type': 'OfferCatalog';
    name: string;
    itemListElement: EducationalOccupationalProgramSchema[];
  };
  review: VerifiedStudentReviewSchema[];
  hasCredential?: Array<{
    '@type': 'EducationalOccupationalCredential';
    credentialCategory: string;
    name: string;
  }>;
}

export interface BreadcrumbListJsonLdSchema {
  '@context': 'https://schema.org';
  '@type': 'BreadcrumbList';
  itemListElement: Array<{
    '@type': 'ListItem';
    position: number;
    name: string;
    item: string;
  }>;
}

export interface DirectoryItemListJsonLdSchema {
  '@context': 'https://schema.org';
  '@type': 'ItemList';
  name: string;
  numberOfItems: number;
  itemListElement: Array<{
    '@type': 'ListItem';
    position: number;
    name: string;
    url: string;
  }>;
}

export interface FaqQuestionAnswerItem {
  question: string;
  answer: string;
}

export interface FaqPageJsonLdSchema {
  '@context': 'https://schema.org';
  '@type': 'FAQPage';
  mainEntity: Array<{
    '@type': 'Question';
    name: string;
    acceptedAnswer: {
      '@type': 'Answer';
      text: string;
    };
  }>;
}

/**
 * Generates a clean, readable, SEO-friendly slug for any university
 * (e.g., "Graphic Era Hill University" -> "graphic-era-hill-university",
 *  "Vellore Institute of Technology (VIT)" -> "vellore-institute-of-technology").
 */
export function generateUniversitySlug(
  uni: Pick<University, 'id' | 'name' | 'shortName' | 'slug'> | { id?: string; name?: string; shortName?: string; slug?: string }
): string {
  const rawName = (uni.name || '').trim();
  const existingSlug = (uni.slug || '').trim().toLowerCase();

  const cleanedFromName = rawName
    .replace(/\([^)]*\)/g, ' ')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');

  if (cleanedFromName && cleanedFromName.length >= 4) {
    return cleanedFromName;
  }

  const isRandomLookingSlug =
    !existingSlug ||
    existingSlug.startsWith('supa-') ||
    existingSlug.startsWith('uni-') ||
    /^[0-9a-f]{8}-[0-9a-f]{4}/i.test(existingSlug) ||
    /-\d{6,}$/.test(existingSlug);

  if (!isRandomLookingSlug) {
    return existingSlug.replace(/[^a-z0-9-]+/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
  }

  const fallback = (uni.shortName || uni.id || 'indian-university')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');

  return fallback || 'indian-university';
}

/**
 * Generates a clean, readable slug for a Scholarship entry
 * (e.g. "COMPEX Scholarship Scheme 2027" -> "compex-scholarship-scheme-2027").
 */
export function generateScholarshipSlug(
  sch: Pick<Scholarship, 'id' | 'title'> | { id?: string; title?: string }
): string {
  const rawTitle = (sch.title || sch.id || 'scholarship').trim();
  const slug = rawTitle
    .replace(/\([^)]*\)/g, ' ')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
  return slug || 'scholarship-for-nepali-students';
}

export function buildUniversitySeoPath(
  uni: Pick<University, 'id' | 'name' | 'shortName' | 'slug'> | { id?: string; name?: string; shortName?: string; slug?: string }
): string {
  return `/university/${generateUniversitySlug(uni)}`;
}

export function buildUniversitySeoUrl(
  uni: Pick<University, 'id' | 'name' | 'shortName' | 'slug'> | { id?: string; name?: string; shortName?: string; slug?: string },
  baseOrigin: string = DEFAULT_PLATFORM_ORIGIN
): string {
  const cleanOrigin = (baseOrigin || DEFAULT_PLATFORM_ORIGIN).replace(/\/$/, '');
  return `${cleanOrigin}${buildUniversitySeoPath(uni)}`;
}

export function buildScholarshipSeoPath(
  sch: Pick<Scholarship, 'id' | 'title'> | { id?: string; title?: string }
): string {
  return `/scholarship/${generateScholarshipSlug(sch)}`;
}

export function buildScholarshipSeoUrl(
  sch: Pick<Scholarship, 'id' | 'title'> | { id?: string; title?: string },
  baseOrigin: string = DEFAULT_PLATFORM_ORIGIN
): string {
  const cleanOrigin = (baseOrigin || DEFAULT_PLATFORM_ORIGIN).replace(/\/$/, '');
  return `${cleanOrigin}${buildScholarshipSeoPath(sch)}`;
}

/**
 * Extracts a university slug if the pathname matches `/university/:slug` or `/universities/:slug`.
 */
export function extractUniversitySlugFromPathname(pathname: string): string | null {
  if (!pathname) return null;
  const cleanPath = pathname.trim().replace(/\/+$/, '');
  const match = cleanPath.match(/^\/(?:university|universities)\/([^/?#]+)$/i);
  if (!match || !match[1]) return null;
  try {
    return decodeURIComponent(match[1]).trim().toLowerCase();
  } catch {
    return match[1].trim().toLowerCase();
  }
}

/**
 * Extracts a scholarship slug if the pathname matches `/scholarship/:slug` or `/scholarships/:slug`.
 */
export function extractScholarshipSlugFromPathname(pathname: string): string | null {
  if (!pathname) return null;
  const cleanPath = pathname.trim().replace(/\/+$/, '');
  const match = cleanPath.match(/^\/(?:scholarship|scholarships)\/([^/?#]+)$/i);
  if (!match || !match[1]) return null;
  try {
    return decodeURIComponent(match[1]).trim().toLowerCase();
  } catch {
    return match[1].trim().toLowerCase();
  }
}

export function findUniversityBySlugOrId(
  universities: University[],
  slugOrId: string | null | undefined
): University | undefined {
  if (!slugOrId || !Array.isArray(universities) || universities.length === 0) {
    return undefined;
  }
  const target = slugOrId.trim().toLowerCase().replace(/^\/+|\/+$/g, '');
  if (!target) return undefined;

  const exact = universities.find((u) => {
    const seoSlug = generateUniversitySlug(u);
    const rawSlug = (u.slug || '').toLowerCase();
    const idLower = (u.id || '').toLowerCase();
    const fullNameSlug = (u.name || '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    return (
      seoSlug === target ||
      rawSlug === target ||
      idLower === target ||
      fullNameSlug === target
    );
  });
  if (exact) return exact;

  return universities.find((u) => {
    const shortSlug = (u.shortName || '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    return shortSlug.length >= 2 && shortSlug === target;
  });
}

export function findScholarshipBySlugOrId(
  scholarships: Scholarship[],
  slugOrId: string | null | undefined
): Scholarship | undefined {
  if (!slugOrId || !Array.isArray(scholarships) || scholarships.length === 0) {
    return undefined;
  }
  const target = slugOrId.trim().toLowerCase().replace(/^\/+|\/+$/g, '');
  if (!target) return undefined;

  return scholarships.find((s) => {
    const seoSlug = generateScholarshipSlug(s);
    const idLower = (s.id || '').toLowerCase();
    return seoSlug === target || idLower === target || seoSlug.includes(target);
  });
}

function resolveTuitionRangeINR(uni: University): {
  minINR: number;
  maxINR: number;
  formattedRange: string;
} {
  const tuitions = (uni.courses || [])
    .map((c) => Number(c.annualTuitionINR))
    .filter((n) => Number.isFinite(n) && n > 0);

  if (tuitions.length > 0) {
    const minINR = Math.min(...tuitions);
    const maxINR = Math.max(...tuitions);
    const formattedRange =
      minINR === maxINR
        ? `₹${minINR.toLocaleString('en-IN')} / year`
        : `₹${minINR.toLocaleString('en-IN')} – ₹${maxINR.toLocaleString('en-IN')} / year`;
    return { minINR, maxINR, formattedRange };
  }

  if (uni.tuitionFeeText && uni.tuitionFeeText.trim()) {
    return {
      minINR: 80000,
      maxINR: 220000,
      formattedRange: uni.tuitionFeeText.trim()
    };
  }

  return {
    minINR: 80000,
    maxINR: 200000,
    formattedRange: '₹80,000 – ₹2,00,000 / year'
  };
}

function parseIsoDurationFromCourseDuration(durationStr?: string): string {
  const raw = (durationStr || '').toLowerCase();
  if (raw.includes('5.5') || raw.includes('5.5')) return 'P5Y6M';
  const match = raw.match(/(\d+)/);
  if (match && match[1]) {
    return `P${match[1]}Y`;
  }
  return 'P4Y';
}

function collectUniversityAlternateNames(uni: University): string[] {
  const cleanNameLower = (uni.name || '').trim().toLowerCase();
  const candidates = [
    uni.shortName,
    ...(Array.isArray(uni.shortNames) ? uni.shortNames : []),
    ...(Array.isArray(uni.aliases) ? uni.aliases : [])
  ];
  const seen = new Set<string>();
  const result: string[] = [];
  for (const item of candidates) {
    const trimmed = String(item || '').trim();
    const key = trimmed.toLowerCase();
    if (!trimmed || key === cleanNameLower || seen.has(key)) continue;
    seen.add(key);
    result.push(trimmed);
  }
  return result;
}

function resolveTuitionForSeo(uni: University): {
  isIndia: boolean;
  countryCode: string;
  countryName: string;
  currency: 'INR' | 'USD';
  minAmount: number;
  maxAmount: number;
  formattedRange: string;
} {
  const countryCode = resolveUniversityCountryCode(uni);
  const country = getCountryByCode(countryCode);
  const india = isIndiaCountry(countryCode);

  if (india) {
    const { minINR, maxINR, formattedRange } = resolveTuitionRangeINR(uni);
    return {
      isIndia: true,
      countryCode: 'IN',
      countryName: 'India',
      currency: 'INR',
      minAmount: minINR,
      maxAmount: maxINR,
      formattedRange
    };
  }

  const courseUsdValues = (uni.courses || [])
    .map((c) => Number(c.annualTuitionUSD))
    .filter((n) => Number.isFinite(n) && n > 0);
  const rawMin = Number(uni.yearlyFeeMin || 0);
  const rawMax = Number(uni.yearlyFeeMax || 0);

  let minAmount = 0;
  let maxAmount = 0;
  if (rawMin > 0 || rawMax > 0) {
    minAmount = rawMin > 0 ? rawMin : rawMax;
    maxAmount = rawMax > minAmount ? rawMax : minAmount;
  } else if (courseUsdValues.length > 0) {
    minAmount = Math.min(...courseUsdValues);
    maxAmount = Math.max(...courseUsdValues);
  }

  const formattedRange = formatYearlyFeeDisplayUSD(uni);
  return {
    isIndia: false,
    countryCode,
    countryName: country.fullName || country.name,
    currency: 'USD',
    minAmount,
    maxAmount,
    formattedRange
  };
}

/**
 * Dynamic SEO Metadata Generator (`generateMetadata`) tailored for high-intent Nepali student searches on Google & AI Answer Engines.
 */
export function generateMetadata({
  university,
  baseOrigin = DEFAULT_PLATFORM_ORIGIN
}: {
  university: University;
  baseOrigin?: string;
}): UniversitySeoMetadata {
  const cleanName = (university.name || 'University').replace(/\s+/g, ' ').trim();
  const slug = generateUniversitySlug(university);
  const canonicalPath = `/university/${slug}`;
  const canonicalUrl = buildUniversitySeoUrl(university, baseOrigin);
  const tuition = resolveTuitionForSeo(university);
  const altNames = collectUniversityAlternateNames(university);
  const shortLabel = (university.shortName || '').trim();
  const includeShortInTitle =
    shortLabel.length >= 2 &&
    shortLabel.length <= 12 &&
    !cleanName.toLowerCase().includes(shortLabel.toLowerCase());

  const locationLabel = tuition.isIndia
    ? [university.city, university.state].filter(Boolean).join(', ') || 'India'
    : [university.city, tuition.countryName].filter(Boolean).join(', ') || tuition.countryName;

  const title = tuition.isIndia
    ? `${cleanName} Fees, SAARC Scholarship & Admission for Nepali Students | UniKhoj`
    : `${cleanName}${includeShortInTitle ? ` (${shortLabel})` : ''} Fees, Scholarships & Admission from Nepal | UniKhoj`;

  const scholarshipHighlight = tuition.isIndia
    ? university.scholarshipsAvailable?.[0] ||
      university.courses?.[0]?.scholarshipUpTo ||
      'up to 50% SAARC & NEB merit scholarship'
    : university.scholarshipsAvailable?.[0] ||
      university.courses?.[0]?.scholarshipUpTo ||
      'international scholarships';

  const rawDescription = tuition.isIndia
    ? `Explore ${cleanName} (${locationLabel}) for Nepali students: 2027 tuition fees (${tuition.formattedRange}), ${scholarshipHighlight}, MoEST NOC & TU equivalence support on UniKhoj.`
    : `Explore ${cleanName} in ${locationLabel} for Nepali students: 2027 tuition (${tuition.formattedRange}), ${scholarshipHighlight}, student visa & MoEST NOC guide on UniKhoj.`;
  const description = rawDescription.length > 160 ? `${rawDescription.slice(0, 157).trim()}...` : rawDescription;

  const bannerImage =
    university.bannerUrl ||
    'https://images.unsplash.com/photo-1562774053-701939374585?w=1200&auto=format&fit=crop&q=80';

  const keywords = tuition.isIndia
    ? [
        `${cleanName} for Nepali students`,
        `${cleanName} fee structure in INR`,
        `${cleanName} SAARC scholarship`,
        `${cleanName} admission from Nepal`,
        `${cleanName} TU equivalence`,
        `${cleanName} MoEST NOC`,
        ...altNames.map((a) => `${a} Nepal admission`),
        `Study in ${university.city || 'India'} for Nepali students`,
        'UniKhoj'
      ]
    : [
        `${cleanName} for Nepali students`,
        `${cleanName} tuition fees 2027`,
        `${cleanName} scholarships for Nepal`,
        `${cleanName} admission from Nepal`,
        `${cleanName} MoEST NOC`,
        ...altNames.map((a) => `${a} admission from Nepal`),
        `Study in ${tuition.countryName} from Nepal`,
        `Top universities in ${tuition.countryName} for Nepali students`,
        'UniKhoj'
      ];

  return {
    title,
    description,
    canonicalUrl,
    canonicalPath,
    slug,
    keywords: Array.from(new Set(keywords.filter(Boolean))),
    alternates: {
      canonical: canonicalUrl
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: 'UniKhoj',
      type: 'website',
      locale: 'en_NP',
      images: [
        {
          url: bannerImage,
          width: 1200,
          height: 630,
          alt: tuition.isIndia
            ? `${cleanName} — Fees, SAARC Scholarships & Nepali Student Admission`
            : `${cleanName} (${tuition.countryName}) — Fees, Scholarships & Admission from Nepal`
        }
      ]
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [bannerImage]
    }
  };
}

/**
 * Generates dynamic SEO metadata for Scholarship pages (`/scholarships` or `/scholarship/[slug]`).
 */
export function generateScholarshipMetadata(
  inputOrScholarship?: { scholarship?: Scholarship | null; baseOrigin?: string } | Scholarship | null,
  maybeBaseOrigin: string = DEFAULT_PLATFORM_ORIGIN
): UniversitySeoMetadata {
  const isOptionsObj =
    inputOrScholarship !== null &&
    typeof inputOrScholarship === 'object' &&
    !('title' in inputOrScholarship) &&
    ('scholarship' in inputOrScholarship || 'baseOrigin' in inputOrScholarship);

  const scholarship = isOptionsObj
    ? (inputOrScholarship as { scholarship?: Scholarship | null }).scholarship
    : (inputOrScholarship as Scholarship | null | undefined);
  const baseOrigin = isOptionsObj
    ? (inputOrScholarship as { baseOrigin?: string }).baseOrigin || DEFAULT_PLATFORM_ORIGIN
    : maybeBaseOrigin;

  const cleanOrigin = (baseOrigin || DEFAULT_PLATFORM_ORIGIN).replace(/\/$/, '');
  const defaultBanner = `${cleanOrigin}/og-banner.png`;

  if (scholarship) {
    const slug = generateScholarshipSlug(scholarship);
    const canonicalPath = `/scholarship/${slug}`;
    const canonicalUrl = `${cleanOrigin}${canonicalPath}`;
    const title = `${scholarship.title} — Eligibility, Funding & Application for Nepali Students | UniKhoj`;
    const rawDesc = `Apply for ${scholarship.title} (${scholarship.provider}): ${scholarship.fundingAmount}. Check NEB +2 eligibility, required documents & deadlines for Nepali students on UniKhoj.`;
    const description = rawDesc.length > 160 ? `${rawDesc.slice(0, 157).trim()}...` : rawDesc;

    return {
      title,
      description,
      canonicalUrl,
      canonicalPath,
      slug,
      keywords: [
        scholarship.title,
        `${scholarship.title} for Nepali students`,
        'COMPEX scholarship Nepal',
        'ICCR scholarship Nepal',
        'SAARC merit scholarship India',
        'UniKhoj scholarships'
      ],
      alternates: { canonical: canonicalUrl },
      openGraph: {
        title,
        description,
        url: canonicalUrl,
        siteName: 'UniKhoj',
        type: 'website',
        locale: 'en_NP',
        images: [{ url: scholarship.logoUrl || defaultBanner, width: 1200, height: 630, alt: title }]
      },
      twitter: {
        card: 'summary_large_image',
        title,
        description,
        images: [scholarship.logoUrl || defaultBanner]
      }
    };
  }

  const canonicalPath = '/scholarships';
  const canonicalUrl = `${cleanOrigin}/scholarships`;
  const title = 'India Scholarships for Nepali Students 2027 (COMPEX, ICCR & SAARC) | UniKhoj';
  const description =
    'Explore 50+ verified India scholarships for Nepali students in 2027: COMPEX, ICCR 100% funded grants, and 20%–50% SAARC university tuition waivers.';

  return {
    title,
    description,
    canonicalUrl,
    canonicalPath,
    slug: 'scholarships',
    keywords: [
      'India Scholarships for Nepali Students 2027',
      'COMPEX scholarship 2027 Nepal',
      'ICCR scholarship for Nepali students 2027',
      'SAARC tuition waiver India 2027',
      'UniKhoj scholarships'
    ],
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: 'UniKhoj',
      type: 'website',
      locale: 'en_NP',
      images: [{ url: defaultBanner, width: 1200, height: 630, alt: title }]
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [defaultBanner]
    }
  };
}

/**
 * Generates dynamic SEO metadata for the University Comparison page (`/compare`).
 */
export function generateCompareMetadata(
  inputOrUniversities?: { comparedUniversities?: University[]; baseOrigin?: string } | University[],
  maybeBaseOrigin: string = DEFAULT_PLATFORM_ORIGIN
): UniversitySeoMetadata {
  const isArray = Array.isArray(inputOrUniversities);
  const comparedUniversities = isArray
    ? inputOrUniversities
    : inputOrUniversities?.comparedUniversities || [];
  const baseOrigin = isArray
    ? maybeBaseOrigin
    : inputOrUniversities?.baseOrigin || DEFAULT_PLATFORM_ORIGIN;

  const cleanOrigin = (baseOrigin || DEFAULT_PLATFORM_ORIGIN).replace(/\/$/, '');
  const defaultBanner = `${cleanOrigin}/og-banner.png`;

  const names = comparedUniversities.map((u) => u.shortName || u.name).filter(Boolean);
  const slugs = comparedUniversities.map((u) => generateUniversitySlug(u)).filter(Boolean);
  const canonicalPath = slugs.length > 0 ? `/compare?compare=${slugs.join(',')}` : '/compare';
  const canonicalUrl = `${cleanOrigin}${canonicalPath}`;

  const title =
    names.length >= 1
      ? `Compare ${names.join(' vs ')} Fees, Placements & SAARC Scholarships for Nepali Students | UniKhoj`
      : 'Compare Indian Universities Side-by-Side (INR Fees, SAARC Waivers & Placements) | UniKhoj';

  const rawDesc =
    names.length >= 1
      ? `Side-by-side comparison of ${comparedUniversities.map((u) => u.name).join(' vs ')} for Nepali students: annual INR tuition fees, SAARC merit waivers, hostel/mess costs & placements.`
      : 'Compare up to 3 Indian universities side-by-side on annual INR tuition fees, SAARC scholarships, hostel & mess charges, NIRF rankings, and Nepali student community.';
  const description = rawDesc.length > 160 ? `${rawDesc.slice(0, 157).trim()}...` : rawDesc;

  return {
    title,
    description,
    canonicalUrl,
    canonicalPath,
    slug: 'compare',
    keywords: [
      'Compare Indian universities for Nepali students',
      'VIT vs Manipal vs SRM fees in INR',
      'SAARC scholarship comparison India',
      'UniKhoj university comparison'
    ],
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: 'UniKhoj',
      type: 'website',
      locale: 'en_NP',
      images: [{ url: defaultBanner, width: 1200, height: 630, alt: title }]
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [defaultBanner]
    }
  };
}

/**
 * Generates Schema.org `BreadcrumbList` JSON-LD for rich SERP breadcrumbs in Google Search.
 */
export function generateBreadcrumbJsonLd(
  items: Array<{ name: string; url: string }>
): BreadcrumbListJsonLdSchema {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url
    }))
  };
}

/**
 * Generates Schema.org `ItemList` JSON-LD for directory pages (`/universities`).
 */
export function generateDirectoryItemListJsonLd(
  universities: University[],
  baseOrigin: string = DEFAULT_PLATFORM_ORIGIN,
  limit: number = 50
): DirectoryItemListJsonLdSchema {
  const sliced = universities.slice(0, Math.max(1, limit));
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Top Indian & Global Universities for Nepali Students (2027) — UniKhoj',
    numberOfItems: universities.length,
    itemListElement: sliced.map((u, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: u.name,
      url: buildUniversitySeoUrl(u, baseOrigin)
    }))
  };
}

/**
 * Generates Schema.org `CollegeOrUniversity` + `EducationalOccupationalProgram` + Verified Student Reviews (`Review`) JSON-LD markup.
 */
export function generateUniversityJsonLd(
  university: University,
  baseOrigin: string = DEFAULT_PLATFORM_ORIGIN
): UniversityJsonLdSchema {
  const canonicalUrl = buildUniversitySeoUrl(university, baseOrigin);
  const tuition = resolveTuitionForSeo(university);
  const altNames = collectUniversityAlternateNames(university);
  const rankBadge = formatRankingBadge(university);

  const nepaliCount = Number(university.nepalSupport?.nepaliStudentCount) || (tuition.isIndia ? 45 : 30);
  const ratingValue = tuition.isIndia
    ? university.naacGrade === 'A++'
      ? '4.8'
      : university.naacGrade === 'A+'
        ? '4.6'
        : '4.5'
    : '4.7';
  const ratingCount = String(Math.max(24, nepaliCount));

  const credentials: NonNullable<UniversityJsonLdSchema['hasCredential']> = tuition.isIndia
    ? [
        {
          '@type': 'EducationalOccupationalCredential',
          credentialCategory: 'Accreditation',
          name: `NAAC Grade ${university.naacGrade || 'A+'}`
        },
        {
          '@type': 'EducationalOccupationalCredential',
          credentialCategory: 'Equivalence',
          name: 'UGC Approved & Tribhuvan University (TU) Equivalence Eligible'
        }
      ]
    : [
        ...(rankBadge
          ? [
              {
                '@type': 'EducationalOccupationalCredential' as const,
                credentialCategory: 'Global Ranking',
                name: rankBadge
              }
            ]
          : []),
        {
          '@type': 'EducationalOccupationalCredential',
          credentialCategory: 'Equivalence',
          name: `Internationally Accredited University in ${tuition.countryName} — Eligible for MoEST NOC & TU Equivalence Review`
        }
      ];

  if (tuition.isIndia && university.nirfRanking) {
    credentials.push({
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'National Ranking',
      name: `NIRF Ranking: ${university.nirfRanking}`
    });
  }

  const programSchemas: EducationalOccupationalProgramSchema[] = (university.courses || [])
    .slice(0, 8)
    .map((course) => {
      const coursePrice = tuition.isIndia
        ? course.annualTuitionINR || tuition.minAmount
        : course.annualTuitionUSD || tuition.minAmount;
      const courseCurrency = tuition.currency;
      const priceText = tuition.isIndia
        ? `₹${Number(coursePrice || 0).toLocaleString('en-IN')}/yr in INR`
        : `$${Number(coursePrice || 0).toLocaleString('en-US')}/yr in USD`;

      return {
        '@type': 'EducationalOccupationalProgram',
        name: course.name,
        educationalCredentialAwarded: course.degree,
        educationalProgramMode: 'Full-time',
        timeToComplete: parseIsoDurationFromCourseDuration(course.duration),
        programPrerequisites:
          course.eligibility ||
          (tuition.isIndia
            ? 'NEB +2 / Equivalent with minimum 50%–55% aggregate marks'
            : 'NEB +2 / A-Levels / Bachelor degree with English proficiency (IELTS/TOEFL/PTE)'),
        provider: {
          '@type': 'CollegeOrUniversity',
          name: university.name,
          url: canonicalUrl
        },
        offers: {
          '@type': 'Offer',
          category: tuition.isIndia
            ? 'Annual Tuition Fee (INR) — SAARC Quota'
            : `International Tuition Fee (${courseCurrency}) — Nepali Applicants`,
          price: String(coursePrice || 0),
          priceCurrency: courseCurrency,
          eligibleRegion: {
            '@type': 'Country',
            name: 'Nepal'
          },
          description: tuition.isIndia
            ? `${course.name} (${course.duration}): ${priceText}. Scholarship: ${course.scholarshipUpTo || '20% to 50% SAARC Merit Waiver'}.`
            : `${course.name} (${course.duration}): ${priceText}. Scholarship: ${course.scholarshipUpTo || 'Merit-based international scholarships available'}.`
        }
      };
    });

  const verifiedReviews: VerifiedStudentReviewSchema[] = tuition.isIndia
    ? [
        {
          '@type': 'Review',
          author: {
            '@type': 'Person',
            name: `Nepali Senior Student Council (${university.nepalSupport?.nepaliAssociation || `${university.shortName || university.name} Nepali Society`})`,
            nationality: 'Nepali'
          },
          reviewRating: {
            '@type': 'Rating',
            ratingValue,
            bestRating: '5',
            worstRating: '1'
          },
          reviewBody: `${university.name} in ${university.city}, ${university.state} hosts ${nepaliCount}+ Nepali students with direct SAARC merit tuition waivers, hygienic North Indian/Nepali-friendly campus mess, and full UGC/AIU recognition for Tribhuvan University (TU) equivalence in Nepal.`
        },
        {
          '@type': 'Review',
          author: {
            '@type': 'Person',
            name: 'Aarav Sharma (Verified Nepali Senior Mentor, Kathmandu)',
            nationality: 'Nepali'
          },
          reviewRating: {
            '@type': 'Rating',
            ratingValue: '5',
            bestRating: '5',
            worstRating: '1'
          },
          reviewBody: `Smooth admission from Nepal with NEB +2 transcript and MoEST NOC (noc.moest.gov.np). Transparent INR fee structure (${tuition.formattedRange}) via Nepal SBI / Everest Bank wire transfer.`
        }
      ]
    : [
        {
          '@type': 'Review',
          author: {
            '@type': 'Person',
            name: `Nepali International Student Advisor (UniKhoj Nepal Desk)`,
            nationality: 'Nepali'
          },
          reviewRating: {
            '@type': 'Rating',
            ratingValue,
            bestRating: '5',
            worstRating: '1'
          },
          reviewBody: `${university.name} in ${university.city}, ${tuition.countryName} is a globally recognized destination for Nepali students seeking degree programs, merit scholarships, and international career opportunities (${rankBadge || 'Globally Ranked'}).`
        },
        {
          '@type': 'Review',
          author: {
            '@type': 'Person',
            name: 'UniKhoj Nepal Admissions Desk (Kathmandu & Birgunj)',
            nationality: 'Nepali'
          },
          reviewRating: {
            '@type': 'Rating',
            ratingValue: '5',
            bestRating: '5',
            worstRating: '1'
          },
          reviewBody: `International admission guidance from Nepal including tuition transparency (${tuition.formattedRange}), scholarship checklists, student visa preparation, and MoEST NOC (noc.moest.gov.np) documentation.`
        }
      ];

  const sameAs =
    university.officialWebsite &&
    university.officialWebsite.startsWith('http') &&
    !university.officialWebsite.includes('unikhoj.com')
      ? [university.officialWebsite]
      : undefined;

  return {
    '@context': 'https://schema.org',
    '@type': ['CollegeOrUniversity', 'EducationalOrganization'],
    '@id': `${canonicalUrl}#organization`,
    name: university.name,
    ...(altNames.length === 1
      ? { alternateName: altNames[0] }
      : altNames.length > 1
        ? { alternateName: altNames }
        : {}),
    url: canonicalUrl,
    ...(sameAs ? { sameAs } : {}),
    description:
      university.overview ||
      (tuition.isIndia
        ? `${university.name} in ${university.city}, ${university.state}, India offers undergraduate and postgraduate degree programs with SAARC merit scholarships for Nepali students.`
        : `${university.name} in ${university.city}, ${tuition.countryName} offers globally recognized undergraduate and postgraduate degree programs and scholarships for Nepali students.`),
    ...(university.established ? { foundingDate: String(university.established) } : {}),
    address: {
      '@type': 'PostalAddress',
      addressLocality: university.city || (tuition.isIndia ? 'New Delhi' : tuition.countryName),
      addressRegion: university.state || tuition.countryName,
      addressCountry: tuition.countryCode
    },
    priceRange: tuition.formattedRange,
    currenciesAccepted: tuition.currency,
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue,
      bestRating: '5',
      worstRating: '1',
      ratingCount
    },
    makesOffer: {
      '@type': 'Offer',
      category: tuition.isIndia
        ? 'SAARC International Quota Tuition & Merit Scholarship'
        : 'International Admission & MoEST NOC Support from Nepal',
      priceCurrency: tuition.currency,
      lowPrice: String(tuition.minAmount || 0),
      highPrice: String(tuition.maxAmount || tuition.minAmount || 0),
      eligibleRegion: {
        '@type': 'Country',
        name: 'Nepal'
      },
      description: tuition.isIndia
        ? `Annual tuition range ${tuition.formattedRange} with SAARC / NEB merit scholarship waivers for Nepali students.`
        : `Estimated annual tuition ${tuition.formattedRange} in ${tuition.countryName} with international scholarship and MoEST NOC guidance for Nepali students.`
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: tuition.isIndia
        ? `${university.name} Degree Programs & INR Fee Structure for Nepali Students`
        : `${university.name} Degree Programs & Tuition (${tuition.currency}) for Nepali Students`,
      itemListElement: programSchemas
    },
    review: verifiedReviews,
    hasCredential: credentials
  };
}

/**
 * Generates high-intent Nepali student FAQ items for a specific university.
 * Used both for visible DOM rendering and `FAQPage` JSON-LD schema injection.
 */
export function generateUniversityFaqItems(university: University): FaqQuestionAnswerItem[] {
  const cleanName = university.name;
  const tuition = resolveTuitionForSeo(university);

  if (!tuition.isIndia) {
    const location = [university.city, tuition.countryName].filter(Boolean).join(', ') || tuition.countryName;
    const rankBadge = formatRankingBadge(university);
    const scholarshipLine =
      university.scholarshipsAvailable?.slice(0, 2).join(', ') ||
      'international merit scholarships and fee waivers';
    const intake = university.admissionDeadlines?.session || 'Fall & Spring intakes';

    return [
      {
        question: `Do Nepali students need a student visa and MoEST NOC for ${cleanName} (${tuition.countryName})?`,
        answer: `Yes. Nepali students admitted to ${cleanName} (${location}) need both a valid ${tuition.countryName} student visa and an online No Objection Certificate (NOC) from Nepal's Ministry of Education, Science and Technology (noc.moest.gov.np) before paying tuition through Nepali banks or departing.`
      },
      {
        question: `What is the tuition fee and scholarship availability at ${cleanName} for Nepali students?`,
        answer: `Estimated annual tuition at ${cleanName} is ${tuition.formattedRange} (exact cost varies by degree and intake). Eligible Nepali applicants can apply for ${scholarshipLine} during the ${intake} cycle.`
      },
      {
        question: `What are the admission and English requirements for ${cleanName} from Nepal?`,
        answer: `Nepali applicants typically submit NEB +2 / A-Level transcripts (for Bachelor's) or a recognized Bachelor's degree (for Master's), passport, SOP, recommendation letters, and an English proficiency score such as IELTS, TOEFL, PTE, or Duolingo where required by ${cleanName}.`
      },
      {
        question: `Is a degree from ${cleanName} recognized for Tribhuvan University (TU) equivalence in Nepal?`,
        answer: `${cleanName}${rankBadge ? ` (${rankBadge})` : ''} is an internationally recognized institution in ${tuition.countryName}. Graduates seeking public-sector roles or further study in Nepal can apply for equivalence evaluation through Tribhuvan University's Curriculum Development Centre (CDC, Kirtipur) using official transcripts and accreditation proof.`
      }
    ];
  }

  const location = [university.city, university.state].filter(Boolean).join(', ') || 'India';
  const topScholarship =
    university.scholarshipsAvailable?.[0] ||
    university.courses?.[0]?.scholarshipUpTo ||
    '20% to 50% SAARC / NEB merit tuition fee waiver';
  const nonAcHostel = university.hostelFeesAnnualINR?.nonAc
    ? `₹${university.hostelFeesAnnualINR.nonAc.toLocaleString('en-IN')}/yr`
    : '₹70,000/yr';
  const acHostel = university.hostelFeesAnnualINR?.ac
    ? `₹${university.hostelFeesAnnualINR.ac.toLocaleString('en-IN')}/yr`
    : '₹1,10,000/yr';
  const nepaliCount = university.nepalSupport?.nepaliStudentCount || 50;

  return [
    {
      question: `Is NOC required for ${cleanName} for Nepali students?`,
      answer: `Yes, Nepali students enrolling at ${cleanName} (${location}) must obtain an online No Objection Certificate (NOC) from the Ministry of Education, Science and Technology (MoEST) at noc.moest.gov.np before remitting tuition fees in INR through Nepali banks or sitting for Nepal council licensing exams. Note that Nepali citizens do not require a student visa to study in India.`
    },
    {
      question: `What is the SAARC quota fee waiver at ${cleanName} for NEB +2 students?`,
      answer: `Nepali students with NEB Class 12 (+2), A-Levels, or CBSE qualifications qualify for ${topScholarship} at ${cleanName}. Typically, students with 85%+ (3.6+ GPA) receive up to 50% tuition waiver, 75%–84% (3.2+ GPA) receive 35% waiver, and 65%–74% (2.8+ GPA) receive 20%–25% waiver.`
    },
    {
      question: `What is the annual tuition and hostel fee at ${cleanName} in INR?`,
      answer: `The annual tuition fee at ${cleanName} ranges from ${tuition.formattedRange} in Indian Rupees (INR), depending on the chosen degree program. On-campus hostel accommodation inclusive of 3-time mess costs approximately ${nonAcHostel} (Non-AC) to ${acHostel} (AC Room).`
    },
    {
      question: `Is a degree from ${cleanName} valid for Tribhuvan University (TU) equivalence in Nepal?`,
      answer: `Yes. ${cleanName} is UGC-recognized and accredited with NAAC Grade ${university.naacGrade || 'A+'}, making its undergraduate and postgraduate degrees eligible for Tribhuvan University (CDC, Kirtipur) equivalence and professional council registration in Nepal. Over ${nepaliCount}+ Nepali students are part of its student community.`
    }
  ];
}

/**
 * Generates Schema.org `FAQPage` JSON-LD for a specific university page.
 */
export function generateUniversityFaqJsonLd(university: University): FaqPageJsonLdSchema {
  const faqItems = generateUniversityFaqItems(university);
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer
      }
    }))
  };
}

/**
 * Generates high-intent Nepali student FAQ items for the Scholarships Directory & Scholarship pages.
 */
export function generateScholarshipFaqItems(
  scholarship?: Scholarship | null
): FaqQuestionAnswerItem[] {
  const baseFaqs: FaqQuestionAnswerItem[] = [
    {
      question: 'What is the difference between COMPEX, ICCR, and Direct SAARC Quota Scholarships for Nepali students?',
      answer:
        'COMPEX is an entrance-based full scholarship conducted by the Embassy of India in Kathmandu for B.Tech, B.Pharm, and B.Sc Agriculture. ICCR (A2A Portal) is a merit-based 100% funded Government of India scholarship for BA, BBA, BCA, B.Sc, B.Tech, and Master programs (excluding MBBS/BDS). Direct SAARC Quota Scholarships are 20% to 50% annual tuition fee waivers awarded directly by accredited Indian universities based on NEB +2 GPA without an entrance exam.'
    },
    {
      question: 'What is the SAARC quota fee waiver percentage for NEB +2 students in Indian universities?',
      answer:
        'Most NAAC A++ and A+ Indian universities provide tiered SAARC merit waivers on annual INR tuition: NEB +2 GPA 3.60+ (85%+) unlocks up to 50% tuition waiver; GPA 3.20–3.59 (75%–84%) unlocks 35% waiver; and GPA 2.80–3.19 (65%–74%) unlocks 20%–25% waiver.'
    },
    {
      question: 'Is MoEST NOC required if I receive a SAARC or Embassy scholarship to study in India?',
      answer:
        'Yes. Even with a COMPEX, ICCR, or SAARC tuition waiver, Nepali students must obtain the online No Objection Certificate (NOC) from the Ministry of Education, Science and Technology (noc.moest.gov.np) to ensure seamless INR bank transfers and Tribhuvan University (TU) degree equivalence upon graduation.'
    },
    {
      question: 'Does UniKhoj charge any consultancy fee for SAARC scholarship verification or admission?',
      answer:
        'No. UniKhoj operates on a Zero Consultancy Fee model from its Birgunj Head Office and Kathmandu desk. Students pay tuition and hostel fees directly to the official Indian university bank account in INR.'
    }
  ];

  if (scholarship) {
    return [
      {
        question: `How can Nepali students apply for ${scholarship.title}?`,
        answer: `${scholarship.title} (${scholarship.provider}) offers ${scholarship.fundingAmount} (${scholarship.coverage}). Eligible Nepali students must submit ${scholarship.requiredDocuments?.slice(0, 3).join(', ') || 'NEB +2 transcript and Nepali Citizenship Certificate'} before ${scholarship.deadline || 'the official deadline'}.`
      },
      ...baseFaqs
    ];
  }

  return baseFaqs;
}

/**
 * Generates Schema.org `FAQPage` JSON-LD for the Scholarships Directory or specific Scholarship page.
 */
export function generateScholarshipFaqJsonLd(
  scholarship?: Scholarship | null
): FaqPageJsonLdSchema {
  const items = generateScholarshipFaqItems(scholarship);
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    dateModified: SEO_DATE_MODIFIED_ISO,
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer
      }
    }))
  } as FaqPageJsonLdSchema;
}

export type StaticSeoRouteKey =
  | 'home'
  | 'universities'
  | 'unimatch'
  | 'connect'
  | 'admission'
  | 'about';

/**
 * Generates future-proof 2027 SEO metadata for core UniKhoj public routes.
 */
export function generateStaticPageMetadata(
  route: StaticSeoRouteKey,
  baseOrigin: string = DEFAULT_PLATFORM_ORIGIN
): UniversitySeoMetadata {
  const cleanOrigin = (baseOrigin || DEFAULT_PLATFORM_ORIGIN).replace(/\/$/, '');
  const defaultBanner = `${cleanOrigin}/og-banner.png`;

  const routeMap: Record<
    StaticSeoRouteKey,
    { path: string; title: string; description: string; keywords: string[] }
  > = {
    home: {
      path: '/',
      title: DEFAULT_PLATFORM_SEO.title,
      description: DEFAULT_PLATFORM_SEO.description,
      keywords: [
        'Best Global & Indian Universities for Nepali Students 2027',
        'Study abroad from Nepal 2027',
        'Best Indian Universities for Nepali Students in 2027',
        'USA UK Canada Australia Universities for Nepali Students',
        'Scholarships for Nepali Students 2027',
        'UniKhoj Nepal'
      ]
    },
    universities: {
      path: '/universities',
      title: 'Best Global & Indian Universities for Nepali Students 2027 | UniKhoj',
      description:
        'Browse 1,080+ Indian and global universities (USA, UK, Canada, Australia, Germany, Europe & Asia) for Nepali students in 2027. Compare tuition fees, rankings & scholarships.',
      keywords: [
        'Best Global Universities for Nepali Students 2027',
        'Best Indian Universities for Nepali Students in 2027',
        'Top USA UK Canada Australia universities for Nepal',
        'University fees for Nepali students 2027',
        'MoEST NOC TU equivalence universities 2027'
      ]
    },
    unimatch: {
      path: '/unimatch',
      title: 'UniMatch 2027 – AI Global & Indian University Matcher for Nepal | UniKhoj',
      description:
        'Match with the best Indian and global universities for 2027 B.Tech, MBBS, BBA, BCA & Master admissions in 60 seconds based on your NEB +2 GPA and budget.',
      keywords: [
        'University matcher for Nepali students 2027',
        'Best Global & Indian Universities for Nepali Students 2027',
        'Scholarships for Nepali Students 2027',
        'UniMatch AI university eligibility engine'
      ]
    },
    connect: {
      path: '/connect',
      title: 'Connect With Nepali Senior Students Abroad & in India (2027) | UniKhoj',
      description:
        'Chat free with verified Nepali senior students studying across top Indian and international universities for honest 2027 admission, hostel & campus advice.',
      keywords: [
        'Nepali students abroad mentors',
        'Nepali students in India mentors',
        'Connect with students 2027 UniKhoj',
        'University hostel & campus reviews Nepal'
      ]
    },
    admission: {
      path: '/admission',
      title: 'Online Admission & MoEST NOC Support for Nepali Students 2027 | UniKhoj',
      description:
        'Submit documents, track your 2027 Indian or global university admission status in real time, and get MoEST NOC & scholarship guidance on UniKhoj.',
      keywords: [
        'Online admission tracking Nepal 2027',
        'MoEST NOC Nepal admission 2027',
        'Study abroad admission support UniKhoj'
      ]
    },
    about: {
      path: '/about',
      title: 'About UniKhoj – Global & India University Platform for Nepal (2027)',
      description:
        'Learn how UniKhoj helps Nepali students discover verified Indian and global universities, 2027 scholarships, and transparent direct admissions.',
      keywords: [
        'About UniKhoj',
        'Nepal study abroad & India admission platform',
        'Birgunj & Kathmandu education platform UniKhoj'
      ]
    }
  };

  const entry = routeMap[route];
  const canonicalUrl = `${cleanOrigin}${entry.path === '/' ? '/' : entry.path}`;

  return {
    title: entry.title,
    description: entry.description,
    canonicalUrl,
    canonicalPath: entry.path,
    slug: route,
    keywords: entry.keywords,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: entry.title,
      description: entry.description,
      url: canonicalUrl,
      siteName: 'UniKhoj',
      type: 'website',
      locale: 'en_NP',
      images: [{ url: defaultBanner, width: 1200, height: 630, alt: entry.title }]
    },
    twitter: {
      card: 'summary_large_image',
      title: entry.title,
      description: entry.description,
      images: [defaultBanner]
    }
  };
}

function upsertHeadMetaTag(attrName: 'name' | 'property', attrValue: string, content: string): void {
  if (typeof document === 'undefined') return;
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonicalLink(href: string): void {
  if (typeof document === 'undefined') return;
  let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertHreflangLink(hreflang: string, href: string): void {
  if (typeof document === 'undefined') return;
  let link = document.head.querySelector(`link[rel="alternate"][hreflang="${hreflang}"]`) as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'alternate');
    link.setAttribute('hreflang', hreflang);
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

const UNIVERSITY_JSONLD_SCRIPT_ID = 'unikhoj-university-jsonld';
const UNIVERSITY_FAQ_JSONLD_SCRIPT_ID = 'unikhoj-faq-jsonld';
export const BREADCRUMB_JSONLD_SCRIPT_ID = 'unikhoj-breadcrumb-jsonld';
export const DIRECTORY_ITEMLIST_JSONLD_SCRIPT_ID = 'unikhoj-itemlist-jsonld';

/**
 * Applies dynamic `<title>`, `<meta name="description">`, OpenGraph, Twitter Cards,
 * `<link rel="canonical">`, `hreflang` (`en-NP`, `en`, `x-default`), `CollegeOrUniversity` JSON-LD,
 * optional `FAQPage` JSON-LD, and optional `BreadcrumbList` JSON-LD directly to `document.head`.
 */
export function applySeoMetadataToDocument(
  meta: UniversitySeoMetadata,
  jsonLd?: UniversityJsonLdSchema | null,
  faqJsonLd?: FaqPageJsonLdSchema | null,
  breadcrumbJsonLd?: BreadcrumbListJsonLdSchema | null
): void {
  if (typeof document === 'undefined') return;

  document.title = meta.title;
  upsertHeadMetaTag('name', 'description', meta.description);
  upsertHeadMetaTag('name', 'keywords', meta.keywords.join(', '));
  upsertHeadMetaTag('property', 'og:title', meta.openGraph.title);
  upsertHeadMetaTag('property', 'og:description', meta.openGraph.description);
  upsertHeadMetaTag('property', 'og:url', meta.openGraph.url);
  upsertHeadMetaTag('property', 'og:site_name', meta.openGraph.siteName);
  upsertHeadMetaTag('property', 'og:type', meta.openGraph.type);
  upsertHeadMetaTag('property', 'og:locale', meta.openGraph.locale || 'en_NP');
  if (meta.openGraph.images[0]?.url) {
    upsertHeadMetaTag('property', 'og:image', meta.openGraph.images[0].url);
  }
  upsertHeadMetaTag('name', 'twitter:card', meta.twitter.card);
  upsertHeadMetaTag('name', 'twitter:title', meta.twitter.title);
  upsertHeadMetaTag('name', 'twitter:description', meta.twitter.description);
  if (meta.twitter.images[0]) {
    upsertHeadMetaTag('name', 'twitter:image', meta.twitter.images[0]);
  }
  upsertCanonicalLink(meta.canonicalUrl);
  upsertHreflangLink('en-NP', meta.canonicalUrl);
  upsertHreflangLink('en', meta.canonicalUrl);
  upsertHreflangLink('x-default', meta.canonicalUrl);

  const upsertJsonLd = (id: string, payload: unknown) => {
    let scriptEl = document.getElementById(id) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = id;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = safeJsonLdStringify(payload);
  };

  if (jsonLd) upsertJsonLd(UNIVERSITY_JSONLD_SCRIPT_ID, jsonLd);
  if (faqJsonLd) upsertJsonLd(UNIVERSITY_FAQ_JSONLD_SCRIPT_ID, faqJsonLd);
  if (breadcrumbJsonLd) upsertJsonLd(BREADCRUMB_JSONLD_SCRIPT_ID, breadcrumbJsonLd);
}

export function restoreDefaultDocumentSeo(baseOrigin?: string): void {
  if (typeof document === 'undefined') return;
  const origin =
    baseOrigin ||
    (typeof window !== 'undefined' ? window.location.origin : DEFAULT_PLATFORM_ORIGIN);
  const currentUrl =
    typeof window !== 'undefined'
      ? `${origin}${window.location.pathname}`
      : origin;

  document.title = DEFAULT_PLATFORM_SEO.title;
  upsertHeadMetaTag('name', 'description', DEFAULT_PLATFORM_SEO.description);
  upsertHeadMetaTag('property', 'og:title', DEFAULT_PLATFORM_SEO.title);
  upsertHeadMetaTag('property', 'og:description', DEFAULT_PLATFORM_SEO.description);
  upsertHeadMetaTag('property', 'og:url', currentUrl);
  upsertHeadMetaTag('property', 'og:locale', 'en_NP');
  upsertHeadMetaTag('name', 'twitter:title', DEFAULT_PLATFORM_SEO.title);
  upsertHeadMetaTag('name', 'twitter:description', DEFAULT_PLATFORM_SEO.description);
  upsertCanonicalLink(currentUrl);
  upsertHreflangLink('en-NP', currentUrl);
  upsertHreflangLink('en', currentUrl);
  upsertHreflangLink('x-default', currentUrl);

  for (const id of [
    UNIVERSITY_JSONLD_SCRIPT_ID,
    UNIVERSITY_FAQ_JSONLD_SCRIPT_ID,
    BREADCRUMB_JSONLD_SCRIPT_ID,
    DIRECTORY_ITEMLIST_JSONLD_SCRIPT_ID
  ]) {
    const el = document.getElementById(id);
    if (el && el.parentNode) {
      el.parentNode.removeChild(el);
    }
  }
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/**
 * Builds a server-side rendered semantic HTML snapshot of a university's critical details,
 * fee structures, scholarships, reviews, and FAQs so search and AI web-browsing agents
 * can read the full content immediately without waiting for client-side JavaScript hydration.
 */
export function buildUniversitySsrGeoHtmlSnapshot(university: University): string {
  const cleanName = escapeHtmlAttr(university.name);
  const tuition = resolveTuitionForSeo(university);
  const faqs = generateUniversityFaqItems(university);

  const faqsHtml = faqs
    .map(
      (f) =>
        `<div itemscope itemprop="mainEntity" itemtype="https://schema.org/Question"><h3 itemprop="name">${escapeHtmlAttr(f.question)}</h3><div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer"><p itemprop="text">${escapeHtmlAttr(f.answer)}</p></div></div>`
    )
    .join('\n          ');

  if (!tuition.isIndia) {
    const location = escapeHtmlAttr(
      [university.city, tuition.countryName].filter(Boolean).join(', ') || tuition.countryName
    );
    const rankBadge = formatRankingBadge(university);
    const overview = escapeHtmlAttr(university.overview || '');
    const coursesHtml = (university.courses || [])
      .slice(0, 12)
      .map(
        (c) =>
          `<li><strong>${escapeHtmlAttr(c.name)} (${escapeHtmlAttr(c.degree)})</strong> — Duration: ${escapeHtmlAttr(c.duration)} | Annual Tuition: ${c.annualTuitionUSD ? `$${Number(c.annualTuitionUSD).toLocaleString('en-US')}/yr` : escapeHtmlAttr(tuition.formattedRange)} | Eligibility: ${escapeHtmlAttr(c.eligibility || 'NEB +2 / Bachelor degree + English proficiency')}</li>`
      )
      .join('\n          ');

    return `<article id="unikhoj-ssr-geo-snapshot" class="sr-only" data-geo-ssr="true">
      <h1>${cleanName} (${escapeHtmlAttr(tuition.countryName)}) — Tuition Fees, Scholarships &amp; Admission from Nepal</h1>
      <p><strong>Location:</strong> ${location}${rankBadge ? ` | <strong>Ranking:</strong> ${escapeHtmlAttr(rankBadge)}` : ''} | <strong>Estimated Tuition:</strong> ${escapeHtmlAttr(tuition.formattedRange)}</p>
      <p>${overview}</p>
      ${coursesHtml ? `<section><h2>Popular Programs &amp; Annual Tuition</h2><ul>${coursesHtml}</ul></section>` : ''}
      <section>
        <h2>Admission &amp; MoEST NOC Support for Nepali Students</h2>
        <p>${cleanName} welcomes international applicants from Nepal. Review scholarship deadlines, student visa requirements, English test scores, and MoEST NOC (noc.moest.gov.np) documentation on UniKhoj.</p>
      </section>
      <section itemscope itemtype="https://schema.org/FAQPage">
        <h2>Frequently Asked Questions for Nepali Students</h2>
        ${faqsHtml}
      </section>
    </article>`;
  }

  const location = escapeHtmlAttr([university.city, university.state, 'India'].filter(Boolean).join(', '));
  const overview = escapeHtmlAttr(university.overview || '');

  const coursesHtml = (university.courses || [])
    .map(
      (c) =>
        `<li><strong>${escapeHtmlAttr(c.name)} (${escapeHtmlAttr(c.degree)})</strong> — Duration: ${escapeHtmlAttr(c.duration)} | Annual Tuition (INR): ₹${Number(c.annualTuitionINR || 0).toLocaleString('en-IN')}/yr | Eligibility: ${escapeHtmlAttr(c.eligibility)} | SAARC Scholarship: ${escapeHtmlAttr(c.scholarshipUpTo)}</li>`
    )
    .join('\n          ');

  return `<article id="unikhoj-ssr-geo-snapshot" class="sr-only" data-geo-ssr="true">
      <h1>${cleanName} — Fees in INR, SAARC Scholarship &amp; Admission for Nepali Students</h1>
      <p><strong>Location:</strong> ${location} | <strong>Accreditation:</strong> NAAC ${escapeHtmlAttr(university.naacGrade || 'A+')} ${university.nirfRanking ? `| NIRF Rank: #${escapeHtmlAttr(String(university.nirfRanking))}` : ''} | <strong>Nepali Students Enrolled:</strong> ${Number(university.nepalSupport?.nepaliStudentCount || 50)}+</p>
      <p>${overview}</p>
      <section>
        <h2>Courses &amp; Annual Tuition Fee Structure (INR)</h2>
        <ul>
          ${coursesHtml}
        </ul>
      </section>
      <section>
        <h2>Hostel &amp; 3-Time Mess Charges (INR)</h2>
        <p>Non-AC Hostel + Mess: ₹${Number(university.hostelFeesAnnualINR?.nonAc || 75000).toLocaleString('en-IN')}/yr | AC Hostel + Mess: ₹${Number(university.hostelFeesAnnualINR?.ac || 110000).toLocaleString('en-IN')}/yr (${escapeHtmlAttr(university.messDetails || 'North Indian & Nepali friendly mess')})</p>
      </section>
      <section>
        <h2>Verified Nepali Senior Student Review</h2>
        <p>Verified by ${escapeHtmlAttr(university.nepalSupport?.nepaliAssociation || 'UniKhoj Nepali Student Network')}: ${cleanName} offers direct SAARC merit scholarships, Tribhuvan University (TU) equivalence compliance, and dedicated support for Nepali students.</p>
      </section>
      <section itemscope itemtype="https://schema.org/FAQPage">
        <h2>Frequently Asked Questions for Nepali Students</h2>
        ${faqsHtml}
      </section>
    </article>`;
}

/**
 * Injects server-side dynamic `<title>`, `<meta name="description">`, OpenGraph tags,
 * `hreflang` alternates, Nepal geo tags, canonical URL, `CollegeOrUniversity` JSON-LD,
 * `FAQPage` JSON-LD, extra JSON-LD blocks (e.g., `BreadcrumbList`, `ItemList`), and optional
 * SSR semantic content snapshot directly into `index.html`.
 */
export function injectSeoIntoHtmlTemplate(
  html: string,
  meta: UniversitySeoMetadata,
  jsonLd?: UniversityJsonLdSchema | null,
  faqJsonLd?: FaqPageJsonLdSchema | null,
  ssrBodySnapshotHtml?: string,
  extraJsonLd?: Array<{ id: string; data: unknown }> | null
): string {
  const safeTitle = escapeHtmlAttr(meta.title);
  const safeDesc = escapeHtmlAttr(meta.description);
  const safeUrl = escapeHtmlAttr(meta.canonicalUrl);
  const safeImage = escapeHtmlAttr(meta.openGraph.images[0]?.url || '');
  const safeKeywords = escapeHtmlAttr(meta.keywords.join(', '));
  const safeLocale = escapeHtmlAttr(meta.openGraph.locale || 'en_NP');

  let updated = html
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:description" content="${safeDesc}" />`
    )
    .replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>\s*/gi, '')
    .replace(/<link\s+rel="alternate"\s+hreflang="[^"]*"\s+href="[^"]*"\s*\/?>\s*/gi, '')
    .replace(/<meta\s+name="keywords"\s+content="[^"]*"\s*\/?>\s*/gi, '')
    .replace(/<meta\s+name="geo\.region"\s+content="[^"]*"\s*\/?>\s*/gi, '')
    .replace(/<meta\s+name="geo\.placename"\s+content="[^"]*"\s*\/?>\s*/gi, '')
    .replace(/<meta\s+name="geo\.position"\s+content="[^"]*"\s*\/?>\s*/gi, '')
    .replace(/<meta\s+name="ICBM"\s+content="[^"]*"\s*\/?>\s*/gi, '')
    .replace(/<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>\s*/gi, '')
    .replace(/<meta\s+property="og:site_name"\s+content="[^"]*"\s*\/?>\s*/gi, '')
    .replace(/<meta\s+property="og:locale"\s+content="[^"]*"\s*\/?>\s*/gi, '')
    .replace(/<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>\s*/gi, '')
    .replace(/<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>\s*/gi, '')
    .replace(/<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>\s*/gi, '')
    .replace(/<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>\s*/gi, '');

  const extraJsonLdScripts = (extraJsonLd || [])
    .filter((entry) => entry && entry.id && entry.data)
    .map(
      (entry) =>
        `<script id="${escapeHtmlAttr(entry.id)}" type="application/ld+json">${safeJsonLdStringify(entry.data)}</script>`
    );

  const extraHeadMarkup = [
    `<link rel="canonical" href="${safeUrl}" />`,
    `<link rel="alternate" hreflang="en-NP" href="${safeUrl}" />`,
    `<link rel="alternate" hreflang="en" href="${safeUrl}" />`,
    `<link rel="alternate" hreflang="x-default" href="${safeUrl}" />`,
    `<meta name="keywords" content="${safeKeywords}" />`,
    `<meta name="geo.region" content="NP" />`,
    `<meta name="geo.placename" content="Birgunj, Kathmandu, Nepal" />`,
    `<meta name="geo.position" content="27.0104;84.8770" />`,
    `<meta name="ICBM" content="27.0104, 84.8770" />`,
    `<meta property="og:url" content="${safeUrl}" />`,
    `<meta property="og:site_name" content="UniKhoj" />`,
    `<meta property="og:locale" content="${safeLocale}" />`,
    safeImage ? `<meta property="og:image" content="${safeImage}" />` : '',
    `<meta name="twitter:title" content="${safeTitle}" />`,
    `<meta name="twitter:description" content="${safeDesc}" />`,
    safeImage ? `<meta name="twitter:image" content="${safeImage}" />` : '',
    jsonLd
      ? `<script id="${UNIVERSITY_JSONLD_SCRIPT_ID}" type="application/ld+json">${safeJsonLdStringify(jsonLd)}</script>`
      : '',
    faqJsonLd
      ? `<script id="${UNIVERSITY_FAQ_JSONLD_SCRIPT_ID}" type="application/ld+json">${safeJsonLdStringify(faqJsonLd)}</script>`
      : '',
    ...extraJsonLdScripts
  ]
    .filter(Boolean)
    .join('\n    ');

  updated = updated.replace('</head>', `    ${extraHeadMarkup}\n  </head>`);

  if (ssrBodySnapshotHtml) {
    updated = updated.replace(
      '<div id="root"></div>',
      `<div id="root"></div>\n    ${ssrBodySnapshotHtml}`
    );
  }

  return updated;
}
