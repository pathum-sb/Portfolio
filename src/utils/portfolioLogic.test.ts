import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CASE_STUDIES,
  getAdjacentCaseStudies,
  getCaseStudyBySlug,
  shouldShowMediumCta,
} from '../data/caseStudies';
import { PROJECTS } from '../data/portfolio';
import {
  filterProjectsByCategory,
  findProjectsBySkill,
  getCategoryCounts,
  getNextAndPrevProject,
  validateContactForm,
} from './portfolioLogic';

test('filterProjectsByCategory returns expected project subsets', () => {
  assert.equal(filterProjectsByCategory(PROJECTS, 'all').length, 5);
  assert.equal(filterProjectsByCategory(PROJECTS, 'production').length, 2);
  assert.equal(filterProjectsByCategory(PROJECTS, 'ai').length, 2);
  assert.equal(filterProjectsByCategory(PROJECTS, 'iot').length, 1);
});

test('getCategoryCounts totals accurately across all buckets', () => {
  const counts = getCategoryCounts(PROJECTS);
  assert.deepEqual(counts, {
    all: 5,
    production: 2,
    ai: 2,
    iot: 1,
  });
});

test('findProjectsBySkill resolves direct technologies and semantic aliases', () => {
  const postgresMatches = findProjectsBySkill(PROJECTS, 'PostgreSQL');
  assert.equal(postgresMatches.length, 3);

  const ragMatches = findProjectsBySkill(PROJECTS, 'RAG pipelines');
  assert.ok(ragMatches.some((p) => p.id === 'coco-care'));

  const arduinoMatches = findProjectsBySkill(PROJECTS, 'C++ (Arduino)');
  assert.equal(arduinoMatches.length, 1);
  assert.equal(arduinoMatches[0].id, 'smart-worker-helmet');
});

test('validateContactForm rejects invalid input and accepts valid inquiries', () => {
  const emptyResult = validateContactForm({
    name: '',
    email: 'invalid-email',
    organization: '',
    message: 'Hi',
  });
  assert.equal(emptyResult.isValid, false);
  assert.ok(emptyResult.errors.name);
  assert.ok(emptyResult.errors.email);
  assert.ok(emptyResult.errors.message);

  const validResult = validateContactForm({
    name: 'Nimal Perera',
    email: 'nimal@company.lk',
    organization: 'Colombo Labs',
    message: 'We would love to discuss a Software Engineering internship opportunity.',
  });
  assert.equal(validResult.isValid, true);
  assert.deepEqual(validResult.errors, {});
});

test('getNextAndPrevProject wraps cyclically across case studies', () => {
  const firstNav = getNextAndPrevProject(PROJECTS, PROJECTS[0].id);
  assert.equal(firstNav.prev?.id, PROJECTS[PROJECTS.length - 1].id);
  assert.equal(firstNav.next?.id, PROJECTS[1].id);
});

test('getCaseStudyBySlug resolves all three redesigned case studies and rejects unknown slugs', () => {
  const teddy = getCaseStudyBySlug('teddy-mobile');
  const clearfix = getCaseStudyBySlug('clearfix-mobile');
  const coco = getCaseStudyBySlug('coco-care');
  assert.ok(teddy);
  assert.ok(clearfix);
  assert.ok(coco);
  assert.equal(teddy.hero.title, 'TEDDY Mobile');
  assert.equal(clearfix.hero.title, 'ClearFix Mobile');
  assert.equal(coco.hero.title, 'Coco Care');
  assert.equal(getCaseStudyBySlug('altera')?.hero.title, 'AltEra');
  assert.equal(
    getCaseStudyBySlug('smart-helmet')?.hero.title,
    'SmartGuard Helmet'
  );
  assert.equal(getCaseStudyBySlug('non-existent'), null);
});

