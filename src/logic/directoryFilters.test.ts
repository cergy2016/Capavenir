import test from 'node:test';
import assert from 'node:assert/strict';
import { CAREERS } from '../data/careers';
import { CAREER_CATEGORIES } from '../data/careerCategories';
import {
  DEFAULT_DIRECTORY_FILTERS,
  filterAndSortCareers,
  getCategoryCounts,
} from './directoryFilters';

test('le catalogue complet contient exactement 250 métiers uniques répartis sur les 13 catégories A à M', () => {
  assert.equal(CAREERS.length, 250);
  const uniqueIds = new Set(CAREERS.map((c) => c.id));
  assert.equal(uniqueIds.size, 250);

  const counts = getCategoryCounts(CAREERS);
  assert.equal(CAREER_CATEGORIES.length, 13);
  let total = 0;
  for (const cat of CAREER_CATEGORIES) {
    assert.ok(counts[cat.id] >= 12, `Catégorie ${cat.id} doit contenir au moins 12 métiers`);
    total += counts[cat.id];
  }
  assert.equal(total, 250);
});

test('chaque métier dispose des données françaises enrichies (catégorie, salaire brut/net, ressources officielles)', () => {
  for (const career of CAREERS) {
    assert.ok(career.categoryId, `${career.id} doit avoir un categoryId`);
    assert.ok(career.category, `${career.id} doit avoir un libellé de catégorie`);
    assert.ok(career.qualificationLevel, `${career.id} doit avoir un qualificationLevel`);
    assert.ok(career.sectorType, `${career.id} doit avoir un sectorType`);
    assert.ok(career.grossSalary?.beginner, `${career.id} doit avoir grossSalary.beginner`);
    assert.ok(career.grossSalary?.experienced, `${career.id} doit avoir grossSalary.experienced`);
    assert.ok(
      career.officialResources && career.officialResources.length >= 2,
      `${career.id} doit avoir au moins 2 ressources officielles`
    );
    for (const res of career.officialResources) {
      assert.ok(res.url.startsWith('https://'), `${career.id}: lien officiel non HTTPS`);
    }
  }
});

test('filterAndSortCareers gère la recherche sans accents, les catégories A-M, après la 3e et le tri', () => {
  const accentMatch = filterAndSortCareers(CAREERS, {
    ...DEFAULT_DIRECTORY_FILTERS,
    search: 'electricien',
  });
  assert.ok(accentMatch.some((c) => c.id === 'electricien'));

  const orthoMatch = filterAndSortCareers(CAREERS, {
    ...DEFAULT_DIRECTORY_FILTERS,
    search: 'orthophoniste',
  });
  assert.equal(orthoMatch.length >= 1, true);
  assert.equal(orthoMatch[0].id, 'orthophoniste');

  const catG = filterAndSortCareers(CAREERS, {
    ...DEFAULT_DIRECTORY_FILTERS,
    categoryId: 'G',
  });
  assert.equal(catG.length, 24);
  assert.ok(catG.every((c) => c.categoryId === 'G'));

  const after3e = filterAndSortCareers(CAREERS, {
    ...DEFAULT_DIRECTORY_FILTERS,
    after3eOnly: true,
  });
  assert.ok(after3e.length >= 40);
  assert.ok(after3e.every((c) => c.accessibleAfter3e === true));

  const sortedAz = filterAndSortCareers(CAREERS, {
    ...DEFAULT_DIRECTORY_FILTERS,
    sortBy: 'az',
  });
  assert.equal(sortedAz.length, 250);
  assert.ok(sortedAz[0].name.localeCompare(sortedAz[1].name, 'fr') <= 0);
});
