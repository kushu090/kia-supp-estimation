import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../auth/auth.service';
import { NAV_GROUPS } from '../layout/nav.config';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent {
  auth = inject(AuthService);

  groups = NAV_GROUPS;
  query = signal('');
  selected = signal<string>('all');   // 'all' or an OEM id

  greeting = (() => {
    const h = new Date().getHours();
    return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
  })();
  today = new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  totalScreens = NAV_GROUPS.reduce((n, g) => n + g.items.length, 0);

  /** OEM panels after applying the OEM chip + search box. Empty panels are hidden. */
  visible = computed(() => {
    const q = this.query().trim().toLowerCase();
    const sel = this.selected();
    return this.groups
      .filter(g => sel === 'all' || g.id === sel)
      .map(g => ({
        ...g,
        items: q
          ? g.items.filter(i => (i.label + ' ' + i.desc + ' ' + g.label).toLowerCase().includes(q))
          : g.items,
      }))
      .filter(g => g.items.length > 0);
  });

  select(id: string) { this.selected.set(id); }
  onSearch(ev: Event) { this.query.set((ev.target as HTMLInputElement).value); }
  clear() { this.query.set(''); this.selected.set('all'); }
}
