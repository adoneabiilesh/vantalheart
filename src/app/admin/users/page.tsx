import { UserManagement } from '@/components/user-management';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export default async function AdminUsersPage() {
  const session = await getServerSession(authOptions);
  
  return (
    <UserManagement 
      currentUserRole={session?.user?.role || 'CONSUMER'} 
    />
  );
}

