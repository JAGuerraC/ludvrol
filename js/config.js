// ===== CONFIGURACIÓN DE LA TIENDA =====
var WHATSAPP = "+584128617162"; // tu número con código de país (los símbolos y espacios se ignoran)
var CURRENCY = "$";
var PAGE_SIZE = 20; // productos por página
var PAGE_URL = ""; // déjalo vacío para usar la dirección de tu propio sitio

// Tallas por categoría. La clave es "categoria-subcategoria" o solo "categoria".
// Para un producto en particular agrega sizes:["S","M"] en el producto. Sin entrada = sin tallas.
var SIZES = {
    "damas-zapatos": ["35","36","37","38","39","40","41"],
    "caballeros-calzado": ["39","40","41","42","43","44","45"],
    "damas": ["XS","S","M","L","XL"],
    "caballeros": ["S","M","L","XL","XXL"]
};
// Colores que se ofrecen cuando una categoría no tiene los suyos (ver COLORS).
// Para un producto en particular agrega colors:["Rojo","Negro"] en el producto.
var DEFAULT_COLORS = ["Negro","Blanco","Azul","Beige"];

// Colores por categoría ("categoria-subcategoria" o "categoria"). Lista vacía [] = sin selector de color.
var COLORS = {
    "joyeria-acero_inoxidable": ["Plateado","Dorado","Negro"],
    "joyeria-fantasia": ["Dorado","Plateado","Rosado"],
    "joyeria-oro": ["Oro amarillo","Oro blanco","Oro rosa"],
    "joyeria-plata": []
};
// Color de muestra de cada nombre de color (se ve en el botón y como fondo de la vista previa).
var COLOR_HEX = {"Negro":"#1F2937","Blanco":"#F1F5F9","Azul":"#2B50E6","Beige":"#E8D9BD","Rojo":"#D64545","Verde":"#2F9E6B","Gris":"#9CA3AF","Plateado":"#C0C6CF","Dorado":"#D4AF37","Rosado":"#F3A6C0","Oro amarillo":"#E0B646","Oro blanco":"#E5E4E2","Oro rosa":"#E0A899"};

// Datos que se piden al cliente al enviar el pedido.
// address:true significa que ese tipo de entrega pide dirección.
var DELIVERY = [
    {name:"Retiro en tienda", address:false},
    {name:"Delivery", address:true}
];
var PAYMENTS = ["Pago móvil","Transferencia","Efectivo ($)","Binance (USDT)"];

// Datos del pie de página. Lo que dejes vacío ("") no se muestra.
var STORE = {
    name: "LUDVROL",
    tagline: "",   // frase corta que describe tu tienda
    hours: "Lunes a sábado, de 9:00 a.m. a 6:00 p.m.",     // ej. "Lunes a sábado, de 9:00 a.m. a 6:00 p.m."
    address: "",   // ej. "Av. Principal, local 5, Caracas"
    instagram: "@ludvrol", // tu usuario, ej. "ludvrol"
    email: "ludvrol@gmail.com",     // ej. "hola@tutienda.com"
    returns: ""    // ej. "Cambios por talla dentro de los 7 días con el producto sin usar."
};

// Menú vertical. Los id van en minúsculas, sin tildes ni espacios (se usan en el enlace y como nombre de carpeta).
// folder (opcional) es la carpeta de fotos dentro de img/. Si no lo pones, se usa el id.
// Las fotos de cada producto van en: img/<folder o id de la categoría>/<id de la subcategoría>/
var CATEGORIES = [
    {id:"joyeria", name:"Joyería", subs:[{id:"acero_inoxidable",name:"Acero inoxidable"},{id:"fantasia",name:"Fantasía"},{id:"oro",name:"Oro"},{id:"plata",name:"Plata"}]},
    {id:"caballeros", name:"Ropa para caballeros", folder:"ropa/caballeros", subs:[{id:"calzado",name:"Calzado"},{id:"camisa",name:"Camisa"},{id:"pantalones",name:"Pantalones"}]},
    {id:"damas", name:"Ropa para damas", folder:"ropa/damas", subs:[{id:"camisa",name:"Camisa"},{id:"pantalones",name:"Pantalones"},{id:"zapatos",name:"Zapatos"}]}
];

