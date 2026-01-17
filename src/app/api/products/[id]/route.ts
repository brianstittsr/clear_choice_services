import { NextRequest, NextResponse } from 'next/server';

const mockProducts = [
  {
    id: "1",
    name: "Adjustable Dumbbells Set",
    description: "Professional grade adjustable dumbbells from 5-50 lbs. Perfect for home workouts and strength training.",
    price: 299.99,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop",
    category: "weights",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "2",
    name: "Yoga Mat Premium",
    description: "Non-slip yoga mat with excellent cushioning. Ideal for yoga, pilates, and floor exercises.",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=400&fit=crop",
    category: "accessories",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "3",
    name: "Protein Powder - Whey Isolate",
    description: "High-quality whey protein isolate, 25g protein per serving. Supports muscle recovery and growth.",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop",
    category: "supplements",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "4",
    name: "Treadmill Electric",
    description: "Foldable electric treadmill with incline adjustment. Perfect for cardio workouts at home.",
    price: 899.99,
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=400&fit=crop",
    category: "cardio",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const mockProduct = mockProducts.find(p => p.id === params.id);
  if (mockProduct) {
    return NextResponse.json(mockProduct);
  }
  return NextResponse.json({ error: 'Product not found' }, { status: 404 });
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  return NextResponse.json({ error: 'Update not implemented' }, { status: 501 });
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  return NextResponse.json({ error: 'Delete not implemented' }, { status: 501 });
}