test('getAdjacentCaseStudies orders TEDDY Mobile, ClearFix Mobile, and Coco Care without duplication', () => {
  const teddyNav = getAdjacentCaseStudies('teddy-mobile');
  assert.equal(teddyNav.prev, null);
  assert.equal(teddyNav.next?.slug, 'clearfix-mobile');

  const clearfixNav = getAdjacentCaseStudies('clearfix-mobile');
  assert.equal(clearfixNav.prev?.slug, 'teddy-mobile');
  assert.equal(clearfixNav.next?.slug, 'coco-care');

  const cocoNav = getAdjacentCaseStudies('coco-care');
  assert.equal(cocoNav.prev?.slug, 'clearfix-mobile');
  assert.equal(cocoNav.next?.slug, 'altera');

  const alteraNav = getAdjacentCaseStudies('altera');
  assert.equal(alteraNav.prev?.slug, 'coco-care');
  assert.equal(alteraNav.next?.slug, 'smart-helmet');

  const helmetNav = getAdjacentCaseStudies('smart-helmet');
  assert.equal(helmetNav.prev?.slug, 'altera');
  assert.equal(helmetNav.next, null);
});

test('shouldShowMediumCta hides CTA when URL is empty or invalid and shows when valid', () => {
  assert.equal(shouldShowMediumCta(''), false);
  assert.equal(shouldShowMediumCta('   '), false);
  assert.equal(shouldShowMediumCta(undefined), false);
  assert.equal(shouldShowMediumCta('not-a-url'), false);
  assert.equal(shouldShowMediumCta('javascript:alert(1)'), false);
  assert.equal(
    shouldShowMediumCta('https://medium.com/@pathumsanjaya/teddy-mobile-case-study'),
    true
  );
});

test('case study stacks remain verified and isolated without cross-contamination', () => {
  assert.equal(CASE_STUDIES.length, 5);

  const teddy = getCaseStudyBySlug('teddy-mobile')!;
  const clearfix = getCaseStudyBySlug('clearfix-mobile')!;
  const coco = getCaseStudyBySlug('coco-care')!;
  const altera = getCaseStudyBySlug('altera')!;
  const helmet = getCaseStudyBySlug('smart-helmet')!;

  const teddyTechs = teddy.techStack.flatMap((group) => group.items);
  const clearfixTechs = clearfix.techStack.flatMap((group) => group.items);
  const cocoTechs = coco.techStack.flatMap((group) => group.items);
  const alteraTechs = altera.techStack.flatMap((group) => group.items);
  const helmetTechs = helmet.techStack.flatMap((group) => group.items);

  assert.ok(teddyTechs.includes('React 18'));
  assert.ok(teddyTechs.includes('JavaScript'));
  assert.ok(teddyTechs.includes('C# (.NET)'));
  assert.ok(!teddyTechs.includes('TypeScript'));
  assert.ok(!teddyTechs.includes('PL/pgSQL'));

  assert.ok(clearfixTechs.includes('TypeScript'));
  assert.ok(clearfixTechs.includes('PL/pgSQL'));
  assert.ok(!clearfixTechs.includes('C# (.NET)'));
  assert.ok(!clearfixTechs.includes('Chart.js'));

  assert.ok(cocoTechs.includes('pgvector'));
  assert.ok(cocoTechs.includes('Azure Custom Vision'));
  assert.ok(cocoTechs.includes('Groq'));
  assert.ok(!cocoTechs.includes('C# (.NET)'));

  assert.ok(alteraTechs.includes('Convex'));
  assert.ok(alteraTechs.includes('Groq LLM'));
  assert.ok(!alteraTechs.includes('PostgreSQL'));

  assert.ok(helmetTechs.includes('NodeMCU ESP8266'));
  assert.ok(helmetTechs.includes('Socket.IO'));
  assert.ok(helmetTechs.includes('MongoDB'));
  assert.ok(!helmetTechs.includes('Convex'));

  assert.equal(shouldShowMediumCta(teddy.fullCaseStudyCta.mediumArticleUrl), false);
  assert.equal(shouldShowMediumCta(clearfix.fullCaseStudyCta.mediumArticleUrl), false);
  assert.equal(shouldShowMediumCta(coco.fullCaseStudyCta.mediumArticleUrl), false);
});
