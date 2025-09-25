import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, Route } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-payment-return',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './payment-return.component.html'
})
export class PaymentReturnComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private toast = inject(ToastrService);

  ngOnInit(): void {
    const qp = this.route.snapshot.queryParamMap;
    const success = qp.get('success');
    const canceled = qp.get('canceled');
    const sessionId = qp.get('session_id') || qp.get('checkout_session_id');

    // Decide target for "All Posts"
    const target = this.findPostsRoute() || '/home';

    if (success === 'true' || sessionId) {
      this.toast.success('Payment successful.', 'Checkout');
      this.router.navigate([target], { replaceUrl: true });
      return;
    }

    if (canceled === 'true') {
      this.toast.warning('Payment canceled.', 'Checkout');
      // Prefer cart if exists, else go posts/home
      const hasCart = this.router.config.some(r => (r.path || '').toLowerCase() === 'cart');
      this.router.navigate([ hasCart ? '/cart' : target ], { replaceUrl: true });
      return;
    }

    // Fallback
    this.router.navigate([target], { replaceUrl: true });
  }

  private findPostsRoute(): string | null {
    // Try to detect probable posts route names
    const candidates = ['allposts', 'all-posts', 'posts', 'post-list', 'blog', 'allblog', 'articles', 'news'];
    const cfg = this.router.config;
    for (const name of candidates) {
      const hit = cfg.find(r => (r.path || '').toLowerCase() === name);
      if (hit) return '/' + hit.path;
    }
    // Try partial match
    const partial = cfg.find(r => /post|blog|article|news/i.test(r.path || ''));
    return partial ? '/' + (partial.path || '') : null;
  }
}
