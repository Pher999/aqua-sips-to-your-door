import { describe, expect, it } from 'vitest';
import { addItem, cartTotal, changeQuantity, customerSchema, products, sizePrices, whatsappUrl } from '@/lib/menu';
const coffee = products[0];
const milk = products[1];
const sandwich = products[2];
const croissant = products[3];
const customer = { name: 'Ana', phone: '9901234567', address: 'Calle 10, número 25, Centro' };
describe('Reglas de Café Aqua', () => {
  it('cobra Chico $15, Mediano $20 y Grande $25 en ambas bebidas', () => { expect(sizePrices).toEqual({ Chico:15, Mediano:20, Grande:25 }); for (const product of [coffee, milk]) for (const size of ['Chico','Mediano','Grande'] as const) expect(cartTotal(addItem([], product, size))).toBe(sizePrices[size]); });
  it('cobra sándwich $40 y cuernito $50', () => { expect(cartTotal(addItem([],sandwich))).toBe(40); expect(cartTotal(addItem([],croissant))).toBe(50); });
  it('requiere elegir tamaño antes de agregar bebidas', () => expect(addItem([], coffee)).toEqual([]));
  it('agrupa producto y tamaño, pero mantiene tamaños diferentes', () => { const cart = addItem(addItem(addItem([],coffee,'Chico'), coffee,'Chico'),coffee,'Grande'); expect(cart.map(i => i.quantity)).toEqual([2,1]); expect(cartTotal(cart)).toBe(55); });
  it('suma, resta y elimina al llegar a cero', () => { const cart = addItem([],sandwich); expect(cartTotal(changeQuantity(cart,cart[0]!.id,1))).toBe(80); expect(changeQuantity(cart,cart[0]!.id,-1)).toEqual([]); });
  it('requiere nombre, teléfono y dirección válidos', () => { expect(customerSchema.safeParse(customer).success).toBe(true); for (const key of ['name','phone','address'] as const) expect(customerSchema.safeParse({...customer,[key]:''}).success).toBe(false); expect(customerSchema.safeParse({...customer,phone:'123'}).success).toBe(false); });
  it('no permite pedir con carrito vacío o datos incompletos', () => { expect(whatsappUrl([],customer)).toBeNull(); expect(whatsappUrl(addItem([],sandwich),{...customer,name:''})).toBeNull(); });
  it('codifica el ejemplo exacto y usa el número indicado', () => { const cart = addItem(addItem(addItem([],coffee,'Mediano'),coffee,'Mediano'),croissant); const url = whatsappUrl(cart,customer)!; expect(url.startsWith('https://wa.me/529904011439?text=')).toBe(true); expect(new URL(url).searchParams.get('text')).toBe('Hola, quiero hacer un pedido 🛵\n\n• 2x Café Mediano: $40\n• 1x Cuernito: $50\n\nTotal: $90\n\nNombre: Ana\nTeléfono: 9901234567\nDirección: Calle 10, número 25, Centro'); });
});
