import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, Check, Coffee, Heart, MapPin, MessageCircle, Minus, Plus, ShoppingBag, Sparkles, Trash2, Truck } from 'lucide-react';
import * as Dialog from '@radix-ui/react-dialog';
import { addItem, cartTotal, changeQuantity, customerSchema, products, sizes, sizePrices, unitPrice, whatsappUrl, type CartItem, type Customer, type Product, type Size } from '@/lib/menu';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Café Aqua · Tu café, a un toque' },
    { name: 'description', content: 'Elige tu café y algo rico, arma tu pedido y pídelo a domicilio por WhatsApp. Menú de Café Aqua.' },
    { property: 'og:title', content: 'Café Aqua · Tu café, a un toque' },
    { property: 'og:description', content: 'Tu pausa favorita, hasta la puerta de tu casa. Consulta el menú y pide por WhatsApp.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }), component: CafeAqua,
});

function ProductCard({ product, onAdd }: { product: Product; onAdd: (product: Product, size?: Size) => void }) {
  const [size, setSize] = useState<Size>();
  const [added, setAdded] = useState(false);
  useEffect(() => { if (!added) return; const timer = setTimeout(() => setAdded(false), 1400); return () => clearTimeout(timer); }, [added]);
  return <article className={`product-card glass ${product.id}`} aria-label={product.name}>
    <div className="product-art"><span className="art-orbit"/><span className="food-icon" role="img" aria-label={product.name}>{product.icon}</span><span className="art-sparkle">✧</span><span className="art-dot"/><span className="product-note">{product.note}</span></div>
    <div className="product-content"><div className="product-heading"><h3>{product.name}</h3><span className="price">{product.kind === 'drink' && !size && <small>desde </small>}${product.kind === 'drink' && size ? sizePrices[size] : product.price}</span></div>
    <p>{product.description}</p>
    {product.kind === 'drink' ? <div className="size-options" role="group" aria-label={`Tamaño de ${product.name}`}>{sizes.map(s => <button key={s} aria-pressed={size === s} onClick={() => setSize(s)} className={size === s ? 'selected' : ''}>{s}<span>${sizePrices[s]}</span></button>)}</div> : <div className="food-caption"><Heart size={14}/> Un antojo que combina con todo</div>}
    <button className={`add-button ${added ? 'added' : ''}`} disabled={product.kind === 'drink' && !size} onClick={() => { onAdd(product, size); setAdded(true); }} aria-label={`Agregar ${product.name}`}>{added ? <Check size={18}/> : <Plus size={18}/>} {added ? '¡Agregado!' : 'Agregar'}</button>
    </div></article>;
}

