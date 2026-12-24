import React from 'react';
import { buildMetadata } from '@/lib/seo';
import './rest-account-deletion.css';

// Metadata lives here because page.tsx is a client component and cannot export it.
export const metadata = buildMetadata({
  title: 'Restaurant Account Deletion',
  description:
    'Request deletion of your USTART restaurant partner account by emailing partner@ustart.in with your restaurant name and mobile number.',
  path: '/rest-account-deletion',
});

export default function RestAccountDeletionLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
