'use client';

import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { RootState } from '@/store/store';
import Header from '@/components/Header';

export default function DashboardPage() {
  const { user } = useSelector((state: RootState) => state.auth);
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.push('/');
    }
  }, [user, router]);

  if (!user) {
    return null;
  }

  return (
    <div className="app-container">
      <Header />
      <main className="container">
        <div className="dashboard-stats">
          <div className="stat-card">
            <h3>Welcome, {user.name}!</h3>
            <p>Role: {user.role}</p>
            <p>Company: {user.company}</p>
          </div>
          
          <div className="stat-card">
            <h3>Quick Stats</h3>
            <p>Manage your deals and track your progress</p>
          </div>
          
          <div className="stat-card">
            <h3>Recent Activity</h3>
            <p>View your latest deals and updates</p>
          </div>
        </div>

        <div className="card">
          <h2>Dashboard Overview</h2>
          <p>Welcome to your Sales CRM dashboard. Here you can:</p>
          <ul>
            <li>View and manage your deals</li>
            <li>Track deal progress and stages</li>
            <li>Add notes and updates to deals</li>
            <li>View company statistics (if admin/founder)</li>
            <li>Manage user accounts (if admin/founder)</li>
          </ul>
        </div>
      </main>
    </div>
  );
} 