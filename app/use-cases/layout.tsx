import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Use Cases: Case Management, Surveys, Reporting and More',
  description: 'Explore Avni\'s use cases including Case Management, Reporting, Surveys, Cohort Studies, and Mobile Medical Units. Adaptable solutions for NGOs across all sectors.',
  alternates: { canonical: '/use-cases/' },
};

export default function UseCasesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
