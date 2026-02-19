'use client';

import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import ProductForm from '@/components/ProductForm';

export default function NewProductPage() {
  const router = useRouter();

  const handleSubmit = async (data: { name: string; description: string; price: string; image_url: string }) => {
    await api.post('/products/manage/', data);
    router.push('/dashboard/products');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">New Product</h1>
      <div className="card p-6">
        <ProductForm onSubmit={handleSubmit} submitLabel="Create Product" />
      </div>
    </div>
  );
}
