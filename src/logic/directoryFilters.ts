import { CAREERS } from '../data/careers';
import {
  Career,
  CareerCategoryId,
  QualificationLevel,
  RiasecFamily,
  SectorType,
} from '../types/orientation';

export type DirectorySortOption = 'default' | 'az' | 'za' | 'study_asc' | 'category';

export interface DirectoryFilterCriteria {
  search: string;
  categoryId: CareerCategoryId | 'ALL';
  qualificationLevel: QualificationLevel | 'ALL';
  riasecFamily: RiasecFamily | 'ALL';
  sectorType: SectorType | 'ALL';
  alternanceOnly: boolean;
  after3eOnly: boolean;
  regulatedOrConcoursOnly: boolean;
  sortBy: DirectorySortOption;
}

export const DEFAULT_DIRECTORY_FILTERS: DirectoryFilterCriteria = {
  search: '',
  categoryId: 'ALL',
  qualificationLevel: 'ALL',
  riasecFamily: 'ALL',
  sectorType: 'ALL',
  alternanceOnly: false,
  after3eOnly: false,
  regulatedOrConcoursOnly: false,
  sortBy: 'default',
};

export function normalizeFrenchText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

const STUDY_ORDER: Record<QualificationLevel, number> = {
  infra_bac: 1,
  bac: 2,
  bac_2_3: 3,
  bac_5_plus: 4,
};

function getStudyRank(career: Career): number {
  if (career.qualificationLevel) {
    return STUDY_ORDER[career.qualificationLevel];
  }
  if (career.studyLevel === 'court') return 1;
  if (career.studyLevel === 'intermediaire') return 3;
  return 4;
}

export function filterAndSortCareers(
  careers: Career[],
  criteria: DirectoryFilterCriteria
): Career[] {
  const q = normalizeFrenchText(criteria.search);

  const filtered = careers.filter((career) => {
    if (criteria.categoryId !== 'ALL' && career.categoryId !== criteria.categoryId) {
      return false;
    }
    if (criteria.qualificationLevel !== 'ALL') {
      const qual = career.qualificationLevel;
      if (qual) {
        if (qual !== criteria.qualificationLevel) return false;
      } else {
        // Fallback si non renseigné
        if (criteria.qualificationLevel === 'infra_bac' && career.studyLevel !== 'court') return false;
        if (criteria.qualificationLevel === 'bac_2_3' && career.studyLevel !== 'intermediaire') return false;
        if (criteria.qualificationLevel === 'bac_5_plus' && career.studyLevel !== 'long') return false;
      }
    }
    if (criteria.riasecFamily !== 'ALL' && !career.riasecCodes.includes(criteria.riasecFamily)) {
      return false;
    }
    if (criteria.sectorType !== 'ALL' && career.sectorType !== criteria.sectorType) {
      return false;
    }
    if (criteria.alternanceOnly && !career.constraints.alternanceFriendly) {
      return false;
    }
    if (criteria.after3eOnly && !career.accessibleAfter3e) {
      return false;
    }
    if (
      criteria.regulatedOrConcoursOnly &&
      !career.regulatedProfession &&
      !career.concoursRequired
    ) {
      return false;
    }

    if (!q) return true;

    const searchableParts = [
      career.name,
      career.sector,
      career.category ?? '',
      career.shortTagline,
      career.studyLevelLabel,
      ...career.formationsFrance,
      ...career.missions,
      ...(career.requiredSkills ?? []),
    ];

    return searchableParts.some((part) => normalizeFrenchText(part).includes(q));
  });

  if (criteria.sortBy === 'default') {
    return filtered;
  }

  const sorted = [...filtered];
  if (criteria.sortBy === 'az') {
    sorted.sort((a, b) => a.name.localeCompare(b.name, 'fr'));
  } else if (criteria.sortBy === 'za') {
    sorted.sort((a, b) => b.name.localeCompare(a.name, 'fr'));
  } else if (criteria.sortBy === 'study_asc') {
    sorted.sort((a, b) => {
      const diff = getStudyRank(a) - getStudyRank(b);
      return diff !== 0 ? diff : a.name.localeCompare(b.name, 'fr');
    });
  } else if (criteria.sortBy === 'category') {
    sorted.sort((a, b) => {
      const catDiff = (a.categoryId ?? 'Z').localeCompare(b.categoryId ?? 'Z');
      return catDiff !== 0 ? catDiff : a.name.localeCompare(b.name, 'fr');
    });
  }

  return sorted;
}

export function getCategoryCounts(careers: Career[] = CAREERS): Record<CareerCategoryId, number> {
  const counts = {
    A: 0,
    B: 0,
    C: 0,
    D: 0,
    E: 0,
    F: 0,
    G: 0,
    H: 0,
    I: 0,
    J: 0,
    K: 0,
    L: 0,
    M: 0,
  } as Record<CareerCategoryId, number>;

  for (const career of careers) {
    if (career.categoryId && career.categoryId in counts) {
      counts[career.categoryId] += 1;
    }
  }
  return counts;
}
