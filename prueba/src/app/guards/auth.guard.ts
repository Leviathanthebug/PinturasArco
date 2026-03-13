import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { SupabaseService } from '../services/supabase.service';

export const authGuard: CanActivateFn = async () => {
    const supabase = inject(SupabaseService);
    const router = inject(Router);

    try {
        const { data } = await supabase.getSession();
        if (data.session) return true;
        router.navigate(['/login']);
        return false;
    } catch {
        router.navigate(['/login']);
        return false;
    }
};
