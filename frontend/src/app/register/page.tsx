'use client';

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import api from '@/lib/api';

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    business_name: '',
    business_description: '',
    username: '',
    email: '',
    password: '',
    first_name: '',
    last_name: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await api.post('/accounts/register/', formData);
      await login(formData.username, formData.password);
      router.push('/dashboard');
    } catch (err: unknown) {
      const data = (err as { response?: { data?: Record<string, string[]> } })?.response?.data;
      if (data) {
        const messages = Object.values(data).flat().join(' ');
        setError(messages);
      } else {
        setError('Registration failed');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex">
      {/* Left Brand Panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-indigo-600 via-purple-600 to-violet-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 -left-10 w-72 h-72 bg-white rounded-full mix-blend-overlay filter blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl" />
        </div>
        <div className="relative flex flex-col justify-center px-12 xl:px-16">
          <h1 className="text-4xl xl:text-5xl font-bold text-white leading-tight">
            Start selling on
            <span className="block text-indigo-200 mt-2">Marketplace</span>
          </h1>
          <p className="mt-6 text-indigo-100 text-lg max-w-md">
            Create your business account and start listing products in minutes. Join hundreds of trusted sellers.
          </p>
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <h2 className="text-2xl font-bold text-slate-900">Register Your Business</h2>
          <p className="mt-2 text-sm text-slate-500">Set up your business and admin account</p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            {error && (
              <div className="bg-rose-50 border border-rose-200 text-rose-600 text-sm rounded-lg px-4 py-3">
                {error}
              </div>
            )}

            <div>
              <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider border-l-2 border-indigo-500 pl-3 mb-4">Business Details</h3>
              <div className="space-y-4">
                <div>
                  <label className="label">Business Name</label>
                  <input type="text" name="business_name" value={formData.business_name} onChange={handleChange} required className="input-field" placeholder="Acme Corp" />
                </div>
                <div>
                  <label className="label">Business Description</label>
                  <textarea name="business_description" value={formData.business_description} onChange={handleChange} rows={2} className="input-field" placeholder="What does your business do?" />
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider border-l-2 border-indigo-500 pl-3 mb-4">Admin Account</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="label">First Name</label>
                    <input type="text" name="first_name" value={formData.first_name} onChange={handleChange} className="input-field" />
                  </div>
                  <div>
                    <label className="label">Last Name</label>
                    <input type="text" name="last_name" value={formData.last_name} onChange={handleChange} className="input-field" />
                  </div>
                </div>
                <div>
                  <label className="label">Username</label>
                  <input type="text" name="username" value={formData.username} onChange={handleChange} required className="input-field" placeholder="johndoe" />
                </div>
                <div>
                  <label className="label">Email</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} required className="input-field" placeholder="john@example.com" />
                </div>
                <div>
                  <label className="label">Password</label>
                  <input type="password" name="password" value={formData.password} onChange={handleChange} required minLength={6} className="input-field" placeholder="At least 6 characters" />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-2.5 flex items-center justify-center gap-2"
            >
              {loading && (
                <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
              )}
              {loading ? 'Creating account...' : 'Register'}
            </button>
          </form>
          <p className="mt-6 text-center text-sm text-slate-500">
            Already have an account?{' '}
            <Link href="/login" className="text-indigo-600 font-medium hover:text-indigo-500">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
