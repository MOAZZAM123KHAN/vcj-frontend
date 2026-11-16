import type { Metadata } from 'next';
import ReviewClient from './ReviewClient';

export const metadata: Metadata = {
  title: 'Share Your Experience | Vimal Chhaganlal Jewellers Jaunpur',
  description:
    'Write and share your authentic Google review for Vimal Chhaganlal Jewellers, Jaunpur. Get quick review suggestions in Hinglish, Hindi, or English.',
  alternates: {
    canonical: 'https://vcjjewellers.com/review',
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function ReviewPage() {
  return <ReviewClient />;
}
