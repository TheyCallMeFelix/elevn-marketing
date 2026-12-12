import type { Metadata } from 'next';
import type { ReactNode } from 'react';

// Preserve the existing legal-page indexing restriction pending legal review.
// This does not alter policy text, availability, navigation, or checkout.
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function LegalLayout({ children }: { children: ReactNode }) {
  return children;
}
