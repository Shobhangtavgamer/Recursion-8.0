import type { RegistrationPayload } from '../../types/hackathon';

export type FieldErrors = Partial<Record<keyof RegistrationPayload, string>>;

export interface RegistrationResult {
  referenceId: string;
  mode: 'live' | 'charter-preview';
  submittedAt: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
let lastSubmitTimestamp = 0;

function sanitizeText(value: string, maxLength = 120): string {
  return value.replace(/[\u0000-\u001F\u007F]/g, '').trim().slice(0, maxLength);
}

function isSafeHttpUrl(raw: string): boolean {
  if (!raw) return true;
  try {
    const parsed = new URL(raw);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function validateRegistration(payload: RegistrationPayload): FieldErrors {
  const errors: FieldErrors = {};

  if (sanitizeText(payload.fullName).length < 2) {
    errors.fullName = 'Enter your full name (at least 2 characters).';
  }

  if (!EMAIL_PATTERN.test(sanitizeText(payload.email))) {
    errors.email = 'Enter a valid email address for Citadel correspondence.';
  }

  if (sanitizeText(payload.organization).length < 2) {
    errors.organization = 'Enter your university, college, or organization.';
  }

  if (payload.participationType === 'guild' && sanitizeText(payload.teamName).length < 2) {
    errors.teamName = 'Provide your Guild name (or switch to Solo Builder).';
  }

  const cleanUrl = sanitizeText(payload.portfolioUrl, 240);
  if (cleanUrl && !isSafeHttpUrl(cleanUrl)) {
    errors.portfolioUrl = 'Use a valid https:// GitHub, LinkedIn, or portfolio URL.';
  }

  if (!payload.agreedToRules) {
    errors.agreedToRules = 'You must affirm the Citadel Charter & Code of Conduct.';
  }

  return errors;
}

function createReferenceId(houseId: string): string {
  const houseCode = houseId.slice(0, 3).toUpperCase();
  const suffix = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `REC8-${houseCode}-${suffix}`;
}

export async function submitRegistration(
  rawPayload: RegistrationPayload
): Promise<RegistrationResult> {
  // Silent honeypot check against automated bots
  if (rawPayload.websiteSeal.trim().length > 0) {
    return {
      referenceId: createReferenceId(rawPayload.preferredHouse),
      mode: 'charter-preview',
      submittedAt: new Date().toISOString(),
    };
  }

  const now = Date.now();
  if (now - lastSubmitTimestamp < 4000) {
    throw new Error('Please wait a few seconds before submitting again.');
  }

  const sanitized: Omit<RegistrationPayload, 'websiteSeal'> = {
    fullName: sanitizeText(rawPayload.fullName, 100),
    email: sanitizeText(rawPayload.email, 140).toLowerCase(),
    organization: sanitizeText(rawPayload.organization, 120),
    participationType: rawPayload.participationType,
    teamName:
      rawPayload.participationType === 'guild'
        ? sanitizeText(rawPayload.teamName, 80)
        : 'Solo Contender (Guild Matching)',
    teamSize: rawPayload.participationType === 'solo' ? '1' : rawPayload.teamSize,
    preferredHouse: rawPayload.preferredHouse,
    portfolioUrl: sanitizeText(rawPayload.portfolioUrl, 240),
    agreedToRules: rawPayload.agreedToRules,
  };

  const endpoint = import.meta.env.VITE_REGISTRATION_ENDPOINT?.trim();
  lastSubmitTimestamp = now;

  if (endpoint) {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 12000);
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(sanitized),
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error(`Registration service returned status ${response.status}.`);
      }

      return {
        referenceId: createReferenceId(sanitized.preferredHouse),
        mode: 'live',
        submittedAt: new Date().toISOString(),
      };
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') {
        throw new Error('The Citadel signal timed out. Please try again.');
      }
      throw error instanceof Error
        ? error
        : new Error('Unable to reach registration server. Please retry.');
    } finally {
      window.clearTimeout(timeout);
    }
  }

  // Graceful preview-mode confirmation when no backend webhook is configured
  await new Promise((resolve) => window.setTimeout(resolve, 650));

  return {
    referenceId: createReferenceId(sanitized.preferredHouse),
    mode: 'charter-preview',
    submittedAt: new Date().toISOString(),
  };
}
