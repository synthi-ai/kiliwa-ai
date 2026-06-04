import { Component } from '@angular/core';
import { HeroSectionComponent } from '../hero-section/hero-section';
import { PropertyGridComponent } from '../property-grid/property-grid';
import { WanderDifferenceComponent } from '../wander-difference/wander-difference';
import { CustomerJourneyComponent } from '../customer-journey/customer-journey';

@Component({
  selector: 'app-home-page',
  imports: [HeroSectionComponent, PropertyGridComponent, WanderDifferenceComponent, CustomerJourneyComponent],
  templateUrl: './home-page.html',
})
export class HomePage {}
