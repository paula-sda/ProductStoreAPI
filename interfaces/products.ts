export interface Product {
    id: number;
    created_at: Date;
    title: string;
    price: number;
    description: string;
    category: number;
    image: string;
    rating: {
      rate: number;
      count: number;
    };
  }
  
  export type CreateProduct = Omit<Product, 'id' | 'created_at'>;
  export type UpdateProduct = Partial<CreateProduct>;
  
