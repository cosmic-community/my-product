import type { Testimonial } from '@/types';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  const customerName = testimonial.metadata?.customer_name || testimonial.title;
  const roleAndCompany = testimonial.metadata?.role_and_company || '';
  const quote = testimonial.metadata?.quote || '';
  const rating = testimonial.metadata?.rating ?? 5;
  const headshot = testimonial.metadata?.headshot;

  const renderStars = (count: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <svg
        key={i}
        className={`w-4 h-4 ${i < count ? 'text-yellow-400' : 'text-gray-200'}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path
          fillRule="evenodd"
          d="M10 15.585l-6.327 3.323 1.209-7.044L0 7.132l7.071-1.028L10 0l2.929 6.104L20 7.132l-4.882 4.732 1.209 7.044z"
          clipRule="evenodd"
        />
      </svg>
    ));
  };

  return (
    <div className="bg-white rounded-2xl p-8 border border-gray-100 card-hover flex flex-col h-full">
      {/* Stars */}
      <div className="flex gap-0.5 mb-4">
        {renderStars(typeof rating === 'number' ? rating : 5)}
      </div>

      {/* Quote */}
      <blockquote className="text-gray-600 leading-relaxed flex-1 mb-6">
        &ldquo;{quote}&rdquo;
      </blockquote>

      {/* Author */}
      <div className="flex items-center gap-4 pt-4 border-t border-gray-50">
        {headshot?.imgix_url ? (
          <img
            src={`${headshot.imgix_url}?w=96&h=96&fit=crop&auto=format,compress`}
            alt={customerName}
            width={48}
            height={48}
            className="w-12 h-12 rounded-full object-cover ring-2 ring-primary-50"
          />
        ) : (
          <div className="w-12 h-12 rounded-full gradient-bg-light flex items-center justify-center text-primary-600 font-bold text-lg">
            {customerName.charAt(0).toUpperCase()}
          </div>
        )}
        <div>
          <p className="font-semibold text-gray-900 text-sm">{customerName}</p>
          {roleAndCompany && (
            <p className="text-gray-400 text-xs">{roleAndCompany}</p>
          )}
        </div>
      </div>
    </div>
  );
}