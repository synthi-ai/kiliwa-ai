import { Component, signal, HostListener } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  LucideAngularModule,
  ChevronDown,
  FileText,
  Mic,
  Languages,
  ArrowRight,
  X,
  Menu,
} from 'lucide-angular';

@Component({
  selector: 'app-header',
  imports: [RouterLink, LucideAngularModule],
  templateUrl: './header.html',
})
export class HeaderComponent {
  mobileMenuOpen = signal(false);
  scrolled = signal(false);
  productsDropdownOpen = signal(false);

  readonly ChevronDown = ChevronDown;
  readonly FileText = FileText;
  readonly Mic = Mic;
  readonly Languages = Languages;
  readonly ArrowRight = ArrowRight;
  readonly X = X;
  readonly Menu = Menu;

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 20);
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update(v => !v);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }

  toggleProducts(): void {
    this.productsDropdownOpen.update(v => !v);
  }

  closeProducts(): void {
    this.productsDropdownOpen.set(false);
  }
}
