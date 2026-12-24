import { Component, inject } from '@angular/core';
import {
  RouterLink,
  RouterLinkActive,
  RouterOutlet
} from '@angular/router';

import { AuthService } from '../auth/auth.service';

// Update this path to match the location of your NAV_GROUPS file.
import { NAV_GROUPS } from './nav.config';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [
    RouterLink,
    RouterLinkActive,
    RouterOutlet
  ],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.css'
})
export class LayoutComponent {

  auth = inject(AuthService);

  navGroups = NAV_GROUPS;

  expandedGroups = new Set<string>(
    NAV_GROUPS
      .filter(group => group.defaultOpen)
      .map(group => group.id)
  );

  toggleGroup(id: string): void {
    if (this.expandedGroups.has(id)) {
      this.expandedGroups.delete(id);
    } else {
      this.expandedGroups.add(id);
    }
  }

  isExpanded(id: string): boolean {
    return this.expandedGroups.has(id);
  }

  logout(): void {
    this.auth.logout();
  }
}