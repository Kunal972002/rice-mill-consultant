import type { Metadata } from 'next'
import ProductsClient from '@/components/products/ProductsClient'

export const metadata: Metadata = {
  title: 'Rice Mill Machines & Spare Parts in Vidarbha (Gondia, Bhandara, Nagpur)',
  description:
    'Buy genuine rice mill machines and spare parts in Vidarbha from Shri Saibaba Trading Company (Mr. Rohit Bhalotia, Gondia) — rubber rolls, emery stones, sieves, V-belts, bearings, elevator buckets, motors & blowers.',
  alternates: { canonical: '/products/' },
}

export default function ProductsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10 md:py-16">
      <div className="mb-8">
        <h1 className="text-3xl md:text-5xl font-bold text-paddy-green mb-3">
          Machines and Spare Parts
        </h1>
        <p className="text-lg text-machine-steel">
          Find the machine or part you need. Tap any product to see details and send an inquiry.
        </p>
      </div>
      <ProductsClient />
    </div>
  )
}

