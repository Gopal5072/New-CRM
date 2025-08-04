'use client';

import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { register, reset } from '@/store/slices/authSlice';
import { RootState, AppDispatch } from '@/store/store';

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    company: 'Techcurators',
    role: 'salesperson'
  });

  const { name, email, password, confirmPassword, company, role } = formData;

  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();

  const { user, isLoading, isError, isSuccess, message } = useSelector(
    (state: RootState) => state.auth
  );

  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (isError) {
      setErrorMessage(message);
      console.error(message);
    } else {
      setErrorMessage('');
    }

    if (isSuccess || user) {
      router.push('/dashboard');
    }

    dispatch(reset());
  }, [user, isError, isSuccess, message, router, dispatch]);

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      setErrorMessage('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      setErrorMessage('Password must be at least 6 characters');
      return;
    }

    const userData = {
      name,
      email,
      password,
      company,
      role
    };

    dispatch(register(userData));
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <section className="heading">
          <h1>Register for Sales CRM</h1>
          <p>Create your account to get started</p>
          {errorMessage && (
            <div className="alert alert-error">
              {errorMessage}
            </div>
          )}
        </section>

        <section className="form">
          <form onSubmit={onSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="name"
                  name="name"
                  value={name}
                  placeholder="Enter your full name"
                  onChange={onChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  className="form-control"
                  id="email"
                  name="email"
                  value={email}
                  placeholder="Enter your email"
                  onChange={onChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <input
                  type="password"
                  className="form-control"
                  id="password"
                  name="password"
                  value={password}
                  placeholder="Enter password (min 6 characters)"
                  onChange={onChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
                  Confirm Password
                </label>
                <input
                  type="password"
                  className="form-control"
                  id="confirmPassword"
                  name="confirmPassword"
                  value={confirmPassword}
                  placeholder="Confirm your password"
                  onChange={onChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
                  Company
                </label>
                <select
                  className="form-control"
                  id="company"
                  name="company"
                  value={company}
                  onChange={onChange}
                  required
                >
                  <option value="Techcurators">Techcurators</option>
                  <option value="Transcurators">Transcurators</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-2">
                  Role
                </label>
                <select
                  className="form-control"
                  id="role"
                  name="role"
                  value={role}
                  onChange={onChange}
                  required
                >
                  <option value="salesperson">Salesperson</option>
                  <option value="admin">Admin</option>
                  <option value="founder">Founder</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <button 
                type="submit" 
                className="btn btn-primary btn-block" 
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <div className="loading"></div>
                    Creating Account...
                  </>
                ) : (
                  'Register'
                )}
              </button>
            </div>
          </form>

          <div className="text-center mt-4">
            <p className="text-gray-600">
              Already have an account?{' '}
              <Link href="/" className="text-blue-600 hover:text-blue-800 font-medium">
                Login here
              </Link>
            </p>
          </div>
        </section>
      </div>
    </div>
  );
} 