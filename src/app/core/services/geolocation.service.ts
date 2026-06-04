import { Injectable } from '@angular/core';

export interface LocationData {
  country: string;
  countryCode: string;
  region?: string;
  city?: string;
  latitude?: number;
  longitude?: number;
}

const REGIONS_BY_COUNTRY: Record<string, string[]> = {
  US: ['California', 'Florida', 'New York', 'Texas', 'Colorado', 'North Carolina', 'Georgia', 'Tennessee', 'Arizona', 'Nevada', 'Hawaii', 'Oregon', 'Washington', 'Utah', 'Montana'],
  CA: ['Ontario', 'British Columbia', 'Quebec', 'Alberta', 'Nova Scotia'],
  FR: ['Ile-de-France', 'Provence-Alpes-Cote d\'Azur', 'Auvergne-Rhone-Alpes', 'Nouvelle-Aquitaine', 'Occitanie', 'Bretagne', 'Normandie'],
  UK: ['England', 'Scotland', 'Wales', 'Northern Ireland'],
  ES: ['Andalusia', 'Catalonia', 'Madrid', 'Valencia', 'Balearic Islands'],
  IT: ['Tuscany', 'Lombardy', 'Veneto', 'Lazio', 'Sicily'],
  DE: ['Bavaria', 'Baden-Wurttemberg', 'Berlin', 'North Rhine-Westphalia'],
  AU: ['New South Wales', 'Victoria', 'Queensland', 'Western Australia'],
};

@Injectable({ providedIn: 'root' })
export class GeolocationService {
  async getUserLocation(): Promise<LocationData | null> {
    if (typeof window === 'undefined' || !('geolocation' in navigator)) {
      return { country: 'United States', countryCode: 'US' };
    }

    try {
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: false,
          timeout: 5000,
          maximumAge: 300000,
        });
      });
      const location = await this.reverseGeocode(position.coords.latitude, position.coords.longitude);
      return { ...location, latitude: position.coords.latitude, longitude: position.coords.longitude };
    } catch {
      return { country: 'United States', countryCode: 'US' };
    }
  }

  getRegionsByCountry(countryCode: string): string[] {
    return REGIONS_BY_COUNTRY[countryCode.toUpperCase()] || [];
  }

  private async reverseGeocode(lat: number, lng: number): Promise<LocationData> {
    try {
      const resp = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=3`,
        { headers: { 'User-Agent': 'Heaven Vacation Rentals' } },
      );
      if (!resp.ok) throw new Error('Reverse geocoding failed');
      const data = await resp.json();
      const address = data.address || {};
      return {
        country: address.country || 'Unknown',
        countryCode: address.country_code?.toUpperCase() || '',
        region: address.state || address.region,
        city: address.city || address.town || address.village,
      };
    } catch {
      return { country: 'Unknown', countryCode: '' };
    }
  }
}
