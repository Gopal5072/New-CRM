'use client';

import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { logout } from '@/store/slices/authSlice';
import { RootState, AppDispatch } from '@/store/store';
import { useEffect, useState } from 'react';

export default function Header() {
  const { user } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleLogout = () => {
    dispatch(logout());
    router.push('/');
  };

  // Don't render anything until client-side hydration is complete
  if (!mounted) {
    return <nav className="nav" style={{ visibility: 'hidden' }}><div className="nav-container"></div></nav>;
  }

  if (!user) {
    return null;
  }

  return (
    <nav className="nav">
      <div className="nav-container">
        <Link href="/dashboard" className="nav-brand">
          Sales CRM
        </Link>
        
        <ul className="nav-menu">
          <li className="nav-item">
            <Link href="/dashboard" className="nav-link">
              Dashboard
            </Link>
          </li>
          <li className="nav-item">
            <Link href="/deals" className="nav-link">
              Deals
            </Link>
          </li>
          {(user.role === 'admin' || user.role === 'founder') && (
            <li className="nav-item">
              <Link href="/users" className="nav-link">
                Users
              </Link>
            </li>
          )}
          <li className="nav-item">
            <Link href="/profile" className="nav-link">
              Profile
            </Link>
          </li>
          <li className="nav-item">
            <button onClick={handleLogout} className="nav-link" style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
              Logout
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
} 