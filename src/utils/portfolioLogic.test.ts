import test from 'node:test';
import assert from 'node:assert/strict';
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
