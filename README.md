# Tienda con carrito y pedido por WhatsApp

Estructura:

    index.html        Estructura de la página
    css/styles.css    Estilos (colores, diseño y adaptación a celular)
    js/config.js      WhatsApp, moneda, categorías, tallas, colores, productos y pie de página
    js/app.js         Carrito, detalle de producto, paginación y envío por WhatsApp
    img/              Fotos de los productos, una carpeta por categoría y subcategoría
        joyeria/        acero_inoxidable, fantasia, oro, plata
        ropa/caballeros/  calzado, camisa, pantalones
        ropa/damas/       camisa, pantalones, zapatos

## Cómo agregar fotos

1. Guarda la foto en la carpeta de su subcategoría, por ejemplo `img/ropa/caballeros/calzado/tenis-negro-1.jpg`.
2. En `js/config.js`, en ese producto, escribe solo el nombre del archivo:

        images:{"Negro":["tenis-negro-1.jpg"],"Blanco":["tenis-blanco-1.jpg"]}

   o, si son las mismas fotos para todos los colores: `images:["tenis-1.jpg","tenis-2.jpg"]`.

Usa nombres en minúsculas, sin espacios ni tildes.

Para personalizar la tienda edita solo `js/config.js`. Abre `index.html` en el navegador para probarla.
