import { Injectable } from '@angular/core';

const GRADIENTS = [
  { from: '#7C3AED', to: '#A855F7', bg: 'linear-gradient(135deg, #7C3AED 0%, #A855F7 100%)' },
  { from: '#6366F1', to: '#06B6D4', bg: 'linear-gradient(135deg, #6366F1 0%, #06B6D4 100%)' },
  { from: '#C026D3', to: '#EC4899', bg: 'linear-gradient(135deg, #C026D3 0%, #EC4899 100%)' },
  { from: '#3B82F6', to: '#06B6D4', bg: 'linear-gradient(135deg, #3B82F6 0%, #06B6D4 100%)' },
  { from: '#EC4899', to: '#F97316', bg: 'linear-gradient(135deg, #EC4899 0%, #F97316 100%)' },
  { from: '#F43F5E', to: '#FBBF24', bg: 'linear-gradient(135deg, #F43F5E 0%, #FBBF24 100%)' },
  { from: '#FB923C', to: '#F472B6', bg: 'linear-gradient(135deg, #FB923C 0%, #F472B6 100%)' },
  { from: '#FB7185', to: '#FCD34D', bg: 'linear-gradient(135deg, #FB7185 0%, #FCD34D 100%)' },
  { from: '#06B6D4', to: '#0EA5E9', bg: 'linear-gradient(135deg, #06B6D4 0%, #0EA5E9 100%)' },
  { from: '#0EA5E9', to: '#22D3EE', bg: 'linear-gradient(135deg, #0EA5E9 0%, #22D3EE 100%)' },
  { from: '#14B8A6', to: '#06B6D4', bg: 'linear-gradient(135deg, #14B8A6 0%, #06B6D4 100%)' },
  { from: '#0891B2', to: '#6366F1', bg: 'linear-gradient(135deg, #0891B2 0%, #6366F1 100%)' },
  { from: '#10B981', to: '#34D399', bg: 'linear-gradient(135deg, #10B981 0%, #34D399 100%)' },
  { from: '#22C55E', to: '#4ADE80', bg: 'linear-gradient(135deg, #22C55E 0%, #4ADE80 100%)' },
  { from: '#14B8A6', to: '#6EE7B7', bg: 'linear-gradient(135deg, #14B8A6 0%, #6EE7B7 100%)' },
  { from: '#10B981', to: '#F59E0B', bg: 'linear-gradient(135deg, #10B981 0%, #F59E0B 100%)' },
  { from: '#F59E0B', to: '#EF4444', bg: 'linear-gradient(135deg, #F59E0B 0%, #EF4444 100%)' },
  { from: '#FBBF24', to: '#F97316', bg: 'linear-gradient(135deg, #FBBF24 0%, #F97316 100%)' },
  { from: '#F97316', to: '#DC2626', bg: 'linear-gradient(135deg, #F97316 0%, #DC2626 100%)' },
  { from: '#FB923C', to: '#EF4444', bg: 'linear-gradient(135deg, #FB923C 0%, #EF4444 100%)' },
  { from: '#A855F7', to: '#EC4899', bg: 'linear-gradient(135deg, #A855F7 0%, #EC4899 100%)' },
  { from: '#C026D3', to: '#F0ABFC', bg: 'linear-gradient(135deg, #C026D3 0%, #F0ABFC 100%)' },
  { from: '#D946EF', to: '#FBCFE8', bg: 'linear-gradient(135deg, #D946EF 0%, #FBCFE8 100%)' },
  { from: '#E879F9', to: '#FCA5A5', bg: 'linear-gradient(135deg, #E879F9 0%, #FCA5A5 100%)' },
];

@Injectable({ providedIn: 'root' })
export class AvatarService {
  stringToGradient(str: string): { from: string; to: string; bg: string } {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = str.charCodeAt(i) + ((hash << 5) - hash);
      hash = hash & hash;
    }
    return GRADIENTS[Math.abs(hash) % GRADIENTS.length];
  }

  getInitials(email: string, firstName?: string, lastName?: string): string {
    if (firstName && lastName) return (firstName[0] + lastName[0]).toUpperCase();
    if (firstName) return firstName.slice(0, 2).toUpperCase();
    if (lastName) return lastName.slice(0, 2).toUpperCase();
    return email[0].toUpperCase();
  }

  getAvatarUrl(email: string, firstName?: string, lastName?: string): string {
    const name = firstName && lastName ? `${firstName} ${lastName}` : firstName || lastName || email.split('@')[0];
    const gradient = this.stringToGradient(email);
    const color = gradient.from.replace('#', '');
    const params = new URLSearchParams({
      name,
      background: color,
      color: 'ffffff',
      size: '200',
      bold: 'true',
      format: 'svg',
      rounded: 'true',
    });
    return `https://ui-avatars.com/api/?${params.toString()}`;
  }

  getAvatarGradient(email: string): string {
    return this.stringToGradient(email).bg;
  }

  getAvatarColor(email: string): string {
    return this.stringToGradient(email).from;
  }
}
