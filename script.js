/* Nube de Hilo · script de la página */

// Número de WhatsApp con código de país, sin "+" ni espacios (ej. "51987654321")
const WHATSAPP = "51999999999";

// --- Menú hamburguesa (celular) ---
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function cerrarMenu() {
    navLinks.classList.remove("active");
    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menú");
}

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const abierto = navLinks.classList.toggle("active");
        menuToggle.textContent = abierto ? "✕" : "☰";
        menuToggle.setAttribute("aria-expanded", String(abierto));
        menuToggle.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
    });
    navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", cerrarMenu));
}

// --- WhatsApp con el llavero elegido ---
const botonWhatsapp = document.getElementById("botonWhatsapp");

function enlaceWhatsapp(producto) {
    const texto = producto
        ? `¡Hola Nube de Hilo! Quiero pedir el ${producto} ♡`
        : "¡Hola Nube de Hilo! Quiero hacer un pedido ♡";
    return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
}

if (botonWhatsapp) {
    botonWhatsapp.href = enlaceWhatsapp();
    document.querySelectorAll("[data-producto]").forEach((boton) => {
        boton.addEventListener("click", () => {
            const producto = boton.dataset.producto;
            botonWhatsapp.href = enlaceWhatsapp(producto);
            botonWhatsapp.textContent = `Pedir ${producto} por WhatsApp`;
            document.getElementById("contactoTexto").textContent =
                `¡Buena elección! Escríbenos para pedir tu ${producto} y elegir los colores.`;
        });
    });
}

// --- Aparición suave al bajar ---
const aparecer = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => {
        if (e.isIntersecting) {
            e.target.classList.add("visible");
            aparecer.unobserve(e.target);
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll(".feature-card, .product-card, .mv-card, .value-item, .story-box").forEach((el, i) => {
    el.classList.add("aparece");
    el.style.transitionDelay = (i % 3) * 90 + "ms";
    aparecer.observe(el);
});
