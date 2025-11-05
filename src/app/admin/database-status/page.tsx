'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  CheckCircleIcon, 
  XCircleIcon, 
  ExclamationTriangleIcon,
  ArrowPathIcon
} from '@heroicons/react/24/outline';

interface DatabaseStatus {
  success: boolean;
  message?: string;
  error?: string;
  details?: string;
  supabaseUrl?: string;
  timestamp?: string;
}

export default function DatabaseStatusPage() {
  const [status, setStatus] = useState<DatabaseStatus | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const checkDatabaseStatus = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/test-db');
      const data = await response.json();
      setStatus(data);
    } catch (error) {
      setStatus({
        success: false,
        error: 'Failed to check database status',
        details: error instanceof Error ? error.message : 'Unknown error'
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    checkDatabaseStatus();
  }, []);

  const getStatusIcon = () => {
    if (isLoading) {
      return <ArrowPathIcon className="h-6 w-6 animate-spin text-blue-500" />;
    }
    if (status?.success) {
      return <CheckCircleIcon className="h-6 w-6 text-green-500" />;
    }
    if (status?.error) {
      return <XCircleIcon className="h-6 w-6 text-red-500" />;
    }
    return <ExclamationTriangleIcon className="h-6 w-6 text-yellow-500" />;
  };

  const getStatusBadge = () => {
    if (isLoading) {
      return <Badge variant="secondary">Checking...</Badge>;
    }
    if (status?.success) {
      return <Badge className="bg-green-100 text-green-800">Connected</Badge>;
    }
    return <Badge variant="destructive">Disconnected</Badge>;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Database Status</h1>
          <p className="text-gray-600 mt-2">Check the connection status of your database</p>
        </div>

        <div className="space-y-6">
          {/* Status Card */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  {getStatusIcon()}
                  <div>
                    <CardTitle>Database Connection</CardTitle>
                    <CardDescription>
                      Supabase PostgreSQL connection status
                    </CardDescription>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  {getStatusBadge()}
                  <Button
                    onClick={checkDatabaseStatus}
                    disabled={isLoading}
                    variant="outline"
                    size="sm"
                  >
                    <ArrowPathIcon className="h-4 w-4 mr-2" />
                    Refresh
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {status && (
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Status Message</h4>
                    <p className={`text-sm ${
                      status.success ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {status.message || status.error}
                    </p>
                  </div>

                  {status.details && (
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Details</h4>
                      <p className="text-sm text-gray-600">{status.details}</p>
                    </div>
                  )}

                  {status.supabaseUrl && (
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Supabase URL</h4>
                      <p className="text-sm text-gray-600 font-mono">{status.supabaseUrl}</p>
                    </div>
                  )}

                  {status.timestamp && (
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Last Checked</h4>
                      <p className="text-sm text-gray-600">
                        {new Date(status.timestamp).toLocaleString()}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Environment Variables Status */}
          <Card>
            <CardHeader>
              <CardTitle>Environment Variables</CardTitle>
              <CardDescription>
                Check if all required environment variables are set
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">NEXT_PUBLIC_SUPABASE_URL</span>
                  <Badge variant={process.env.NEXT_PUBLIC_SUPABASE_URL ? "default" : "destructive"}>
                    {process.env.NEXT_PUBLIC_SUPABASE_URL ? 'Set' : 'Missing'}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">SUPABASE_SERVICE_ROLE_KEY</span>
                  <Badge variant={process.env.SUPABASE_SERVICE_ROLE_KEY ? "default" : "destructive"}>
                    {process.env.SUPABASE_SERVICE_ROLE_KEY ? 'Set' : 'Missing'}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">NEXTAUTH_SECRET</span>
                  <Badge variant={process.env.NEXTAUTH_SECRET ? "default" : "destructive"}>
                    {process.env.NEXTAUTH_SECRET ? 'Set' : 'Missing'}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">DATABASE_URL</span>
                  <Badge variant={process.env.DATABASE_URL ? "default" : "destructive"}>
                    {process.env.DATABASE_URL ? 'Set' : 'Missing'}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Setup Instructions */}
          <Card>
            <CardHeader>
              <CardTitle>Setup Instructions</CardTitle>
              <CardDescription>
                Follow these steps to set up your database connection
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">1. Set up Supabase</h4>
                  <ul className="text-sm text-gray-600 space-y-1 ml-4">
                    <li>• Create a new project at <a href="https://supabase.com" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">supabase.com</a></li>
                    <li>• Get your project URL and API keys from the project settings</li>
                    <li>• Run the SQL schema from <code className="bg-gray-100 px-1 rounded">supabase-schema.sql</code></li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-2">2. Configure Environment Variables</h4>
                  <ul className="text-sm text-gray-600 space-y-1 ml-4">
                    <li>• Copy <code className="bg-gray-100 px-1 rounded">env.example</code> to <code className="bg-gray-100 px-1 rounded">.env.local</code></li>
                    <li>• Fill in your Supabase credentials</li>
                    <li>• Restart your development server</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-2">3. Test the Connection</h4>
                  <ul className="text-sm text-gray-600 space-y-1 ml-4">
                    <li>• Click the &quot;Refresh&quot; button above to test the connection</li>
                    <li>• If successful, you should see &quot;Connected&quot; status</li>
                    <li>• If failed, check your environment variables and Supabase setup</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
