export interface Product {
  id: string;
  slug: string;
  name: string;
  name_en?: string;
  name_fr?: string;
  name_ar?: string;
  price: number;
  originalPrice?: number;
  category: string;
  images: string[];
  description: string;
  description_en?: string;
  description_fr?: string;
  description_ar?: string;
  details?: string[];
  details_en?: string[];
  details_fr?: string[];
  details_ar?: string[];
  rating?: number;
}

export interface Category {
  id: string;
  name: string;
  name_en?: string;
  name_fr?: string;
  name_ar?: string;
  slug: string;
  image: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  comment_en?: string;
  comment_fr?: string;
  comment_ar?: string;
  tag: string;
  tag_en?: string;
  tag_fr?: string;
  tag_ar?: string;
}

export interface FAQItem {
  question: string;
  question_en?: string;
  question_fr?: string;
  question_ar?: string;
  answer: string;
  answer_en?: string;
  answer_fr?: string;
  answer_ar?: string;
}

