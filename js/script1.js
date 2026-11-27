// --- Carrito ---
let cartCount = 0;
const cartBadge = document.getElementById("cart-count");

// Recuperar carrito guardado
let carrito = JSON.parse(localStorage.getItem("carrito")) || [
  { producto: "Manga Naruto", precio: 150, cantidad: 2 },
  { producto: "Manga One Piece", precio: 180, cantidad: 1 }
];
cartCount = carrito.length;
if (cartBadge) cartBadge.textContent = cartCount;

// Escucha todos los botones "Añadir al carrito"
document.querySelectorAll(".add-to-cart").forEach(button => {
  button.addEventListener("click", () => {
    const productName = button.getAttribute("data-product") || "Producto";
    const precio = parseInt(button.getAttribute("data-precio")) || 100;
    // si ya existe, aumenta cantidad
    let existente = carrito.find(p => p.producto === productName);
    if (existente) {
      existente.cantidad++;
    } else {
      carrito.push({ producto: productName, precio: precio, cantidad: 1 });
    }
    localStorage.setItem("carrito", JSON.stringify(carrito));
    cartCount = carrito.length;
    cartBadge.textContent = cartCount;
    alert("Producto añadido al carrito 🛒");
    renderCarrito();
  });
});

// --- Validación de formulario ---
function validarFormulario() {
  let nombre = document.getElementById("nombre").value;
  let email = document.getElementById("email").value;
  let mensaje = document.getElementById("mensaje").value;

  if (nombre.length < 3) {
    alert("El nombre debe tener al menos 3 caracteres");
    return false;
  }
  if (!email.includes("@")) {
    alert("Correo inválido");
    return false;
  }
  if (mensaje.length < 10) {
    alert("El mensaje debe ser más largo");
    return false;
  }
  alert("Formulario enviado correctamente ✅");
  return true;
}

// --- Render del carrito ---
function renderCarrito() {
  const tbody = document.getElementById("cart-items");
  if (!tbody) return;
  tbody.innerHTML = "";

  // Calcular total general
  let totalGeneral = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);

  carrito.forEach((item, index) => {
    let subtotal = item.precio * item.cantidad;
    let porcentaje = totalGeneral > 0 ? ((subtotal / totalGeneral) * 100).toFixed(1) : 0;

    let fila = `
      <tr>
        <td>${item.producto}</td>
        <td>$${item.precio} MXN</td>
        <td>${item.cantidad}</td>
        <td>$${subtotal} MXN</td>
        <td>
          <div class="progress" style="height: 20px;">
            <div class="progress-bar bg-success" role="progressbar" 
                 style="width: ${porcentaje}%;" 
                 aria-valuenow="${porcentaje}" aria-valuemin="0" aria-valuemax="100">
              ${porcentaje}%
            </div>
          </div>
        </td>
        <td><button class="btn btn-danger btn-sm" onclick="eliminarProducto(${index})">Eliminar</button></td>
      </tr>
    `;
    tbody.innerHTML += fila;
  });

  // Actualizar total general
  const totalSpan = document.getElementById("cart-total");
  if (totalSpan) totalSpan.textContent = `$${totalGeneral} MXN`;
}

// --- Eliminar producto ---
function eliminarProducto(index) {
  carrito.splice(index, 1);
  localStorage.setItem("carrito", JSON.stringify(carrito));
  cartCount = carrito.length;
  if (cartBadge) cartBadge.textContent = cartCount;
  renderCarrito();
}

// Llamar al render para mostrar datos iniciales
renderCarrito();

