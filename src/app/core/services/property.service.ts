import { Injectable, inject, signal } from '@angular/core';
import { ApiService } from './api.service';
import { Property } from '../models/property.model';
import { MOCK_PROPERTIES } from '../mock/mock-properties';
import { firstValueFrom } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class PropertyService {
  private api = inject(ApiService);

  readonly properties = signal<Property[]>([]);
  readonly selectedProperty = signal<Property | null>(null);
  readonly loading = signal(false);

  async getAll(): Promise<Property[]> {
    this.loading.set(true);
    try {
      if (this.api.useMock) {
        const data = MOCK_PROPERTIES;
        this.properties.set(data);
        return data;
      }
      const data = await firstValueFrom(this.api.get<Property[]>('/api/properties'));
      this.properties.set(data);
      return data;
    } finally {
      this.loading.set(false);
    }
  }

  async getBySlug(slug: string): Promise<Property | null> {
    this.loading.set(true);
    try {
      if (this.api.useMock) {
        const prop = MOCK_PROPERTIES.find(p => p.slug === slug) || null;
        this.selectedProperty.set(prop);
        return prop;
      }
      const data = await firstValueFrom(this.api.get<Property>(`/api/properties/${slug}`));
      this.selectedProperty.set(data);
      return data;
    } finally {
      this.loading.set(false);
    }
  }

  async filter(params: { location?: string; guests?: number; minPrice?: number; maxPrice?: number }): Promise<Property[]> {
    if (this.api.useMock) {
      let filtered = MOCK_PROPERTIES;
      if (params.location) {
        filtered = filtered.filter(p =>
          p.location.toLowerCase().includes(params.location!.toLowerCase())
        );
      }
      if (params.guests) {
        filtered = filtered.filter(p => (p.guests || 0) >= params.guests!);
      }
      if (params.minPrice !== undefined) {
        filtered = filtered.filter(p => p.price >= params.minPrice!);
      }
      if (params.maxPrice !== undefined) {
        filtered = filtered.filter(p => p.price <= params.maxPrice!);
      }
      this.properties.set(filtered);
      return filtered;
    }
    const queryParams = new URLSearchParams();
    if (params.location) queryParams.set('location', params.location);
    if (params.guests) queryParams.set('guests', params.guests.toString());
    if (params.minPrice !== undefined) queryParams.set('minPrice', params.minPrice.toString());
    if (params.maxPrice !== undefined) queryParams.set('maxPrice', params.maxPrice.toString());
    const data = await firstValueFrom(this.api.get<Property[]>(`/api/properties/filter?${queryParams}`));
    this.properties.set(data);
    return data;
  }

  async search(query: string): Promise<Property[]> {
    if (this.api.useMock) {
      const filtered = MOCK_PROPERTIES.filter(
        p =>
          p.title.toLowerCase().includes(query.toLowerCase()) ||
          p.location.toLowerCase().includes(query.toLowerCase()),
      );
      this.properties.set(filtered);
      return filtered;
    }
    const data = await firstValueFrom(this.api.get<Property[]>(`/api/properties/search?q=${query}`));
    this.properties.set(data);
    return data;
  }
}
