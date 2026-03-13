import { Injectable } from '@angular/core';
import { createClient, SupabaseClient, Session } from '@supabase/supabase-js';
import { environment } from '../../environments/environment';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class SupabaseService {
    private supabase: SupabaseClient;
    session$ = new BehaviorSubject<Session | null>(null);

    constructor() {
        this.supabase = createClient(environment.supabaseUrl, environment.supabaseKey);
        this.supabase.auth.getSession().then(({ data }) => {
            this.session$.next(data.session);
        });
        this.supabase.auth.onAuthStateChange((_event, session) => {
            this.session$.next(session);
        });
    }

    // AUTH
    async signIn(email: string, password: string) {
        return this.supabase.auth.signInWithPassword({ email, password });
    }

    async signOut() {
        return this.supabase.auth.signOut();
    }

    getSession() {
        return this.supabase.auth.getSession();
    }

    // CLIENTES
    getClientes(query?: string) {
        let q = this.supabase.from('clientes').select('*').order('nombre');
        if (query) q = q.ilike('nombre', `%${query}%`);
        return q;
    }

    getCliente(id: number) {
        return this.supabase.from('clientes').select('*').eq('id', id).single();
    }

    insertCliente(data: any) {
        return this.supabase.from('clientes').insert(data).select().single();
    }

    updateCliente(id: number, data: any) {
        return this.supabase.from('clientes').update(data).eq('id', id);
    }

    deleteCliente(id: number) {
        return this.supabase.from('clientes').delete().eq('id', id);
    }

    // PRODUCTOS
    getProductos(query?: string, categoria?: string) {
        let q = this.supabase.from('productos').select('*').eq('activo', true);
        if (query) q = q.ilike('nombre', `%${query}%`);
        if (categoria) q = q.eq('categoria', categoria);
        return q;
    }

    getProducto(id: number) {
        return this.supabase.from('productos').select('*').eq('id', id).single();
    }

    insertProducto(data: any) {
        return this.supabase.from('productos').insert(data).select().single();
    }

    updateProducto(id: number, data: any) {
        return this.supabase.from('productos').update(data).eq('id', id);
    }

    softDeleteProducto(id: number) {
        return this.supabase.from('productos').update({ activo: false }).eq('id', id);
    }

    // VENTAS
    getVentas() {
        return this.supabase
            .from('ventas')
            .select('*, clientes(nombre)')
            .order('fecha', { ascending: false });
    }

    getVenta(id: number) {
        return this.supabase
            .from('ventas')
            .select('*, clientes(nombre), detalle_ventas(*, productos(nombre, codigo))')
            .eq('id', id)
            .single();
    }

    async insertVenta(clienteId: number | null, items: { productoId: number, cantidad: number, precio: number }[]) {
        const total = items.reduce((sum, i) => sum + i.precio * i.cantidad, 0);

        const { data: venta, error: errVenta } = await this.supabase
            .from('ventas')
            .insert({ cliente_id: clienteId, total, estado: 'completada' })
            .select()
            .single();

        if (errVenta || !venta) return { error: errVenta };

        const detalles = items.map(i => ({
            venta_id: venta.id,
            producto_id: i.productoId,
            cantidad: i.cantidad,
            precio: i.precio,
            subtotal: i.precio * i.cantidad,
        }));

        const { error: errDet } = await this.supabase.from('detalle_ventas').insert(detalles);
        if (errDet) return { error: errDet };

        // Descontar stock
        for (const i of items) {
            await this.supabase.rpc('descontar_stock', { pid: i.productoId, cant: i.cantidad });
        }

        return { data: venta };
    }

    // DASHBOARD STATS
    async getDashboardStats() {
        const [clientes, productos, ventas] = await Promise.all([
            this.supabase.from('clientes').select('id', { count: 'exact', head: true }),
            this.supabase.from('productos').select('id', { count: 'exact', head: true }).eq('activo', true),
            this.supabase.from('ventas').select('total'),
        ]);

        const totalIngresos = ventas.data?.reduce((s: number, v: any) => s + (v.total || 0), 0) || 0;

        const hace30 = new Date();
        hace30.setDate(hace30.getDate() - 30);
        const ventasMes = await this.supabase
            .from('ventas')
            .select('total')
            .gte('fecha', hace30.toISOString());

        const ingresosMes = ventasMes.data?.reduce((s: number, v: any) => s + (v.total || 0), 0) || 0;

        const bajoStock = await this.supabase
            .from('productos')
            .select('*')
            .eq('activo', true)
            .filter('stock', 'lte', 'stock_minimo');

        return {
            totalClientes: clientes.count || 0,
            totalProductos: productos.count || 0,
            totalVentas: ventas.data?.length || 0,
            totalIngresos,
            ventasMes: ventasMes.data?.length || 0,
            ingresosMes,
        };
    }
}
