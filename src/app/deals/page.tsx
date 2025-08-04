'use client';

import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { getDeals, reset } from '@/store/slices/dealSlice';
import { RootState, AppDispatch } from '@/store/store';
import Header from '@/components/Header';

export default function DealsPage() {
  const { user } = useSelector((state: RootState) => state.auth);
  const { deals, isLoading, isError, message } = useSelector((state: RootState) => state.deals as any);
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!user) {
      router.push('/');
      return;
    }

    dispatch(getDeals());
    return () => {
      dispatch(reset());
    };
  }, [user, router, dispatch]);

  if (!mounted) {
    return <div className="app-container"><Header /><main className="container"><div className="loading mx-auto"></div></main></div>;
  }

  if (!user) {
    return null;
  }

  const formatCurrency = (value: number, currency: string) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
    }).format(value);
  };

  const getStageColor = (stage: string) => {
    const colors: { [key: string]: string } = {
      'Lead': 'badge-primary',
      'Qualified': 'badge-info',
      'Proposal': 'badge-warning',
      'Negotiation': 'badge-warning',
      'Closed Won': 'badge-success',
      'Closed Lost': 'badge-danger',
    };
    return colors[stage] || 'badge-primary';
  };

  return (
    <div className="app-container">
      <Header />
      <main className="container">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Deals</h1>
          <button 
            onClick={() => router.push('/deals/new')}
            className="btn btn-primary"
          >
            Create New Deal
          </button>
        </div>

        {isError && (
          <div className="alert alert-error">
            {message}
          </div>
        )}

        {isLoading ? (
          <div className="text-center py-8">
            <div className="loading mx-auto mb-4"></div>
            <p className="text-gray-600">Loading deals...</p>
          </div>
        ) : (
          <div className="card">
            {deals.length === 0 ? (
              <div className="empty-state">
                <h3>No deals found</h3>
                <p>Get started by creating your first deal</p>
                <Link href="/deals/new" className="btn btn-primary">
                  Create Your First Deal
                </Link>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Client</th>
                      <th>Value</th>
                      <th>Stage</th>
                      <th>Company</th>
                      <th>Created By</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {deals.map((deal: any) => (
                      <tr key={deal._id}>
                        <td>
                          <Link 
                            href={`/deals/${deal._id}`}
                            className="font-medium text-blue-600 hover:text-blue-800"
                          >
                            {deal.title}
                          </Link>
                        </td>
                        <td>{deal.clientName}</td>
                        <td className="font-medium">{formatCurrency(deal.value, deal.currency)}</td>
                        <td>
                          <span className={`badge ${getStageColor(deal.stage)}`}>
                            {deal.stage}
                          </span>
                        </td>
                        <td>
                          <span className={`badge ${deal.company === 'Techcurators' ? 'badge-success' : 'badge-warning'}`}>
                            {deal.company}
                          </span>
                        </td>
                        <td>{deal.user.name}</td>
                        <td>
                          <div className="action-buttons">
                            <Link 
                              href={`/deals/${deal._id}`}
                              className="action-btn text-blue-600 hover:text-blue-800"
                            >
                              View
                            </Link>
                            <Link 
                              href={`/deals/${deal._id}/edit`}
                              className="action-btn text-green-600 hover:text-green-800"
                            >
                              Edit
                            </Link>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
} 