function CafeAqua() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [customer, setCustomer] = useState<Customer>({ name: '', phone: '', address: '' });
  const [touched, setTouched] = useState<Partial<Record<keyof Customer, boolean>>>({});
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cartTotal(cart);
  const url = whatsappUrl(cart, customer);
  const result = customerSchema.safeParse(customer);
  const errors = result.success ? {} : result.error.flatten().fieldErrors;
  function field(name: keyof Customer, label: string, placeholder: string) {
    const error = touched[name] ? errors[name]?.[0] : undefined;
    return <label className="customer-field">{label}<span className="required">*</span>{name === 'address' ? <textarea maxLength={300} value={customer[name]} placeholder={placeholder} required onChange={e => setCustomer(prev => ({ ...prev, [name]: e.target.value }))} onBlur={() => setTouched(prev => ({ ...prev, [name]: true }))} aria-invalid={!!error} aria-describedby={error ? `${name}-error` : undefined}/> : <input type={name === 'phone' ? 'tel' : 'text'} autoComplete={name === 'phone' ? 'tel' : 'name'} maxLength={name === 'phone' ? 20 : 100} value={customer[name]} placeholder={placeholder} required onChange={e => setCustomer(prev => ({ ...prev, [name]: e.target.value }))} onBlur={() => setTouched(prev => ({ ...prev, [name]: true }))} aria-invalid={!!error} aria-describedby={error ? `${name}-error` : undefined}/>} {error && <small id={`${name}-error`} className="field-error">{error}</small>}</label>;
  }
  return <div className="app-shell">
    <header className="site-header"><a href="#" className="brand" aria-label="Café Aqua, inicio"><span className="brand-icon"><Coffee size={26}/></span><span>Café <b>Aqua</b><small>UN SORBITO DE FELICIDAD</small></span></a><span className="delivery-badge"><Truck size={17}/><span>Hasta la puerta de tu casa</span></span></header>
    <main>
      <section className="welcome"><div className="welcome-copy"><span className="eyebrow"><span/> TU PAUSA FAVORITA, A DOMICILIO</span><h1>Hola, ¿se te antoja<br/>algo <span>rico?</span><Sparkles className="heading-sparkle"/></h1><p>Un cafecito, un antojito y un buen día.<br/>Nosotros ponemos lo rico, tú eliges tu favorito.</p><a href="#menu" className="menu-link">Explora el menú <ArrowDown size={17}/></a></div><div className="welcome-art" aria-hidden="true"><span className="hero-orbit orbit-one"/><span className="hero-orbit orbit-two"/><span className="floating-heart"><Heart size={24}/></span><span className="hero-sparkle">✦</span><div className="cup-illustration"><div className="steam steam-one"/><div className="steam steam-two"/><div className="cup-saucer"/><div className="cup-handle"/><div className="cup-body"><div className="coffee-top"/><Heart className="cup-heart" size={43}/></div></div><div className="hero-label glass"><Sparkles size={15}/> Tu día sabe mejor con café</div></div></section>
      <section id="menu" className="menu-section"><div className="section-heading"><div><span className="section-kicker">HECHO PARA TU ANTOJO</span><h2>Nuestro menú <span>✧</span></h2></div><span className="menu-count">4 opciones, muchas sonrisas</span></div><div className="product-grid">{products.map(product => <ProductCard key={product.id} product={product} onAdd={(p, s) => setCart(prev => addItem(prev, p, s))}/>)}</div></section>
      <div className="how-it-works glass"><span className="how-icon"><MessageCircle size={24}/></span><div><h3>De este menú a tu puerta</h3><p>Elige tus favoritos, agrega tus datos y envíanos tu pedido por WhatsApp.</p></div><span className="how-heart"><Heart size={21}/></span></div>
      <footer><span>Café Aqua <span>·</span> Pequeñas pausas, grandes sonrisas.</span><span>Precios en pesos mexicanos (MXN)</span></footer>
    </main>
    <Dialog.Root open={open} onOpenChange={setOpen}><Dialog.Trigger asChild><button className="cart-bar" disabled={!ready} aria-label={`Ver pedido, ${count} artículos, $${total}`}><span className="cart-bag"><ShoppingBag size={22}/><span className="cart-count">{count}</span></span><span className="cart-bar-copy"><strong>{count ? 'Tu antojo está listo' : '¿Qué se te antoja hoy?'}</strong><small>{count ? `${count} ${count === 1 ? 'artículo' : 'artículos'} en tu pedido` : 'Agrega algo rico a tu pedido'}</small></span><span className="cart-bar-total">${total}<small>MXN</small></span><span className="view-cart">Ver pedido <ArrowRight size={18}/></span></button></Dialog.Trigger>
    <Dialog.Portal><Dialog.Overlay className="panel-overlay"/><Dialog.Content className="cart-panel glass"><div className="panel-header"><div><span className="section-kicker">UN ANTOJO A TU MEDIDA</span><Dialog.Title>Tu pedido <ShoppingBag size={23}/></Dialog.Title></div><Dialog.Close className="close-button" aria-label="Cerrar pedido">×</Dialog.Close></div><Dialog.Description className="panel-description">Revisa tus favoritos y dinos a dónde los llevamos.</Dialog.Description><div className="panel-scroll">{!cart.length ? <div className="empty-cart"><ShoppingBag size={42}/><h3>Tu próxima pausa empieza aquí</h3><p>Agrega un cafecito o algo rico del menú.</p><Dialog.Close className="add-button">Explorar el menú <ArrowRight size={17}/></Dialog.Close></div> : <div className="cart-items">{cart.map(item => { const product = products.find(p => p.id === item.productId); return <div className="cart-item" key={item.id} aria-label={`${product?.name}${item.size ? ` ${item.size}` : ''}`}><span className="cart-item-icon">{product?.icon}</span><div className="cart-item-info"><h3>{product?.name}</h3><p>{item.size ?? 'Una pieza'} · ${unitPrice(item)} c/u</p><div className="quantity-controls"><button aria-label={`Restar ${product?.name} ${item.size ?? ''}`.trim()} onClick={() => setCart(prev => changeQuantity(prev, item.id, -1))}><Minus size={15}/></button><span>{item.quantity}</span><button aria-label={`Sumar ${product?.name} ${item.size ?? ''}`.trim()} onClick={() => setCart(prev => changeQuantity(prev, item.id, 1))}><Plus size={15}/></button></div></div><div className="cart-item-price"><strong>${unitPrice(item) * item.quantity}</strong><button aria-label={`Eliminar ${product?.name} ${item.size ?? ''}`.trim()} onClick={() => setCart(prev => prev.filter(i => i.id !== item.id))}><Trash2 size={17}/></button></div></div>; })}</div>}
    <div className="order-total"><span>Total de tu pedido</span><strong>${total} <small>MXN</small></strong></div><div className="customer-heading"><MapPin size={20}/><h3>¿A dónde lo llevamos?</h3></div><p className="customer-note">Completa tus datos para pedir por WhatsApp.</p><div className="customer-form">{field('name', 'Nombre', '¿Cómo te llamas?')}{field('phone', 'Teléfono', 'Tu número de 10 dígitos')}{field('address', 'Dirección de entrega', 'Calle, número, colonia y referencias')}</div></div><div className="panel-bottom"><button className="whatsapp-button" disabled={!url} onClick={() => { const safeUrl = whatsappUrl(cart, customer); if (safeUrl) window.open(safeUrl, '_blank', 'noopener,noreferrer'); }}><MessageCircle size={21}/> Pedir por WhatsApp <ArrowRight size={18}/></button><p>Se abrirá WhatsApp con tu pedido. Tú solo envíalo.</p></div></Dialog.Content></Dialog.Portal></Dialog.Root>
    <div className="sr-only" role="status" aria-live="polite">{count} artículos en tu pedido. Total ${total}.</div>
  </div>;
}
