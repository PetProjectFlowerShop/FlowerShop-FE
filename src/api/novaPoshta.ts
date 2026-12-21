import axios from 'axios';
import type { NovaPoshtaResponse, NovaPoshtaCity, NovaPoshtaStreet } from '@/types/novaPoshta';

const NOVA_POSHTA_API_URL = 'https://api.novaposhta.ua/v2.0/json/';

const apiKey = import.meta.env.VITE_NOVA_POSHTA_MY_API_KEY;

const novaPoshtaApi = axios.create({
  baseURL: NOVA_POSHTA_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

interface NovaPoshtaRequest {
  apiKey: string;
  modelName: string;
  calledMethod: string;
  methodProperties: Record<string, string | number>;
}

const sendRequest = async <T>(
  calledMethod: string,
  methodProperties: Record<string, string | number>
): Promise<T[]> => {
  if (!apiKey) {
    throw new Error('Nova Poshta API key is not configured');
  }

  const request: NovaPoshtaRequest = {
    apiKey,
    modelName: 'Address',
    calledMethod,
    methodProperties,
  };

  const { data } = await novaPoshtaApi.post<NovaPoshtaResponse<T>>('', request);

  if (!data.success) {
    throw new Error(data.errors.join(', ') || 'Nova Poshta API request failed');
  }

  return data.data;
};

export const getCities = (searchQuery: string) =>
  sendRequest<NovaPoshtaCity>('getCities', {
    FindByString: searchQuery,
    Limit: 20,
  });

export const getStreets = (cityRef: string, searchQuery: string) =>
  sendRequest<NovaPoshtaStreet>('getStreet', {
    CityRef: cityRef,
    FindByString: searchQuery,
    Limit: 20,
  });
