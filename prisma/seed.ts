import { PrismaClient } from '../src/generated/client';

const prisma = new PrismaClient({});

async function main() {
  // Clear existing products
  await prisma.product.deleteMany();

  // Sample fitness products with images from Unsplash
  const products = [
    {
      name: "Adjustable Dumbbells Set",
      description: "Professional grade adjustable dumbbells from 5-50 lbs. Perfect for home workouts and strength training.",
      price: 299.99,
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop",
      category: "weights",
    },
    {
      name: "Yoga Mat Premium",
      description: "Non-slip yoga mat with excellent cushioning. Ideal for yoga, pilates, and floor exercises.",
      price: 49.99,
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=400&fit=crop",
      category: "accessories",
    },
    {
      name: "Protein Powder - Whey Isolate",
      description: "High-quality whey protein isolate, 25g protein per serving. Supports muscle recovery and growth.",
      price: 39.99,
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop",
      category: "supplements",
    },
    {
      name: "Treadmill Electric",
      description: "Foldable electric treadmill with incline adjustment. Perfect for cardio workouts at home.",
      price: 899.99,
      image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=400&fit=crop",
      category: "cardio",
    },
    {
      name: "Resistance Bands Set",
      description: "Complete set of resistance bands with varying resistance levels. Great for strength training and rehabilitation.",
      price: 29.99,
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop",
      category: "accessories",
    },
    {
      name: "Kettlebell 20kg",
      description: "Professional cast iron kettlebell. Excellent for functional training and strength exercises.",
      price: 79.99,
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop",
      category: "weights",
    },
    {
      name: "Foam Roller",
      description: "High-density foam roller for muscle recovery and myofascial release. Helps reduce muscle soreness.",
      price: 24.99,
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop",
      category: "accessories",
    },
    {
      name: "Elliptical Machine",
      description: "Low-impact elliptical trainer with adjustable resistance. Great for cardio and joint-friendly workouts.",
      price: 699.99,
      image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=400&fit=crop",
      category: "cardio",
    },
  ];

  for (const product of products) {
    await prisma.product.create({
      data: product,
    });
  }

  console.log('Seeded', products.length, 'products');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });