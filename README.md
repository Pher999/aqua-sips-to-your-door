# Aqua Sips To Your Door

Crea una web app de una sola página, pensada primero para celular: el menú digital de una cafetería con pedido a domicilio por WhatsApp. Todo en español de México.

OBJETIVO

Que el cliente vea el menú, arme su pedido y lo mande por WhatsApp con sus datos en un solo toque.

MENÚ (4 productos, en tarjetas con ícono o foto)

1. Café: tamaños Chico $15, Mediano $20, Grande $25

2. Café con leche: tamaños Chico $15, Mediano $20, Grande $25

3. Sándwich: $40

4. Cuernito: $50

Para las bebidas, el cliente elige el tamaño con botones tipo píldora antes de agregar. Cada tarjeta tiene un botón "Agregar".

CARRITO

- Barra flotante abajo con número de artículos y total, que abre un panel.

- En el panel: lista del pedido (producto, tamaño, cantidad con + y −, subtotal), opción de eliminar y total general.

DATOS DEL CLIENTE (dentro del panel)

- Nombre, teléfono y dirección de entrega, todos obligatorios, con validación simple.

BOTÓN "Pedir por WhatsApp"

- Abre https://wa.me/529904011439 con este mensaje ya escrito y codificado para URL:

  "Hola, quiero hacer un pedido 🛵

  • 2x Café Mediano: $40

  • 1x Cuernito: $50

  Total: $90

  Nombre: …

  Teléfono: …

  Dirección: …"

- Se desactiva si el carrito está vacío o faltan datos.

DISEÑO

- Interfaz alegre y moderna. Predomina el verde pastel (#BFF0D4) con azul aqua (#2BD9D9) como acento, y texto oscuro para que se lea bien.

- Efecto liquid glass: tarjetas y panel translúcidos con desenfoque de fondo (backdrop-blur), borde blanco semitransparente, brillo suave y esquinas muy redondeadas, sobre un fondo con gradiente verde y aqua y formas difusas.

- Tipografía redonda y amigable, animaciones suaves al agregar productos y un encabezado con el nombre "Café Aqua" y un saludo.

Sin login ni base de datos: el carrito vive en el estado de la página.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/31710735-7d3e-4b07-94a2-e7bcfb2425c0).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
