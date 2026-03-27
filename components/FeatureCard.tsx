import type { Feature } from '@/types';
import { getMetafieldValue } from '@/types';

interface FeatureCardProps {
  feature: Feature;
  index?: number;
}

export default function FeatureCard({ feature, index = 0 }: FeatureCardProps) {
  const name = feature.metadata?.name || feature.title;
  const description = feature.metadata?.description || '';
  const icon = getMetafieldValue(feature.metadata?.icon) || '🚀';

  return (
    <div
      className="group relative bg-white rounded-2xl p-8 border border-gray-100 card-hover"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Icon */}
      <div className="w-14 h-14 rounded-xl gradient-bg-light flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>

      {/* Content */}
      <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
        {name}
      </h3>
      <p className="text-gray-500 leading-relaxed">
        {description}
      </p>

      {/* Hover accent */}
      <div className="absolute bottom-0 left-0 right-0 h-1 gradient-bg rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </div>
  );
}