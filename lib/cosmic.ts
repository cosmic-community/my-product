import { createBucketClient } from '@cosmicjs/sdk';
import type { Feature, PricingTier, DocumentationPage, Testimonial } from '@/types';

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
});

function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}

export async function getFeatures(): Promise<Feature[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'features' })
      .props(['id', 'title', 'slug', 'metadata', 'type', 'created_at', 'modified_at'])
      .depth(1);

    const features = response.objects as Feature[];
    return features.sort((a, b) => {
      const orderA = a.metadata?.display_order ?? 999;
      const orderB = b.metadata?.display_order ?? 999;
      return orderA - orderB;
    });
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch features');
  }
}

export async function getPricingTiers(): Promise<PricingTier[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'pricing-tiers' })
      .props(['id', 'title', 'slug', 'metadata', 'type', 'created_at', 'modified_at'])
      .depth(1);

    return response.objects as PricingTier[];
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch pricing tiers');
  }
}

export async function getDocumentationPages(): Promise<DocumentationPage[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'documentation-pages' })
      .props(['id', 'title', 'slug', 'metadata', 'type', 'created_at', 'modified_at'])
      .depth(1);

    const docs = response.objects as DocumentationPage[];
    return docs.sort((a, b) => {
      const orderA = a.metadata?.display_order ?? 999;
      const orderB = b.metadata?.display_order ?? 999;
      return orderA - orderB;
    });
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch documentation pages');
  }
}

export async function getDocumentationPageBySlug(slug: string): Promise<DocumentationPage | null> {
  try {
    const response = await cosmic.objects
      .findOne({
        type: 'documentation-pages',
        slug,
      })
      .props(['id', 'title', 'slug', 'metadata', 'type', 'created_at', 'modified_at'])
      .depth(1);

    if (!response.object) {
      return null;
    }

    return response.object as DocumentationPage;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null;
    }
    throw new Error('Failed to fetch documentation page');
  }
}

export async function getTestimonials(): Promise<Testimonial[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'testimonials' })
      .props(['id', 'title', 'slug', 'metadata', 'type', 'created_at', 'modified_at'])
      .depth(1);

    return response.objects as Testimonial[];
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch testimonials');
  }
}