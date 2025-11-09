import { NextResponse } from 'next/server';

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
  stock: number;
}

// This is where you can easily manage products
// You can later connect this to a database (MongoDB, PostgreSQL, etc.)
const products: Product[] = [
  {
    id: "1",
    name: "IP Security Camera 4K",
    price: 299.99,
    image: "https://images.unsplash.com/photo-1643123182527-3bd30840e7ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWN1cml0eSUyMGNhbWVyYSUyMENDVFZ8ZW58MXx8fHwxNzYxMjMxNTUwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "CCTV",
    description: "4K Ultra HD IP camera with night vision, motion detection, and remote viewing capabilities.",
    stock: 15
  },
  {
    id: "2",
    name: "Enterprise Network Router",
    price: 449.99,
    image: "https://images.unsplash.com/photo-1745847768408-b7b83796cae6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXR3b3JrJTIwcm91dGVyJTIwZXF1aXBtZW50fGVufDF8fHx8MTc2MTMyMzY1Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Networking",
    description: "High-performance dual-band router with advanced security features and Gigabit ethernet ports.",
    stock: 12
  },
  {
    id: "3",
    name: "24-Port Gigabit Switch",
    price: 329.99,
    image: "https://images.unsplash.com/photo-1750711731797-25c3f2551ff8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXR3b3JrJTIwc3dpdGNoJTIwaGFyZHdhcmV8ZW58MXx8fHwxNzYxMzIzNjUzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Networking",
    description: "Managed 24-port Gigabit Ethernet switch with VLAN support and PoE+ capabilities.",
    stock: 8
  },
  {
    id: "4",
    name: "CAT6 Ethernet Cable 100ft",
    price: 34.99,
    image: "https://images.unsplash.com/photo-1681770678332-3a190df72091?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxldGhlcm5ldCUyMGNhYmxlcyUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzYxMzIzNjUzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Cables",
    description: "High-speed CAT6 Ethernet cable, 100ft length, supports up to 10 Gigabit speeds.",
    stock: 50
  },
  {
    id: "5",
    name: "PTZ Dome Camera",
    price: 599.99,
    image: "https://images.unsplash.com/photo-1643123182527-3bd30840e7ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWN1cml0eSUyMGNhbWVyYSUyMENDVFZ8ZW58MXx8fHwxNzYxMjMxNTUwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "CCTV",
    description: "Pan-Tilt-Zoom dome camera with 360° coverage, optical zoom, and auto-tracking features.",
    stock: 6
  },
  {
    id: "6",
    name: "Network Video Recorder 16CH",
    price: 799.99,
    image: "https://images.unsplash.com/photo-1758525589763-b9ad2a75bfe8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG5ldHdvcmtpbmclMjBlcXVpcG1lbnR8ZW58MXx8fHwxNzYxMzIzMTc1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "CCTV",
    description: "16-channel NVR with 4TB storage, H.265+ compression, and mobile app support.",
    stock: 10
  },
  {
    id: "7",
    name: "Wireless Access Point",
    price: 179.99,
    image: "https://images.unsplash.com/photo-1745847768408-b7b83796cae6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXR3b3JrJTIwcm91dGVyJTIwZXF1aXBtZW50fGVufDF8fHx8MTc2MTMyMzY1Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Networking",
    description: "Dual-band wireless access point supporting 802.11ac, ideal for office deployments.",
    stock: 20
  },
  {
    id: "8",
    name: "Fiber Optic Cable Kit",
    price: 149.99,
    image: "https://images.unsplash.com/photo-1681770678332-3a190df72091?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxldGhlcm5ldCUyMGNhYmxlcyUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzYxMzIzNjUzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Cables",
    description: "Complete fiber optic cable kit with connectors and installation tools.",
    stock: 25
  }
];

export async function GET() {
  return NextResponse.json(products);
}

// You can add POST, PUT, DELETE methods here for product management
// Example:
// export async function POST(request: Request) {
//   const product = await request.json();
//   products.push(product);
//   return NextResponse.json(product, { status: 201 });
// }

