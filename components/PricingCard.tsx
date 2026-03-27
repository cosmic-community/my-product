import type { PricingTier } from '@/types';
import { getMetafieldValue } from '@/types';

interface PricingCardProps {
  tier: PricingTier;
}

export default function PricingCard({ tier }: PricingCardProps) {
  const planName = tier.metadata?.plan_name || tier.title;
  const price = tier.metadata?.monthly_price;
  const description = tier.metadata?.description || '';
  const includedFeatures = tier.metadata?.included_features || '';
  const ctaLabel = tier.metadata?.cta_label || 'Get Started';

  const featuredRaw = tier.metadata?.featured;
  const isFeatured =
    featuredRaw === true ||
    getMetafieldValue(featuredRaw) === 'true' ||
    getMetafieldValue(featuredRaw) === 'True' ||
    getMetafieldValue(featuredRaw) === 'Yes' ||
    getMetafieldValue(featuredRaw) === 'yes';

  const priceDisplay = price !== undefined && price !== null && price !== ''
    ? `$${price}`
    : 'Custom';

  // Parse features (comma-separated or newline-separated)
  const featuresList = includedFeatures
    ? includedFeatures.split(/[,\n]/).map((f) => f.trim()).filter(Boolean)
    : [];

  return (
    <div
      className={`relative rounded-2xl p-8 border-2 transition-all duration-300 ${
        isFeatured
          ? 'border-primary-500 bg-white shadow-2xl shadow-primary-500/10 scale-105'
          : 'border-gray-100 bg-white hover:border-primary-200 hover:shadow-lg'
      }`}
    >
      {/* Featured badge */}
      {isFeatured && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <span className="px-4 py-1.5 gradient-bg text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-lg">
            Most Popular
          </span>
        </div>
      )}

      {/* Plan name */}
      <h3 className="text-lg font-semibold text-gray-900 mb-2">{planName}</h3>

      {/* Price */}
      <div className="mb-4">
        <span className="text-5xl font-extrabold text-gray-900">{priceDisplay}</span>
        {price !== undefined && price !== null && price !== '' && (
          <span className="text-gray-400 ml-1 text-sm">/month</span>
        )}
      </div>

      {/* Description */}
      {description && (
        <p className="text-gray-500 text-sm mb-6 leading-relaxed">{description}</p>
      )}

      {/* CTA Button */}
      <button
        className={`w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-200 mb-8 ${
          isFeatured
            ? 'gradient-bg text-white shadow-lg shadow-primary-500/25 hover:opacity-90'
            : 'bg-gray-50 text-gray-900 hover:bg-gray-100 border border-gray-200'
        }`}
      >
        {ctaLabel}
      </button>

      {/* Features list */}
      {featuresList.length > 0 && (
        <div>
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">
            What&apos;s included
          </p>
          <ul className="space-y-3">
            {featuresList.map((feat, index) => (
              <li key={index} className="flex items-start gap-3">
                <svg
                  className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span className="text-sm text-gray-600">{feat}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}