import { z } from 'zod';

export const sizes = ['Chico', 'Mediano', 'Grande'] as const;
export type Size = typeof sizes[number];
export const sizePrices: Record<Size, number> = { Chico: 15, Mediano: 20, Grande: 25 };
export const products = [
  { id: 'cafe', name: 'Café', description: 'Un clásico para alegrar tu día.', kind: 'drink', price: 15, icon: '☕', note: 'Tu pausa favorita' },
  { id: 'leche', name: 'Café con leche', description: 'El equilibrio perfecto en tu taza.', kind: 'drink', price: 15, icon: '🥛', note: 'Un abrazo en una taza' },
  { id: 'sandwich', name: 'Sándwich', description: 'El compañero ideal de tu café.', kind: 'food', price: 40, icon: '🥪', note: 'Para ese antojito' },
  { id: 'cuernito', name: 'Cuernito', description: 'Una pequeña pausa, un gran antojo.', kind: 'food', price: 50, icon: '🥐', note: 'Algo rico para ti' },
] as const;
export type Product = typeof products[number];
export type CartItem = { id: string; productId: Product['id']; size?: Size; quantity: number };
export const customerSchema = z.object({
  name: z.string().trim().min(2, 'Escribe tu nombre (mínimo 2 letras).').max(100),
  phone: z.string().trim().max(20).regex(/^[+\d\s()-]+$/, 'Usa un teléfono válido.').refine(value => value.replace(/\D/g, '').length >= 10 && value.replace(/\D/g, '').length <= 13, 'Escribe un teléfono de 10 a 13 dígitos.'),
  address: z.string().trim().min(8, 'Incluye calle, número y colonia.').max(300),
});
export type Customer = z.infer<typeof customerSchema>;
export function unitPrice(item: CartItem) {
  const product = products.find(p => p.id === item.productId);
  return product?.kind === 'drink' && item.size ? sizePrices[item.size] : product?.price ?? 0;
}
export function cartTotal(items: CartItem[]) { return items.reduce((sum, item) => sum + unitPrice(item) * item.quantity, 0); }
export function addItem(items: CartItem[], product: Product, size?: Size): CartItem[] {
  if (product.kind === 'drink' && !size) return items;
  const id = `${product.id}-${size ?? 'unico'}`;
  const existing = items.find(item => item.id === id);
  return existing ? items.map(item => item.id === id ? { ...item, quantity: item.quantity + 1 } : item) : [...items, { id, productId: product.id, quantity: 1, ...(size ? { size } : {}) }];
}
export function changeQuantity(items: CartItem[], id: string, delta: number) {
  return items.map(item => item.id === id ? { ...item, quantity: item.quantity + delta } : item).filter(item => item.quantity > 0);
}
export function whatsappUrl(items: CartItem[], input: Customer): string | null {
  const parsed = customerSchema.safeParse(input);
  if (!items.length || !parsed.success) return null;
  const lines = items.map(item => `• ${item.quantity}x ${products.find(p => p.id === item.productId)?.name}${item.size ? ` ${item.size}` : ''}: $${unitPrice(item) * item.quantity}`);
  const { name, phone, address } = parsed.data;
  const message = `Hola, quiero hacer un pedido 🛵\n\n${lines.join('\n')}\n\nTotal: $${cartTotal(items)}\n\nNombre: ${name}\nTeléfono: ${phone}\nDirección: ${address}`;
  return `https://wa.me/529904011439?text=${encodeURIComponent(message)}`;
}