// Cada producto lleva un código único (code) que el cliente verá y que llega en el mensaje de WhatsApp.
// Si no pones code, se genera uno como P-001. Cada producto lleva también cat y sub (los id de arriba). Opcional: detail (texto largo) e images.
// Fotos reales: escribe solo el nombre del archivo; se busca en la carpeta de su categoría y subcategoría.
// Ejemplo: un producto de caballeros / calzado con images:["tenis-1.jpg"] usa img/ropa/caballeros/calzado/tenis-1.jpg
//   las mismas fotos para todos los colores:  images:["tenis-1.jpg","tenis-2.jpg"]
//   una galería por color:                    images:{"Negro":["tenis-negro-1.jpg"],"Blanco":["tenis-blanco-1.jpg"]}
// Si pones una ruta completa (empieza con img/, / o http) se usa tal cual.
// Al elegir un color, la vista previa cambia a las fotos de ese color. La primera foto se ve en la tarjeta.
// Usa nombres sin espacios, sin tildes y en minúsculas (tenis-negro-1.jpg).
var PRODUCTS = [
    {id:1,code:"ZH-001",cat:"caballeros",sub:"calzado",name:"Tenis urbanos",desc:"Suela ligera, talla 39 a 45",price:59,emoji:"👟",color:"#D8EEF0"},
    {id:2,code:"ZH-002",cat:"caballeros",sub:"calzado",name:"Zapatos de cuero",desc:"Para oficina y eventos",price:85,emoji:"👞",color:"#FFF0C9"},
    {id:3,code:"ZH-003",cat:"caballeros",sub:"calzado",name:"Botas de trabajo",desc:"Resistentes al agua",price:79,emoji:"🥾",color:"#DDF0D5"},
    {id:4,code:"ZH-004",cat:"caballeros",sub:"calzado",name:"Mocasines",desc:"Cuero suave, sin cordones",price:65,emoji:"👞",color:"#FADCD2"},
    {id:5,code:"ZH-005",cat:"caballeros",sub:"calzado",name:"Sandalias",desc:"Cómodas para el verano",price:29,emoji:"🩴",color:"#DCE6FB"},
    {id:6,code:"ZM-006",cat:"damas",sub:"zapatos",name:"Tenis blancos",desc:"Clásicos, talla 35 a 41",price:55,emoji:"👟",color:"#E8DDF7"},
    {id:7,code:"ZM-007",cat:"damas",sub:"zapatos",name:"Tacones",desc:"Taco de 7 cm",price:70,emoji:"👠",color:"#D8EEF0"},
    {id:8,code:"ZM-008",cat:"damas",sub:"zapatos",name:"Sandalias planas",desc:"Correa ajustable",price:32,emoji:"🩴",color:"#FFF0C9"},
    {id:9,code:"ZM-009",cat:"damas",sub:"zapatos",name:"Botines",desc:"Cuero sintético",price:80,emoji:"👢",color:"#DDF0D5"},
    {id:10,code:"ZM-010",cat:"damas",sub:"zapatos",name:"Zapatillas ballet",desc:"Livianas y flexibles",price:38,emoji:"🩰",color:"#FADCD2"},
    {id:11,code:"DP-011",cat:"damas",sub:"pantalones",name:"Jean skinny",desc:"Tiro alto, elástico",price:38,emoji:"👖",color:"#DCE6FB"},
    {id:12,code:"DP-012",cat:"damas",sub:"pantalones",name:"Pantalón de lino",desc:"Fresco y suelto",price:42,emoji:"👖",color:"#E8DDF7"},
    {id:13,code:"DP-013",cat:"damas",sub:"pantalones",name:"Jogger deportivo",desc:"Algodón con cordón",price:30,emoji:"👖",color:"#D8EEF0"},
    {id:14,code:"DP-014",cat:"damas",sub:"pantalones",name:"Pantalón palazzo",desc:"Tela fluida",price:36,emoji:"👖",color:"#FFF0C9"},
    {id:15,code:"DC-015",cat:"damas",sub:"camisa",name:"Camisa a rayas",desc:"Algodón, manga larga",price:34,emoji:"👔",color:"#DDF0D5"},
    {id:16,code:"DC-016",cat:"damas",sub:"camisa",name:"Camisa oversize",desc:"Corte holgado",price:33,emoji:"👔",color:"#FADCD2"},
    {id:17,code:"DC-017",cat:"damas",sub:"camisa",name:"Camisa denim",desc:"Tela de jean ligera",price:40,emoji:"👔",color:"#DCE6FB"},
    {id:18,code:"DB-018",cat:"damas",sub:"camisa",name:"Blusa floral",desc:"Estampado primavera",price:28,emoji:"👚",color:"#E8DDF7"},
    {id:19,code:"DB-019",cat:"damas",sub:"camisa",name:"Blusa de satén",desc:"Acabado brillante",price:32,emoji:"👚",color:"#D8EEF0"},
    {id:20,code:"DB-020",cat:"damas",sub:"camisa",name:"Blusa con volantes",desc:"Manga corta",price:30,emoji:"👚",color:"#FFF0C9"},
    {id:21,code:"DB-021",cat:"damas",sub:"camisa",name:"Blusa sin mangas",desc:"Cuello redondo",price:24,emoji:"👚",color:"#DDF0D5"},
    {id:22,code:"HP-022",cat:"caballeros",sub:"pantalones",name:"Jean clásico",desc:"Corte recto",price:45,emoji:"👖",color:"#FADCD2"},
    {id:23,code:"HP-023",cat:"caballeros",sub:"pantalones",name:"Chino beige",desc:"Algodón elástico",price:40,emoji:"👖",color:"#DCE6FB"},
    {id:24,code:"HP-024",cat:"caballeros",sub:"pantalones",name:"Jogger",desc:"Para el día a día",price:30,emoji:"👖",color:"#E8DDF7"},
    {id:25,code:"HP-025",cat:"caballeros",sub:"pantalones",name:"Pantalón de vestir",desc:"Corte slim",price:55,emoji:"👖",color:"#D8EEF0"},
    {id:26,code:"HC-026",cat:"caballeros",sub:"camisa",name:"Camisa Oxford",desc:"Algodón, manga larga",price:38,emoji:"👔",color:"#FFF0C9"},
    {id:27,code:"HC-027",cat:"caballeros",sub:"camisa",name:"Camisa de lino",desc:"Ligera para el calor",price:42,emoji:"👔",color:"#DDF0D5"},
    {id:28,code:"HC-028",cat:"caballeros",sub:"camisa",name:"Camisa de cuadros",desc:"Franela suave",price:35,emoji:"👔",color:"#FADCD2"},
    {id:29,code:"JA-029",cat:"joyeria",sub:"acero_inoxidable",name:"Cadena de acero",desc:"Eslabones, 50 cm",price:18,emoji:"⛓️",color:"#E8DDF7"},
    {id:30,code:"JA-030",cat:"joyeria",sub:"acero_inoxidable",name:"Anillo de acero",desc:"Liso, resistente al agua",price:12,emoji:"💍",color:"#D8EEF0",sizes:["6","7","8","9"]},
    {id:31,code:"JA-031",cat:"joyeria",sub:"acero_inoxidable",name:"Pulsera de acero",desc:"Cierre de seguridad",price:15,emoji:"📿",color:"#FFF0C9"},
    {id:32,code:"JF-032",cat:"joyeria",sub:"fantasia",name:"Collar de perlas",desc:"Perlas sintéticas",price:9,emoji:"📿",color:"#DDF0D5"},
    {id:33,code:"JF-033",cat:"joyeria",sub:"fantasia",name:"Aretes de aro",desc:"Baño dorado",price:7,emoji:"✨",color:"#FADCD2"},
    {id:34,code:"JF-034",cat:"joyeria",sub:"fantasia",name:"Set de pulseras",desc:"Pack de 3",price:8,emoji:"✨",color:"#DCE6FB"},
    {id:35,code:"JO-035",cat:"joyeria",sub:"oro",name:"Cadena de oro 18k",desc:"Eslabón fino, 45 cm",price:220,emoji:"⛓️",color:"#E8DDF7"},
    {id:36,code:"JO-036",cat:"joyeria",sub:"oro",name:"Anillo de oro 18k",desc:"Diseño clásico",price:180,emoji:"💍",color:"#D8EEF0",sizes:["6","7","8","9"]},
    {id:37,code:"JO-037",cat:"joyeria",sub:"oro",name:"Aretes de oro 18k",desc:"Argolla pequeña",price:95,emoji:"✨",color:"#FFF0C9"},
    {id:38,code:"JP-038",cat:"joyeria",sub:"plata",name:"Anillo de plata 925",desc:"Ajustable",price:35,emoji:"💍",color:"#DDF0D5"},
    {id:39,code:"JP-039",cat:"joyeria",sub:"plata",name:"Cadena de plata 925",desc:"50 cm",price:48,emoji:"⛓️",color:"#FADCD2"},
    {id:40,code:"JP-040",cat:"joyeria",sub:"plata",name:"Dije de plata 925",desc:"Corazón",price:22,emoji:"💎",color:"#DCE6FB"}
];
