import test from 'node:test';
import assert from 'node:assert/strict';
import {
  isValidEmail,
  validateContactForm,
  filterProjectsByCategory,
  generateWhatsAppMessage,
  ProjectItem,
} from './portfolio-logic';

test('isValidEmail validates emails properly', () => {
  assert.equal(isValidEmail('pratiekceo@gmail.com'), true);
  assert.equal(isValidEmail('clinic.contact@dentalcare.com'), true);
  assert.equal(isValidEmail('not-an-email'), false);
  assert.equal(isValidEmail('missing@domain'), false);
  assert.equal(isValidEmail(''), false);
});

test('validateContactForm rejects empty submissions', () => {
  const result = validateContactForm({
    fullName: '',
    email: '',
    businessName: '',
    projectDetails: '',
  });

  assert.equal(result.isValid, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.email);
  assert.ok(result.errors.businessName);
  assert.ok(result.errors.projectDetails);
});

test('validateContactForm accepts valid clinic inquiry', () => {
  const result = validateContactForm({
    fullName: 'Dr. Vivek Sharma',
    email: 'drvivek@allwanidental.com',
    businessName: "Dr. Allwani's Dental Clinic",
    projectDetails: 'We need a high-converting website with online appointment booking for our clinic.',
  });

  assert.equal(result.isValid, true);
  assert.equal(Object.keys(result.errors).length, 0);
});

test('filterProjectsByCategory filters correctly', () => {
  const mockProjects: ProjectItem[] = [
    {
      id: '1',
      title: "Dr. Allwani's Dental Clinic",
      category: 'Dental Website',
      client: "Dr. Allwani's Clinic",
      description: 'Dental clinic site',
      tags: ['Dental'],
      image: '/mock.jpg',
      features: ['Appointment Booking'],
      deliverables: ['Responsive UI'],
    },
    {
      id: '2',
      title: 'Business Website',
      category: 'Business Website',
      client: 'Acme Corp',
      description: 'Corporate business site',
      tags: ['Business'],
      image: '/mock2.jpg',
      features: ['Lead Generation'],
      deliverables: ['SEO'],
    },
  ];

  const all = filterProjectsByCategory(mockProjects, 'All');
  assert.equal(all.length, 2);

  const dental = filterProjectsByCategory(mockProjects, 'Dental Website');
  assert.equal(dental.length, 1);
  assert.equal(dental[0].title, "Dr. Allwani's Dental Clinic");
});

test('generateWhatsAppMessage encodes message correctly', () => {
  const msg = generateWhatsAppMessage({
    fullName: 'Pratik',
    email: 'test@example.com',
    businessName: 'Apex Dental',
    projectDetails: 'Need a clinic landing page',
  });
  assert.ok(msg.includes('Apex%20Dental'));
  assert.ok(msg.includes('Pratik'));
});
