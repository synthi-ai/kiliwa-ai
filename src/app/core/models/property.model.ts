export interface BedroomInfo {
  name: string;
  bedType: string;
  image?: string;
}

export interface PropertyRule {
  icon?: string;
  text: string;
}

export interface Review {
  name: string;
  avatar?: string;
  date: string;
  rating: number;
  text: string;
}

export interface Property {
  id: number;
  slug: string;
  image: string;
  images?: string[];
  title: string;
  location: string;
  rating: number;
  reviews: number;
  price: number;
  description?: string;
  guests?: number;
  bedrooms?: number;
  beds?: number;
  bathrooms?: number;
  sqft?: number;
  amenities?: string[];
  tags?: string[];
  latitude?: number;
  longitude?: number;
  bedroomDetails?: BedroomInfo[];
  rules?: PropertyRule[];
  cancellationPolicy?: string;
  checkInTime?: string;
  checkOutTime?: string;
  reviewList?: Review[];
}
