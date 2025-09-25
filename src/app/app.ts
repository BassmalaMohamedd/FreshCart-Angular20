
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterOutlet, NavigationStart, NavigationEnd, NavigationCancel, NavigationError, RouteConfigLoadStart, RouteConfigLoadEnd, ResolveStart, ResolveEnd } from '@angular/router';
import { FlowbiteService } from './core/services/flowbite/flowbite/flowbite';
import { initFlowbite } from 'flowbite';
import { NavbarComponent } from "./layout/navbar/navbar.component";
import { FooterComponent } from "./layout/footer/footer.component";
import { LoadingService } from './core/services/loading.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, NavbarComponent, FooterComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  router = inject(Router);
  loader = inject(LoadingService);

  constructor(private flowbiteService: FlowbiteService) {}

  ngOnInit(): void {
    
    this.flowbiteService.loadFlowbite(() => {
      initFlowbite();
    });

    
    this.router.events.subscribe((ev: any) => {
      if (ev instanceof RouteConfigLoadStart || ev instanceof ResolveStart || ev instanceof NavigationStart) {
        this.loader.show();
      }
      if (ev instanceof RouteConfigLoadEnd || ev instanceof ResolveEnd || ev instanceof NavigationEnd || ev instanceof NavigationCancel || ev instanceof NavigationError) {
        this.loader.hide();
      }
    });
  }
}
