'use client';

import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useRouter } from 'next/navigation';
import { updateUserProfile, reset } from '@/store/slices/userSlice';
import { RootState, AppDispatch } from '@/store/store';
import Header from '@/components/Header';

export default function ProfilePage() {
  const { user } = useSelector((state: RootState) => state.auth);
  const { isLoading, isError, isSuccess, message } = useSelector((state: RootState) => state.users);
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    password: '',
    confirmPassword: '',
  });

  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (!user) {
      router.push('/');
      return;
    }

    setFormData(prev => ({
      ...prev,
      name: user.name,
      email: user.email,
    }));
  }, [user, router]);

  useEffect(() => {
    if (isError) {
      setErrorMessage(message);
    } else {
      setErrorMessage('');
    }

    if (isSuccess) {
      setErrorMessage('');
      dispatch(reset());
    }
  }, [isError, isSuccess, message, dispatch]);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setErrorMessage('Passwords do not match');
      return;
    }

    const userData: any = {
      name: formData.name,
      email: formData.email,
    };

    if (formData.password) {
      userData.password = formData.password;
    }

    dispatch(updateUserProfile(userData));
  };

  if (!user) {
    return null;
  }

  return (
    <div className="app-container">
      <Header />
      <main className="container">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-3xl font-bold mb-6">Profile</h1>

          {errorMessage && (
            <div className="alert alert-error mb-4">
              {errorMessage}
            </div>
          )}

          <div className="card">
            <form onSubmit={onSubmit}>
              <div className="form-group">
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={onChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  className="form-control"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={onChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                  New Password (leave blank to keep current)
                </label>
                <input
                  type="password"
                  className="form-control"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={onChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
                  Confirm New Password
                </label>
                <input
                  type="password"
                  className="form-control"
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={onChange}
                />
              </div>

              <div className="form-group">
                <button 
                  type="submit" 
                  className="btn btn-primary btn-block" 
                  disabled={isLoading}
                >
                  {isLoading ? 'Updating...' : 'Update Profile'}
                </button>
              </div>
            </form>
          </div>

          <div className="card mt-6">
            <h2 className="text-xl font-semibold mb-4">Account Information</h2>
            <div className="space-y-2">
              <p><strong>Role:</strong> {user.role}</p>
              <p><strong>Company:</strong> {user.company}</p>
              <p><strong>Member since:</strong> {new Date(user.createdAt || Date.now()).toLocaleDateString()}</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
} 