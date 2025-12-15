/***************************************************
 * CARRITO DE COMPRAS (BÁSICO)
 ***************************************************/

let cart = [];

const cartIcon = document.querySelector('.nav-cart a');
const addToCartButtons = document.querySelectorAll('.product-card button');

addToCartButtons.forEach((button, index) => {
  button.addEventListener('click', () => {
    const productCard = button.parentElement;
    const productName = productCard.querySelector('h3').innerText;

    cart.push({
      name: productName,
      quantity: 1
    });

    updateCartIcon();
    alert(productName + ' agregado al carrito 🛒');
  });
});

function updateCartIcon() {
  cartIcon.innerText = `🛒 (${cart.length})`;
}

/***************************************************
 * CARRUSEL AUTOMÁTICO
 ***************************************************/

const carouselContainer = document.querySelector('.carousel-container');
let currentIndex = 0;

function moveCarousel() {
  const images = carouselContainer.children;
  currentIndex = (currentIndex + 1) % images.length;
  carouselContainer.style.transform = `translateX(-${currentIndex * 100}%)`;
  carouselContainer.style.transition = 'transform 0.6s ease-in-out';
}

setInterval(moveCarousel, 3000);

/***************************************************
 * BUSCADOR DE PRODUCTOS
 ***************************************************/

const searchInput = document.querySelector('.nav-search input');

searchInput.addEventListener('keyup', () => {
  const searchValue = searchInput.value.toLowerCase();

  document.querySelectorAll('.product-card').forEach(card => {
    const productName = card.querySelector('h3').innerText.toLowerCase();
    card.style.display = productName.includes(searchValue) ? 'block' : 'none';
  });
});

/***************************************************
 * BOTÓN DE RESERVA
 ***************************************************/

const reserveButton = document.querySelector('.reservation button');

reserveButton.addEventListener('click', () => {
  alert('Gracias por tu interés 🙌\nUn asesor se pondrá en contacto contigo.');
});

/***************************************************
 * MENSAJE FOOTER (EJEMPLO)
 ***************************************************/

const year = new Date().getFullYear();
const footer = document.querySelector('footer');
footer.innerHTML += `<p style="text-align:center;margin-top:20px;">© ${year} Todos los derechos reservados</p>`;
