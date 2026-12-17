/**
 * Pure helper functions and business logic for Pratik's Portfolio
 */

export interface ContactFormData {
  fullName: string;
  email: string;
  businessName: string;
  projectDetails: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof ContactFormData, string>>;
}

export function isValidEmail(email: string): boolean {
  if (!email || typeof email !== 'string') return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
}

export function validateContactForm(data: ContactFormData): ValidationResult {
  const errors: Partial<Record<keyof ContactFormData, string>> = {};

  if (!data.fullName || data.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  if (!data.email || !isValidEmail(data.email)) {
    errors.email = 'Please provide a valid email address.';
  }

  if (!data.businessName || data.businessName.trim().length < 2) {
    errors.businessName = 'Please enter your clinic or business name.';
  }

  if (!data.projectDetails || data.projectDetails.trim().length < 10) {
    errors.projectDetails = 'Please share a brief note about your project (at least 10 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Dental Website' | 'Healthcare Website' | 'Business Website';
  client: string;
  description: string;
  tags: string[];
  image: string;
  metrics?: string;
  features: string[];
  deliverables: string[];
}

export function filterProjectsByCategory(
  projects: ProjectItem[],
  selectedCategory: string
): ProjectItem[] {
  if (!selectedCategory || selectedCategory === 'All') {
    return projects;
  }
  return projects.filter(
    (p) => p.category.toLowerCase() === selectedCategory.toLowerCase()
  );
}

export function generateWhatsAppMessage(data: ContactFormData): string {
  const greeting = `Hi Pratik! I saw your portfolio and would like to discuss a website project for ${data.businessName.trim() || 'my business'}.`;
  const senderInfo = data.fullName ? ` My name is ${data.fullName.trim()}.` : '';
  const details = data.projectDetails ? ` Details: ${data.projectDetails.trim()}` : '';
  return encodeURIComponent(`${greeting}${senderInfo}${details}`);
}
