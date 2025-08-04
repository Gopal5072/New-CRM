'use client';

import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { createDeal, reset } from '@/store/slices/dealSlice';
import { RootState, AppDispatch } from '@/store/store';
import Header from '@/components/Header';

export default function CreateDealPage() {
  const { user } = useSelector((state: RootState) => state.auth);
  const { isLoading, isError, isSuccess, message } = useSelector((state: RootState) => state.deals as any);
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    value: '',
    currency: 'USD',
    stage: 'Lead',
    clientName: '',
    clientEmail: '',
    clientPhone: '',
    expectedCloseDate: '',
    company: 'Techcurators'
  });

  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!user) {
      router.push('/');
      return;
    }

    // Set company based on user's company
    setFormData(prev => ({
      ...prev,
      company: user.company
    }));
  }, [user, router]);

  useEffect(() => {
    if (isError) {
      setErrorMessage(message);
    } else {
      setErrorMessage('');
    }

    if (isSuccess) {
      router.push('/deals');
      dispatch(reset());
    }
  }, [isError, isSuccess, message, router, dispatch]);

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title || !formData.description || !formData.value || !formData.clientName) {
      setErrorMessage('Please fill in all required fields');
      return;
    }

    const dealData = {
      ...formData,
      value: parseFloat(formData.value),
      expectedCloseDate: formData.expectedCloseDate || undefined
    };

    dispatch(createDeal(dealData));
  };

  if (!mounted) {
    return <div className="app-container"><Header /><main className="container"><div className="loading mx-auto"></div></main></div>;
  }

  if (!user) {
    return null;
  }

  return (
    <div className="app-container">
      <Header />
      <main className="container">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Create New Deal</h1>
          <Link href="/deals" className="btn btn-secondary">
            ← Back to Deals
          </Link>
        </div>

        {errorMessage && (
          <div className="alert alert-error">
            {errorMessage}
          </div>
        )}

        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Deal Information</h2>
          </div>

          <form onSubmit={onSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                  Deal Title *
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="title"
                  name="title"
                  value={formData.title}
                  placeholder="Enter deal title"
                  onChange={onChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="clientName" className="block text-sm font-medium text-gray-700 mb-2">
                  Client Name *
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="clientName"
                  name="clientName"
                  value={formData.clientName}
                  placeholder="Enter client name"
                  onChange={onChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                Description *
              </label>
              <textarea
                className="form-control"
                id="description"
                name="description"
                value={formData.description}
                placeholder="Enter deal description"
                onChange={onChange}
                rows={4}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="value" className="block text-sm font-medium text-gray-700 mb-2">
                  Deal Value *
                </label>
                <input
                  type="number"
                  className="form-control"
                  id="value"
                  name="value"
                  value={formData.value}
                  placeholder="Enter deal value"
                  onChange={onChange}
                  min="0"
                  step="0.01"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="currency" className="block text-sm font-medium text-gray-700 mb-2">
                  Currency
                </label>
                <select
                  className="form-control"
                  id="currency"
                  name="currency"
                  value={formData.currency}
                  onChange={onChange}
                >
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                  <option value="GBP">GBP</option>
                  <option value="INR">INR</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="stage" className="block text-sm font-medium text-gray-700 mb-2">
                  Stage
                </label>
                <select
                  className="form-control"
                  id="stage"
                  name="stage"
                  value={formData.stage}
                  onChange={onChange}
                >
                  <option value="Lead">Lead</option>
                  <option value="Qualified">Qualified</option>
                  <option value="Proposal">Proposal</option>
                  <option value="Negotiation">Negotiation</option>
                  <option value="Closed Won">Closed Won</option>
                  <option value="Closed Lost">Closed Lost</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="expectedCloseDate" className="block text-sm font-medium text-gray-700 mb-2">
                  Expected Close Date
                </label>
                <input
                  type="date"
                  className="form-control"
                  id="expectedCloseDate"
                  name="expectedCloseDate"
                  value={formData.expectedCloseDate}
                  onChange={onChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="clientEmail" className="block text-sm font-medium text-gray-700 mb-2">
                  Client Email
                </label>
                <input
                  type="email"
                  className="form-control"
                  id="clientEmail"
                  name="clientEmail"
                  value={formData.clientEmail}
                  placeholder="Enter client email"
                  onChange={onChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="clientPhone" className="block text-sm font-medium text-gray-700 mb-2">
                  Client Phone
                </label>
                <input
                  type="tel"
                  className="form-control"
                  id="clientPhone"
                  name="clientPhone"
                  value={formData.clientPhone}
                  placeholder="Enter client phone"
                  onChange={onChange}
                />
              </div>
            </div>

            {user.role === 'admin' || user.role === 'founder' ? (
              <div className="form-group">
                <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
                  Company
                </label>
                <select
                  className="form-control"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={onChange}
                >
                  <option value="Techcurators">Techcurators</option>
                  <option value="Transcurators">Transcurators</option>
                </select>
              </div>
            ) : (
              <input type="hidden" name="company" value={formData.company} />
            )}

            <div className="flex gap-4 mt-6">
              <button 
                type="submit" 
                className="btn btn-primary" 
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <div className="loading"></div>
                    Creating Deal...
                  </>
                ) : (
                  'Create Deal'
                )}
              </button>
              
              <Link href="/deals" className="btn btn-secondary">
                Cancel
              </Link>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
} 