import type { AccessoryType } from '@/types/accessory';
import { apiClient } from './axios';

export async function getAccessories() {
  const { data } = await apiClient.get<AccessoryType[]>('/flowers/accessories');

  return data;
}
