export interface Model3D {
  id: string;
  name: string;
  provider: string;
  url: string;
  thumbnail: string;
  category: string;
  dimensions: {
    width: number;
    height: number;
    depth: number;
  };
  materials: string[];
  price?: number;
  metadata: Record<string, any>;
}

export interface ProviderConfig {
  apiKey?: string;
  baseUrl: string;
  timeout?: number;
}

export interface SearchParams {
  query?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  materials?: string[];
  limit?: number;
  offset?: number;
}

export interface Provider {
  search(params: SearchParams): Promise<Model3D[]>;
  getModel(id: string): Promise<Model3D>;
  getCategories(): Promise<string[]>;
  getMaterials(): Promise<string[]>;
} 