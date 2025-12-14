import { describe, it, expect } from 'vitest';
import { validateContactForm, hasErrors } from '../utils/validation';
import type { ContactFormData } from '../types';

describe('Contact Form Validation', () => {
  it('should validate a correct form submission', () => {
    const validData: ContactFormData = {
      name: 'John Doe',
      phone: '+91 98765 43210',
      email: 'john@example.com',
      message: 'This is a valid message that is long enough.',
      consent: true,
    };

    const errors = validateContactForm(validData);
    expect(hasErrors(errors)).toBe(false);
    expect(Object.keys(errors).length).toBe(0);
  });

  it('should return error for empty name', () => {
    const invalidData: ContactFormData = {
      name: '',
      phone: '+91 98765 43210',
      email: 'john@example.com',
      message: 'This is a valid message.',
      consent: true,
    };

    const errors = validateContactForm(invalidData);
    expect(errors.name).toBe('Name is required');
  });

  it('should return error for short name', () => {
    const invalidData: ContactFormData = {
      name: 'J',
      phone: '+91 98765 43210',
      email: 'john@example.com',
      message: 'This is a valid message.',
      consent: true,
    };

    const errors = validateContactForm(invalidData);
    expect(errors.name).toBe('Name must be at least 2 characters');
  });

  it('should return error for invalid email', () => {
    const invalidData: ContactFormData = {
      name: 'John Doe',
      phone: '+91 98765 43210',
      email: 'invalid-email',
      message: 'This is a valid message.',
      consent: true,
    };

    const errors = validateContactForm(invalidData);
    expect(errors.email).toBe('Please enter a valid email address');
  });

  it('should return error for empty phone', () => {
    const invalidData: ContactFormData = {
      name: 'John Doe',
      phone: '',
      email: 'john@example.com',
      message: 'This is a valid message.',
      consent: true,
    };

    const errors = validateContactForm(invalidData);
    expect(errors.phone).toBe('Phone number is required');
  });

  it('should return error for short phone number', () => {
    const invalidData: ContactFormData = {
      name: 'John Doe',
      phone: '123',
      email: 'john@example.com',
      message: 'This is a valid message.',
      consent: true,
    };

    const errors = validateContactForm(invalidData);
    expect(errors.phone).toBe('Phone number must be at least 10 digits');
  });

  it('should return error for short message', () => {
    const invalidData: ContactFormData = {
      name: 'John Doe',
      phone: '+91 98765 43210',
      email: 'john@example.com',
      message: 'Short',
      consent: true,
    };

    const errors = validateContactForm(invalidData);
    expect(errors.message).toBe('Message must be at least 10 characters');
  });

  it('should return error when consent is not given', () => {
    const invalidData: ContactFormData = {
      name: 'John Doe',
      phone: '+91 98765 43210',
      email: 'john@example.com',
      message: 'This is a valid message.',
      consent: false,
    };

    const errors = validateContactForm(invalidData);
    expect(errors.consent).toBe('You must consent to be contacted');
  });

  it('should return multiple errors for multiple invalid fields', () => {
    const invalidData: ContactFormData = {
      name: '',
      phone: '',
      email: 'invalid',
      message: '',
      consent: false,
    };

    const errors = validateContactForm(invalidData);
    expect(hasErrors(errors)).toBe(true);
    expect(Object.keys(errors).length).toBeGreaterThan(1);
  });
});
