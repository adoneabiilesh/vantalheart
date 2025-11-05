import dynamicImport from 'next/dynamic';

// Force dynamic rendering
export const dynamic = 'force-dynamic';
export const revalidate = 0;

const CreatorDashboardContent = dynamicImport(() => import('@/components/creator-dashboard-content'), {
  ssr: false,
  loading: () => (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black mx-auto mb-4"></div>
        <p>Loading Creator Dashboard...</p>
      </div>
    </div>
  )
});

export default function CreatorDashboardPage() {
  return <CreatorDashboardContent />;
}
