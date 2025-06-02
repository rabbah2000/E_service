import { useState, useCallback } from 'react';
import { Model3D, SearchParams } from '../lib/3d-providers/types';
import { createModel3DProxy } from '../lib/3d-providers/proxy';

const proxy = createModel3DProxy({
  ikea: {
    apiKey: process.env.NEXT_PUBLIC_IKEA_API_KEY,
    baseUrl: process.env.NEXT_PUBLIC_IKEA_API_URL || 'https://api.ikea.com/3d'
  }
  // Ajouter d'autres configurations de fournisseurs ici
});

export const useModel3D = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [models, setModels] = useState<Model3D[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [materials, setMaterials] = useState<string[]>([]);

  const search = useCallback(async (params: SearchParams) => {
    setLoading(true);
    setError(null);
    try {
      const results = await proxy.search(params);
      setModels(results);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Une erreur est survenue');
    } finally {
      setLoading(false);
    }
  }, []);

  const getModel = useCallback(async (provider: string, id: string) => {
    setLoading(true);
    setError(null);
    try {
      const model = await proxy.getModel(provider, id);
      return model;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Une erreur est survenue');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const loadCategories = useCallback(async (provider?: string) => {
    setLoading(true);
    setError(null);
    try {
      const results = await proxy.getCategories(provider);
      setCategories(results);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Une erreur est survenue');
    } finally {
      setLoading(false);
    }
  }, []);

  const loadMaterials = useCallback(async (provider?: string) => {
    setLoading(true);
    setError(null);
    try {
      const results = await proxy.getMaterials(provider);
      setMaterials(results);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Une erreur est survenue');
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    loading,
    error,
    models,
    categories,
    materials,
    search,
    getModel,
    loadCategories,
    loadMaterials
  };
}; 