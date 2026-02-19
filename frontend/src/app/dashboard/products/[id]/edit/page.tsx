'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import api from '@/lib/api';
import ProductForm from '@/components/ProductForm';

export default function EditProductPage() {
  const router = useRouter();
  const params = useParams();
  const [product, setProduct] = useState<{ name: string; description: string; price: string; image_url: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/products/manage/${params.id}/`)
      .then(({ data }) => setProduct({
        name: data.name,
        description: data.description,
        price: data.price,
        image_url: data.image_url || '',
      }))
      .catch(() => router.push('/dashboard/products'))
      .finally(() => setLoading(false));
  }, [params.id, router]);

  const handleSubmit = async (data: { name: string; description: string; price: string; image_url: string }) => {
    await api.patch(`/products/manage/${params.id}/`, data);
    router.push('/dashboard/products');
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-center py-12">
          <div className="w-8 h-8 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
        </div>
      </div>
    );
  }

  if (!product) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Edit Product</h1>
      <div className="card p-6">
        <ProductForm initialData={product} onSubmit={handleSubmit} submitLabel="Update Product" />
      </div>
    </div>
  );
}
