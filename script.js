const productos = [
  {
    id: 1,
    nombre: "Auriculares Bluetooth",
    descripcion: "Auriculares inalámbricos con cancelación de ruido.",
    precio: 75.99,
    imagen: "https://picsum.photos/200/200?random=1",
    reseñas: [{ usuario: "Ana Ruiz", texto: "¡Excelente calidad de sonido!", fecha: "2025-09-01" }]
  },
  {
    id: 2,
    nombre: "Reloj Inteligente",
    descripcion: "Reloj con monitor de actividad física y notificaciones.",
    precio: 120,
    imagen: "https://picsum.photos/200/200?random=2",
    reseñas: [
      { usuario: "Carlos Pérez", texto: "Me encanta, super útil.", fecha: "2025-09-02" },
      { usuario: "Sofía Gómez", texto: "Muy elegante.", fecha: "2025-09-03" }
    ]
  },
  {
    id: 3,
    nombre: "Webcam HD",
    descripcion: "Cámara web de alta definición.",
    precio: 45.5,
    imagen: "https://picsum.photos/200/200?random=3",
    reseñas: []
  },
  {
    id: 4,
    nombre: "Mouse Gamer",
    descripcion: "Mouse ergonómico con RGB.",
    precio: 55,
    imagen: "https://picsum.photos/200/200?random=4",
    reseñas: [{ usuario: "Juan", texto: "Muy cómodo.", fecha: "2025-09-04" }]
  },
  {
    id: 5,
    nombre: "Teclado Mecánico",
    descripcion: "Teclado para gaming.",
    precio: 99.99,
    imagen: "https://picsum.photos/200/200?random=5",
    reseñas: []
  },
  {
    id: 6,
    nombre: "Micrófono USB",
    descripcion: "Micrófono profesional.",
    precio: 85,
    imagen: "https://picsum.photos/200/200?random=6",
    reseñas: [{ usuario: "Luisa", texto: "Excelente.", fecha: "2025-09-05" }]
  },
  {
    id: 7,
    nombre: "Monitor 4K",
    descripcion: "Monitor Ultra HD.",
    precio: 350,
    imagen: "https://picsum.photos/200/200?random=7",
    reseñas: []
  },
  {
    id: 8,
    nombre: "Impresora",
    descripcion: "Imprime y escanea.",
    precio: 150,
    imagen: "https://picsum.photos/200/200?random=8",
    reseñas: [{ usuario: "Laura", texto: "Muy rápida.", fecha: "2025-09-07" }]
  },
  {
    id: 9,
    nombre: "Disco Duro 1TB",
    descripcion: "Almacenamiento portátil.",
    precio: 60,
    imagen: "https://picsum.photos/200/200?random=9",
    reseñas: []
  },
  {
    id: 10,
    nombre: "Router WiFi",
    descripcion: "Alta velocidad.",
    precio: 110,
    imagen: "https://picsum.photos/200/200?random=10",
    reseñas: []
  },
  {
    id: 11,
    nombre: "Altavoz",
    descripcion: "Asistente de voz.",
    precio: 70,
    imagen: "https://picsum.photos/200/200?random=11",
    reseñas: []
  },
  {
    id: 12,
    nombre: "Lámpara LED",
    descripcion: "Luz ajustable.",
    precio: 30.5,
    imagen: "https://picsum.photos/200/200?random=12",
    reseñas: []
  },
  {
    id: 13,
    nombre: "Cargador Portátil",
    descripcion: "Batería externa.",
    precio: 25,
    imagen: "https://picsum.photos/200/200?random=13",
    reseñas: []
  },
  {
    id: 14,
    nombre: "Cable HDMI",
    descripcion: "Alta velocidad.",
    precio: 15,
    imagen: "https://picsum.photos/200/200?random=14",
    reseñas: []
  },
  {
    id: 15,
    nombre: "Tarjeta Gráfica",
    descripcion: "Alto rendimiento.",
    precio: 450,
    imagen: "https://picsum.photos/200/200?random=15",
    reseñas: []
  },
  {
    id: 16,
    nombre: "Hub USB-C",
    descripcion: "Multi-puertos.",
    precio: 40,
    imagen: "https://picsum.photos/200/200?random=16",
    reseñas: []
  },
  {
    id: 17,
    nombre: "Funda Laptop",
    descripcion: "Protección.",
    precio: 20,
    imagen: "https://picsum.photos/200/200?random=17",
    reseñas: []
  },
  {
    id: 18,
    nombre: "Silla Ergonómica",
    descripcion: "Soporte lumbar.",
    precio: 180,
    imagen: "https://picsum.photos/200/200?random=18",
    reseñas: []
  },
  {
    id: 19,
    nombre: "Cámara Seguridad",
    descripcion: "Visión nocturna.",
    precio: 78,
    imagen: "https://picsum.photos/200/200?random=19",
    reseñas: []
  },
  {
    id: 20,
    nombre: "Antivirus",
    descripcion: "Protección contra virus.",
    precio: 49.99,
    imagen: "https://picsum.photos/200/200?random=20",
    reseñas: []
  }
];

const catalogo = document.getElementById("catalogo");

productos.forEach(p => {

  const card = document.createElement("div");
  card.classList.add("producto");

  const img = document.createElement("img");
  img.src = p.imagen;

  const nombre = document.createElement("h2");
  nombre.textContent = p.nombre;

  const desc = document.createElement("p");
  desc.textContent = p.descripcion;

  const precio = document.createElement("p");
  precio.textContent = "$" + p.precio;
  precio.classList.add("precio");

  const btn = document.createElement("button");
  btn.textContent = "Agregar al carrito";
  btn.classList.add("carrito");

  btn.onclick = () => {
    btn.textContent = "Agregado";
    btn.disabled = true;
  };

  const toggle = document.createElement("button");
  toggle.textContent = "Ver reseñas";
  toggle.classList.add("toggle");

  const reseñasDiv = document.createElement("div");
  reseñasDiv.classList.add("reseñas");

  if (p.reseñas.length === 0) {
    reseñasDiv.textContent = "No hay reseñas";
  } else {
    p.reseñas.forEach(r => {
      const div = document.createElement("div");
      div.classList.add("reseña");
      div.textContent = `${r.usuario}: ${r.texto} (${r.fecha})`;
      reseñasDiv.appendChild(div);
    });
  }

  toggle.onclick = () => {
    reseñasDiv.style.display =
      reseñasDiv.style.display === "none" ? "block" : "none";
  };

  card.append(img, nombre, desc, precio, btn, toggle, reseñasDiv);
  catalogo.appendChild(card);

});