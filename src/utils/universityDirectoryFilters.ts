import type { University } from '../types/index.ts';
import type { CountryIsoCode } from '../components/CountryFlag.tsx';

export type DirectoryStatusFilter = 'active' | 'upcoming';

export const DIRECTORY_STATUS_FILTER_ORDER: readonly DirectoryStatusFilter[] = [
  'active',
  'upcoming',
] as const;

export const DIRECTORY_TOOLBAR_CONTROL_ORDER = [
  'Active',
  'Upcoming',
  'Sort',
  'Filters',
] as const;

export interface GlobalStudyDestination {
  id: string;
  name: string;
  code: CountryIsoCode;
  intakeText: string;
  status: 'active' | 'coming_soon';
}

export const GLOBAL_STUDY_DESTINATIONS: GlobalStudyDestination[] = [
  { id: 'australia', name: 'Australia', code: 'AU', intakeText: 'Feb & Jul Intakes', status: 'coming_soon' },
  { id: 'uk', name: 'UK', code: 'GB', intakeText: 'Sep & Jan Intakes', status: 'coming_soon' },
  { id: 'usa', name: 'USA', code: 'US', intakeText: 'Fall & Spring Intakes', status: 'coming_soon' },
  { id: 'canada', name: 'Canada', code: 'CA', intakeText: 'Fall & Winter Intakes', status: 'coming_soon' },
  { id: 'germany', name: 'Germany', code: 'DE', intakeText: 'Winter & Summer', status: 'coming_soon' },
  { id: 'south-korea', name: 'South Korea', code: 'KR', intakeText: 'Mar & Sep Intakes', status: 'coming_soon' },
  { id: 'japan', name: 'Japan', code: 'JP', intakeText: 'Apr & Oct Intakes', status: 'coming_soon' },
  { id: 'france', name: 'France', code: 'FR', intakeText: 'Sep & Spring Intakes', status: 'coming_soon' },
  { id: 'new-zealand', name: 'New Zealand', code: 'NZ', intakeText: 'Feb & Jul Intakes', status: 'coming_soon' },
  { id: 'ireland', name: 'Ireland', code: 'IE', intakeText: 'Sep & Jan Intakes', status: 'coming_soon' },
  { id: 'china', name: 'China', code: 'CN', intakeText: 'Sep & Mar Intakes', status: 'coming_soon' },
  { id: 'uae', name: 'UAE', code: 'AE', intakeText: 'Sep, Jan & May', status: 'coming_soon' },
  { id: 'netherlands', name: 'Netherlands', code: 'NL', intakeText: 'Sep & Feb Intakes', status: 'coming_soon' },
  { id: 'italy', name: 'Italy', code: 'IT', intakeText: 'Sep & Feb Intakes', status: 'coming_soon' },
  { id: 'singapore', name: 'Singapore', code: 'SG', intakeText: 'Aug & Jan Intakes', status: 'coming_soon' },
  { id: 'finland', name: 'Finland', code: 'FI', intakeText: 'Aug & Jan Intakes', status: 'coming_soon' },
];

/**
 * Dynamically formats the current month & year for the Explore Universities
 * meta strip (e.g. "Latest: December 2026") so it rolls over automatically.
 */
export function formatLatestMonthYear(date: Date = new Date()): string {
  const monthYear = date.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });
  return `Latest: ${monthYear}`;
}

/**
 * Formats the availability count label cleanly (e.g. "785 Indian Universities Available"),
 * dynamically using the live university count and falling back to 785 only if empty.
 */
export function formatAvailableUniversitiesLabel(
  count: number,
  fallbackCount = 785
): string {
  const resolved = Number.isFinite(count) && count > 0 ? Math.floor(count) : fallbackCount;
  return `${resolved} Indian Universities Available`;
}

/**
 * Filters the 16 upcoming global study destinations cleanly by search term
 * without being overridden by India-specific university filters.
 */
export function filterUpcomingDestinations(
  destinations: readonly GlobalStudyDestination[],
  searchTerm: string
): GlobalStudyDestination[] {
  const normalized = searchTerm.trim().toLowerCase();
  const upcomingOnly = destinations.filter(
    (d) => d.status.trim().toLowerCase() === 'coming_soon'
  );

  if (!normalized) {
    return upcomingOnly;
  }

  return upcomingOnly.filter((d) => {
    const haystack = `${d.name} ${d.id} ${d.code} ${d.intakeText}`.toLowerCase();
    return haystack.includes(normalized);
  });
}

/**
 * Priority tier for Active directory view:
 *   0 = Active / Ongoing admission
 *   1 = Upcoming intake (surfaced above closed/inactive entries)
 *   2 = Closed / Inactive / Archived
 */
export function getUniversityAvailabilityTier(
  university: Pick<University, 'publishStatus' | 'admissionDeadlines'>
): 0 | 1 | 2 {
  const publishStatus = (university.publishStatus || 'published').trim().toLowerCase();
  const sessionText = (university.admissionDeadlines?.session || '').trim().toLowerCase();
  const isOngoing = university.admissionDeadlines?.isOngoing;

  if (publishStatus === 'archived') {
    return 2;
  }

  if (
    sessionText.includes('upcoming') ||
    sessionText.includes('coming soon') ||
    sessionText.includes('launching')
  ) {
    return 1;
  }

  if (isOngoing === false) {
    return 2;
  }

  return 0;
}

/**
 * Stable priority ordering for the Active filter: keeps Active (tier 0) first,
 * surfaces Upcoming entries (tier 1) directly above any closed/inactive entries (tier 2),
 * while preserving the existing sort order inside each tier.
 */
export function prioritizeActiveAndUpcomingUniversities<
  T extends Pick<University, 'publishStatus' | 'admissionDeadlines'>
>(universities: readonly T[]): T[] {
  return universities
    .map((uni, originalIndex) => ({
      uni,
      originalIndex,
      tier: getUniversityAvailabilityTier(uni),
    }))
    .sort((a, b) => {
      if (a.tier !== b.tier) {
        return a.tier - b.tier;
      }
      return a.originalIndex - b.originalIndex;
    })
    .map((entry) => entry.uni);
}
