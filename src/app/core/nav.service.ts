import { Injectable, inject, signal } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { MotionService } from './motion.service';

/** Section navigation that works from the home page and from sub-pages. */
@Injectable({ providedIn: 'root' })
export class NavService {
  private readonly router = inject(Router);
  private readonly motion = inject(MotionService);

  readonly isHome = signal(true);

  constructor() {
    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => this.isHome.set(e.urlAfterRedirects.split(/[?#]/)[0] === '/'));
  }

  goTo(id: string): void {
    if (this.isHome()) {
      this.motion.scrollToId(id);
      return;
    }
    void this.router.navigateByUrl('/').then(() => setTimeout(() => this.motion.scrollToId(id), 160));
  }
}
