
export interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  yield: string;
  imageUrl: string;
  brand: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  imageUrl: string;
  link: string;
}
