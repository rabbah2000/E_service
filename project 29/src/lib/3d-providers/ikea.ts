import { Provider, ProviderConfig, Model3D, SearchParams } from './types';

export class IkeaProvider implements Provider {
  private config: ProviderConfig;

  constructor(config: ProviderConfig) {
    this.config = {
      baseUrl: 'https://api.ikea.com/3d',
      timeout: 5000,
      ...config
    };
  }

  async search(params: SearchParams): Promise<Model3D[]> {
    try {
      const response = await fetch(`${this.config.baseUrl}/search`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.config.apiKey}`
        },
        body: JSON.stringify(params)
      });

      if (!response.ok) {
        throw new Error(`IKEA API error: ${response.statusText}`);
      }

      const data = await response.json();
      return this.transformModels(data.items);
    } catch (error) {
      console.error('Error searching IKEA models:', error);
      throw error;
    }
  }

  async getModel(id: string): Promise<Model3D> {
    try {
      const response = await fetch(`${this.config.baseUrl}/models/${id}`, {
        headers: {
          'Authorization': `Bearer ${this.config.apiKey}`
        }
      });

      if (!response.ok) {
        throw new Error(`IKEA API error: ${response.statusText}`);
      }

      const data = await response.json();
      return this.transformModel(data);
    } catch (error) {
      console.error('Error fetching IKEA model:', error);
      throw error;
    }
  }

  async getCategories(): Promise<string[]> {
    try {
      const response = await fetch(`${this.config.baseUrl}/categories`, {
        headers: {
          'Authorization': `Bearer ${this.config.apiKey}`
        }
      });

      if (!response.ok) {
        throw new Error(`IKEA API error: ${response.statusText}`);
      }

      const data = await response.json();
      return data.categories;
    } catch (error) {
      console.error('Error fetching IKEA categories:', error);
      throw error;
    }
  }

  async getMaterials(): Promise<string[]> {
    try {
      const response = await fetch(`${this.config.baseUrl}/materials`, {
        headers: {
          'Authorization': `Bearer ${this.config.apiKey}`
        }
      });

      if (!response.ok) {
        throw new Error(`IKEA API error: ${response.statusText}`);
      }

      const data = await response.json();
      return data.materials;
    } catch (error) {
      console.error('Error fetching IKEA materials:', error);
      throw error;
    }
  }

  private transformModel(data: any): Model3D {
    return {
      id: data.id,
      name: data.name,
      provider: 'ikea',
      url: data.modelUrl,
      thumbnail: data.thumbnailUrl,
      category: data.category,
      dimensions: {
        width: data.dimensions.width,
        height: data.dimensions.height,
        depth: data.dimensions.depth
      },
      materials: data.materials,
      price: data.price,
      metadata: {
        articleNumber: data.articleNumber,
        collection: data.collection,
        designer: data.designer,
        year: data.year
      }
    };
  }

  private transformModels(items: any[]): Model3D[] {
    return items.map(item => this.transformModel(item));
  }
} 