'use client';

import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { getUsers, reset } from '@/store/slices/userSlice';
import { RootState, AppDispatch } from '@/store/store';
import Header from '@/components/Header';

export default function UsersPage() {
  const { user } = useSelector((state: RootState) => state.auth);
  const { users, isLoading, isError, message } = useSelector((state: RootState) => state.users);
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.push('/');
      return;
    }

    // Check if user has admin/founder role
    if (user.role !== 'admin' && user.role !== 'founder') {
      router.push('/dashboard');
      return;
    }

    dispatch(getUsers());
    return () => {
      dispatch(reset());
    };
  }, [user, router, dispatch]);

  if (!user || (user.role !== 'admin' && user.role !== 'founder')) {
    return null;
  }

  const getRoleColor = (role: string) => {
    const colors: { [key: string]: string } = {
      'salesperson': 'bg-blue-100 text-blue-800',
      'admin': 'bg-yellow-100 text-yellow-800',
      'founder': 'bg-purple-100 text-purple-800',
    };
    return colors[role] || 'bg-gray-100 text-gray-800';
  };

  const getCompanyColor = (company: string) => {
    const colors: { [key: string]: string } = {
      'Techcurators': 'bg-green-100 text-green-800',
      'Transcurators': 'bg-orange-100 text-orange-800',
    };
    return colors[company] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="app-container">
      <Header />
      <main className="container">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Users</h1>
          <Link 
            href="/users/new" 
            className="btn btn-primary"
          >
            Create New User
          </Link>
        </div>

        {isError && (
          <div className="alert alert-error">
            {message}
          </div>
        )}

        {isLoading ? (
          <div className="text-center py-8">
            <p>Loading users...</p>
          </div>
        ) : (
          <div className="card">
            {users.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-500">No users found.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Role</th>
                      <th>Company</th>
                      <th>Created</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((userItem) => (
                      <tr key={userItem._id}>
                        <td className="font-medium">{userItem.name}</td>
                        <td>{userItem.email}</td>
                        <td>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRoleColor(userItem.role)}`}>
                            {userItem.role}
                          </span>
                        </td>
                        <td>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCompanyColor(userItem.company)}`}>
                            {userItem.company}
                          </span>
                        </td>
                        <td>
                          {new Date(userItem.createdAt).toLocaleDateString()}
                        </td>
                        <td>
                          <div className="flex gap-2">
                            <Link 
                              href={`/users/${userItem._id}`}
                              className="text-blue-600 hover:text-blue-800 text-sm"
                            >
                              View
                            </Link>
                            <Link 
                              href={`/users/${userItem._id}/edit`}
                              className="text-green-600 hover:text-green-800 text-sm"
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