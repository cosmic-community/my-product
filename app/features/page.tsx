import type { Metadata } from 'next';
import FeatureCard from '@/components/FeatureCard';
import { getFeatures } from '@/lib/cosmic';

export const metadata: Metadata = {
  title: 'Features – My Product',
  description: 'Explore all the powerful features that make My Product the best choice for your team.',
};

export const revalidate = 60;

export default async function FeaturesPage() {
  const features = await getFeatures();

  return (
    <>
      {/* Header */}
      <section className="relative overflow-hidden py-20 gradient-bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-block px-3 py-1 bg-primary-100 text-primary-700 text-xs font-semibold uppercase tracking-wider rounded-full mb-4">
              Features
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
              Powerful features for{' '}
              <span className="gradient-text">modern teams</span>
            </h1>
            <p className="text-lg text-gray-500 leading-relaxed">
              Everything you need to build, ship, and scale your product — all in one platform.
            </p>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {features.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <FeatureCard key={feature.id} feature={feature} index={index} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No features yet</h3>
              <p className="text-gray-500">Features will appear here once they are added to Cosmic.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}