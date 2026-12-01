import type { Story } from './types';

export const SITE_NAME = 'Kakdwip';
export const SITE_URL = (process.env.EXPO_PUBLIC_SITE_URL ?? 'https://www.kakdwip.co.in').replace(/\/$/, '');
/** Show the "Sample" tag on placeholder stories. Set EXPO_PUBLIC_SHOW_SAMPLE=false for real content. */
export const SHOW_SAMPLE = process.env.EXPO_PUBLIC_SHOW_SAMPLE !== 'false';
export const TIP_EMAIL = process.env.EXPO_PUBLIC_CONTACT_EMAIL ?? 'tips@example.com'; // TODO: real address

export const SOCIAL = {
  facebook: 'https://www.facebook.com/kakdwipcity',
  instagram: 'https://www.instagram.com/kakdwipcity',
  youtube: 'https://www.youtube.com/kakdwip',
};

export const storyPath = (s: Pick<Story, 'section' | 'slug'>) => `/${s.section}/${s.slug}`;
export const storyUrl = (s: Pick<Story, 'section' | 'slug'>) => `${SITE_URL}${storyPath(s)}`;
