import Link from 'next/link';
import type { DocumentationPage } from '@/types';
import { getMetafieldValue } from '@/types';

interface DocCardProps {
  doc: DocumentationPage;
}

export default function DocCard({ doc }: DocCardProps) {
  const category = getMetafieldValue(doc.metadata?.category) || 'General';

  return (
    <Link
      href={`/docs/${doc.slug}`}
      className="group block bg-white rounded-2xl p-6 border border-gray-100 card-hover"
    >
      <div className="flex items-start gap-4">
        {/* Icon */}
        <div className="w-10 h-10 rounded-lg gradient-bg-light flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
          <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
        </div>

        <div className="flex-1 min-w-0">
          {/* Category badge */}
          <span className="inline-block px-2.5 py-0.5 bg-primary-50 text-primary-600 text-xs font-medium rounded-full mb-2">
            {category}
          </span>

          {/* Title */}
          <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors truncate">
            {doc.title}
          </h3>

          {/* Arrow */}
          <div className="mt-3 flex items-center gap-1 text-sm text-primary-500 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
            Read more
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
    </Link>
  );
}