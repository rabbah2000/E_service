import { Provider, ProviderConfig, Model3D, SearchParams } from './types';
import { IkeaProvider } from './ikea';

export class Model3DProxy {
  private providers: Map<string, Provider>;

  constructor() {
    this.providers = new Map();
  }

  registerProvider(name: string, provider: Provider) {
    this.providers.set(name, provider);
  }

  async search(params: SearchParams & { providers?: string[] }): Promise<Model3D[]> {
    const providers = params.providers || Array.from(this.providers.keys());
    const searchPromises = providers.map(providerName => {
      const provider = this.providers.get(providerName);
      if (!provider) {
        throw new Error(`Provider ${providerName} not found`);
      }
      return provider.search(params);
    });

    try {
      const results = await Promise.all(searchPromises);
      return results.flat();
    } catch (error) {
      console.error('Error searching models:', error);
      throw error;
    }
  }

  async getModel(provider: string, id: string): Promise<Model3D> {
    const providerInstance = this.providers.get(provider);
    if (!providerInstance) {
      throw new Error(`Provider ${provider} not found`);
    }
    return providerInstance.getModel(id);
  }

  async getCategories(provider?: string): Promise<string[]> {
    if (provider) {
      const providerInstance = this.providers.get(provider);
      if (!providerInstance) {
        throw new Error(`Provider ${provider} not found`);
      }
      return providerInstance.getCategories();
    }

    const categoriesPromises = Array.from(this.providers.values())
      .map(p => p.getCategories());
    
    try {
      const results = await Promise.all(categoriesPromises);
      return [...new Set(results.flat())];
    } catch (error) {
      console.error('Error getting categories:', error);
      throw error;
    }
  }

  async getMaterials(provider?: string): Promise<string[]> {
    if (provider) {
      const providerInstance = this.providers.get(provider);
      if (!providerInstance) {
        throw new Error(`Provider ${provider} not found`);
      }
      return providerInstance.getMaterials();
    }

    const materialsPromises = Array.from(this.providers.values())
      .map(p => p.getMaterials());
    
    try {
      const results = await Promise.all(materialsPromises);
      return [...new Set(results.flat())];
    } catch (error) {
      console.error('Error getting materials:', error);
      throw error;
    }
  }
}

// Exemple d'utilisation
export const createModel3DProxy = (configs: Record<string, ProviderConfig>) => {
  const proxy = new Model3DProxy();
  
  // Enregistrer les fournisseurs avec leurs configurations
  if (configs.ikea) {
    proxy.registerProvider('ikea', new IkeaProvider(configs.ikea));
  }
  
  // Ajouter d'autres fournisseurs ici
  
  return proxy;
}; 