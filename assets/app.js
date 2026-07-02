import { badges, labelDetails, products } from "./products.js";

const page = document.body.dataset.page;
const productSlug = document.body.dataset.product;
const rootPrefix = getRootPrefix();
const app = document.querySelector("#app");
const CART_STORAGE_KEY = "proffee-cart";
const DEFAULT_PRODUCT_PRICE = 9500;
const priceFormatter = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
  maximumFractionDigits: 0,
});

function getRootPrefix() {
  const depth = location.pathname.split("/").filter(Boolean);
  if (depth.includes("latte") || depth.includes("vainilla") || depth.includes("caramelo")) return "../../";
  if (depth.includes("productos") || depth.includes("nosotros") || depth.includes("donde-comprar")) return "../";
  return "./";
}

function href(path) {
  return `${rootPrefix}${path}`;
}

function layout(content) {
  app.innerHTML = `
    ${Header()}
    <main>${content}</main>
    ${Footer()}
    ${CartDrawer()}
  `;
  wireCart();
  wireFlipButtons();
}

function LogoLink(extraClass = "") {
  return `
    <a class="brand ${extraClass}" href="${href("index.html")}" aria-label="Ir a la home">
      <img src="${href("assets/logo-proffee-transparent.png")}" alt="Proffee" />
    </a>
  `;
}

function Header() {
  return `
    <header class="site-header">
      ${LogoLink()}
      <nav class="nav" aria-label="Navegación principal">
        <a href="${href("productos/index.html")}">Nuestros productos</a>
        <a href="${href("donde-comprar/index.html")}">Dónde comprar</a>
        <a href="${href("nosotros/index.html")}">Sobre nosotros</a>
      </nav>
      <button class="icon-button" type="button" aria-label="Abrir carrito" data-cart-open>
        <span class="cart-icon" aria-hidden="true"></span>
        <span class="cart-count" aria-live="polite">0</span>
      </button>
    </header>
  `;
}

function Footer() {
  return `
    <footer class="footer">
      <div>
        ${LogoLink("footer-brand")}
        <p>Bebidas listas para tomar con café y proteínas.</p>
      </div>
      <div>
        <h3>Productos</h3>
        ${products.map((product) => `<a href="${href(`productos/${product.slug}/index.html`)}">${product.name}</a>`).join("")}
      </div>
      <div>
        <h3>Navegación</h3>
        <a href="${href("productos/index.html")}">Nuestros productos</a>
        <a href="${href("donde-comprar/index.html")}">Dónde comprar</a>
        <a href="${href("nosotros/index.html")}">Sobre nosotros</a>
      </div>
      <div>
        <h3>Contacto</h3>
        <a href="mailto:hola@proffee.com.ar">hola@proffee.com.ar</a>
        <a href="#">Instagram</a>
        <a href="#">TikTok</a>
        <span>Argentina</span>
      </div>
    </footer>
  `;
}

function HomePage() {
  layout(`
    <section class="hero">
      <div class="hero-copy">
        <p class="eyebrow">Más cerca de tu mejor versión.</p>
        <h1>CAFÉ + PROTEÍNA: LISTO PARA TOMAR.</h1>
        <p class="lead">Proffee combina café y proteínas en una bebida lista para tomar, práctica, rica y pensada para acompañarte en tu rutina.</p>
        <div class="quick-benefits">
          <span>20 g proteína</span>
          <span>95 mg cafeína</span>
          <span>300 ml</span>
        </div>
        <div class="actions">
          <a class="button primary" href="${href("productos/index.html")}">Comprar ahora</a>
          <a class="button secondary" href="${href("productos/index.html")}">Conocé la línea</a>
        </div>
        <p class="microcopy">Disponible en latte, latte vainilla y latte caramelo.</p>
      </div>
      <div class="hero-visual product-photo hero-product-photo">
        <img src="${href("assets/frente-web.png")}" alt="Botellas de Proffee latte, vainilla y caramelo" />
      </div>
    </section>

    <section class="intro split-section">
      <div>
        <p class="eyebrow">Qué es Proffee</p>
        <h2>Más que un café. Más que una proteína.</h2>
      </div>
      <p>Proffee nace para resolver una necesidad concreta: transformar el café de todos los días en una opción más completa, práctica y funcional. Combina el sabor y la energía del café con el aporte de proteínas, en un formato listo para tomar.</p>
    </section>

    <section class="section">
      <div class="section-heading">
        <p class="eyebrow">Beneficios</p>
        <h2>¿Por qué Proffee?</h2>
      </div>
      <div class="benefit-grid">
        ${BenefitCard("01", "Energía y foco", "El aporte de cafeína del café ayuda a activarte y acompañar tu rutina.")}
        ${BenefitCard("02", "Aporte de proteína", "Cada botella suma proteínas para complementar tu alimentación diaria.")}
        ${BenefitCard("03", "Practicidad real", "Sin preparación, sin batidor, sin esperar. Abrís y tomás.")}
        ${BenefitCard("04", "Sabor que da ganas de repetir", "Una propuesta pensada para que lo funcional también sea rico.")}
      </div>
    </section>

    <section class="section line-section">
      <div class="section-heading">
        <p class="eyebrow">Línea Proffee</p>
        <h2>Conocé la línea</h2>
        <p>Tres formas de acompañar tu rutina con café + proteínas.</p>
      </div>
      ${ProductGrid()}
    </section>

    ${CTASection()}
  `);
}

function ProductsPage() {
  layout(`
    <section class="page-hero compact">
      <p class="eyebrow">Catálogo</p>
      <h1>Nuestros productos</h1>
      <p>Conocé la línea de Proffee y elegí la opción que mejor se adapta a tu rutina.</p>
    </section>
    <section class="section">${ProductGrid()}</section>
    ${CTASection("Una rutina más práctica empieza con una botella.", "Explorá los sabores y elegí tu próximo café.")}
  `);
}

function ProductPage() {
  const product = products.find((item) => item.slug === productSlug) || products[0];
  layout(`
    <section class="product-detail">
      <div class="product-showcase">
        ${ProductPhoto(product, "detail")}
      </div>
      <div class="product-info">
        <p class="eyebrow">${product.flavor}</p>
        <h1>${product.name}</h1>
        <p class="subtitle">${product.subtitle}</p>
        <div class="badges">${badges.map((badge) => `<span>${badge}</span>`).join("")}</div>
        <p>${product.short}</p>
        <p class="price">${formatPrice(getProductPrice(product))}</p>
        <div class="actions">
          <button class="button primary cart-action" type="button" data-product-slug="${product.slug}">Agregar al carrito</button>
          <button class="button secondary cart-action" type="button" data-product-slug="${product.slug}" data-cart-open-after="true">Comprar ahora</button>
        </div>
      </div>
    </section>
    <section class="product-sections">
      <article>
        <h2>Descripción</h2>
        <p>${product.long}</p>
      </article>
      <article>
        <h2>¿Por qué elegir Proffee?</h2>
        <ul class="check-list">
          <li>Aporta 20 g de proteína</li>
          <li>Contiene 95 mg de cafeína</li>
          <li>Está lista para tomar</li>
          <li>Es una forma práctica de sumar proteínas sin resignar el ritual del café</li>
        </ul>
      </article>
      <article>
        <h2>Información nutricional</h2>
        <p class="table-note">${labelDetails.serving}. %VD basado en una dieta de 2000 kcal u 8400 kJ.</p>
        ${NutritionTable(product)}
      </article>
      <article class="label-info">
        <div><strong>Ingredientes</strong><span>${product.ingredients}</span></div>
        <div><strong>Alérgenos</strong><span>${labelDetails.allergens}</span></div>
        <div><strong>Conservación</strong><span>${labelDetails.conservation}</span></div>
        <div><strong>Advertencias</strong><span>${labelDetails.warnings.join(" ")}</span></div>
        <div><strong>Contenido neto</strong><span>${labelDetails.netContent}</span></div>
      </article>
    </section>
  `);
}

function AboutPage() {
  layout(`
    <section class="page-hero compact">
      <p class="eyebrow">Marca</p>
      <h1>Nosotros</h1>
      <p>Una marca creada para acompañar rutinas reales con una propuesta práctica, rica y funcional.</p>
    </section>
    <section class="story-grid">
      ${StoryBlock("Quiénes somos", "En Proffee creemos que el bienestar no tiene por qué sentirse lejano, rígido o difícil de sostener. Creamos una bebida que combina café y proteínas para acompañar rutinas reales: días con poco tiempo, agendas intensas y personas que quieren sentirse bien sin resignar practicidad ni disfrute.")}
      ${StoryBlock("Nuestra misión", "Desarrollar productos funcionales, prácticos y ricos que ayuden a integrar pequeños hábitos de bienestar en la vida cotidiana, acompañando a las personas con opciones que sumen valor real a su rutina.")}
      ${StoryBlock("Nuestra filosofía", "Creemos en el progreso cotidiano. En las pequeñas decisiones que, sostenidas en el tiempo, pueden generar un cambio positivo. Proffee acompaña, simplifica y acerca una forma más realista de cuidarse.")}
    </section>
    ${CTASection()}
  `);
}

function WherePage() {
  layout(`
    <section class="page-hero compact">
      <p class="eyebrow">Disponibilidad</p>
      <h1>Dónde comprar</h1>
      <p>Encontrá Proffee a través de nuestra tienda online y en puntos de venta seleccionados.</p>
    </section>
    <section class="where-grid">
      <article class="where-card">
        <span class="where-icon">01</span>
        <h2>Tienda online</h2>
        <p>Comprá desde la web y recibí Proffee donde estés.</p>
        <a class="button primary" href="${href("productos/index.html")}">Ver productos</a>
      </article>
      <article class="where-card">
        <span class="where-icon">02</span>
        <h2>Puntos de venta</h2>
        <p>Próximamente disponible en dietéticas, tiendas seleccionadas y espacios de consumo cotidiano.</p>
        <button class="button secondary" type="button">Próximamente</button>
      </article>
    </section>
  `);
}

function BenefitCard(number, title, text) {
  return `<article class="benefit-card"><span>${number}</span><h3>${title}</h3><p>${text}</p></article>`;
}

function ProductGrid() {
  return `<div class="product-grid">${products.map(ProductCard).join("")}</div>`;
}

function ProductCard(product) {
  return `
    <article class="product-card">
      <div class="product-art">${ProductPhoto(product, "card")}</div>
      <div>
        <h3>${product.name}</h3>
        <p>${product.short}</p>
      </div>
      <div class="badges compact-badges">${badges.slice(0, 3).map((badge) => `<span>${badge}</span>`).join("")}</div>
      <div class="product-card-actions">
        <button class="button primary full cart-action" type="button" data-product-slug="${product.slug}">Agregar</button>
        <a class="button secondary full" href="${href(`productos/${product.slug}/index.html`)}">Ver producto</a>
      </div>
    </article>
  `;
}

function ProductPhoto(product, size) {
  const label = size === "detail" ? "Producto en detalle" : "Vista del producto";

  return `
    <figure class="product-flip product-photo-${size} photo-${product.slug}" data-view="front">
      <div class="flip-stage" aria-label="${label}: ${product.name}">
        <img class="product-side product-front" src="${href(product.images.front)}" alt="${product.name} - frente" />
        <img class="product-side product-back" src="${href(product.images.back)}" alt="${product.name} - dorso" />
      </div>
      <button class="flip-toggle" type="button" aria-label="Ver dorso de ${product.name}">
        <span class="flip-front-label">Ver dorso</span>
        <span class="flip-back-label">Ver frente</span>
      </button>
    </figure>
  `;
}

function NutritionTable(product) {
  return `
    <div class="table-wrap">
      <table>
        <thead><tr><th>Dato</th><th>Por botella</th><th>%VD (*)</th></tr></thead>
        <tbody>
          ${product.nutrition.map(([label, amount, daily]) => `<tr><td>${label}</td><td>${amount}</td><td>${daily}</td></tr>`).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function StoryBlock(title, text) {
  return `<article class="story-block"><h2>${title}</h2><p>${text}</p></article>`;
}

function CTASection(
  title = "Más cerca de tu mejor versión",
  text = "No creemos en la perfección ni en los cambios extremos. Creemos en pequeñas decisiones que, repetidas en el tiempo, te acercan a sentirte mejor."
) {
  return `
    <section class="cta-section">
      <div>
        <p class="eyebrow">Proffee</p>
        <h2>${title}</h2>
        <p>${text}</p>
      </div>
      <a class="button primary" href="${href("nosotros/index.html")}">Conocé más sobre nosotros</a>
    </section>
  `;
}

function CartDrawer() {
  return `
    <div class="cart-backdrop" data-cart-close aria-hidden="true"></div>
    <aside class="cart-drawer" data-cart-drawer aria-hidden="true" aria-labelledby="cart-title">
      <div class="cart-drawer-header">
        <div>
          <p class="eyebrow">Tu compra</p>
          <h2 id="cart-title">Carrito</h2>
        </div>
        <button class="cart-close" type="button" aria-label="Cerrar carrito" data-cart-close>×</button>
      </div>
      <div class="cart-items" data-cart-items></div>
      <div class="cart-summary">
        <div class="cart-total">
          <span>Total estimado</span>
          <strong data-cart-total>${formatPrice(0)}</strong>
        </div>
        <p class="cart-note">El carrito queda guardado en este navegador para que puedas retomarlo cuando quieras.</p>
        <a class="button primary full" href="mailto:hola@proffee.com.ar" data-cart-checkout>Finalizar pedido</a>
        <button class="button secondary full cart-clear" type="button" data-cart-clear>Vaciar carrito</button>
      </div>
    </aside>
  `;
}

function wireCart() {
  renderCart();

  document.querySelectorAll("[data-cart-open]").forEach((button) => {
    button.addEventListener("click", openCart);
  });

  document.querySelectorAll("[data-cart-close]").forEach((button) => {
    button.addEventListener("click", closeCart);
  });

  document.querySelectorAll(".cart-action").forEach((button) => {
    button.addEventListener("click", () => {
      const slug = button.dataset.productSlug || productSlug;
      if (!slug) return;

      addToCart(slug);
      flashCartButton(button);

      if (button.dataset.cartOpenAfter === "true") {
        openCart();
      }
    });
  });

  const drawer = document.querySelector("[data-cart-drawer]");
  drawer?.addEventListener("click", (event) => {
    const control = event.target.closest("[data-cart-quantity], [data-cart-remove]");
    if (!control) return;

    const slug = control.dataset.slug;
    if (!slug) return;

    if (control.dataset.cartRemove === "true") {
      removeFromCart(slug);
      return;
    }

    const delta = Number(control.dataset.cartQuantity || 0);
    changeCartQuantity(slug, delta);
  });

  document.querySelector("[data-cart-clear]")?.addEventListener("click", () => {
    saveCart({});
    renderCart();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && document.body.classList.contains("cart-open")) {
      closeCart();
    }
  });
}

function openCart() {
  document.body.classList.add("cart-open");
  document.querySelector("[data-cart-drawer]")?.setAttribute("aria-hidden", "false");
  document.querySelector("[data-cart-open]")?.setAttribute("aria-expanded", "true");
}

function closeCart() {
  document.body.classList.remove("cart-open");
  document.querySelector("[data-cart-drawer]")?.setAttribute("aria-hidden", "true");
  document.querySelector("[data-cart-open]")?.setAttribute("aria-expanded", "false");
}

function readCart() {
  try {
    const stored = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "{}");
    return Object.fromEntries(
      Object.entries(stored)
        .filter(([slug, quantity]) => products.some((product) => product.slug === slug) && Number(quantity) > 0)
        .map(([slug, quantity]) => [slug, Math.max(1, Math.floor(Number(quantity)))])
    );
  } catch {
    return {};
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
}

function addToCart(slug) {
  const cart = readCart();
  cart[slug] = (cart[slug] || 0) + 1;
  saveCart(cart);
  renderCart();
}

function changeCartQuantity(slug, delta) {
  const cart = readCart();
  const nextQuantity = (cart[slug] || 0) + delta;

  if (nextQuantity <= 0) {
    delete cart[slug];
  } else {
    cart[slug] = nextQuantity;
  }

  saveCart(cart);
  renderCart();
}

function removeFromCart(slug) {
  const cart = readCart();
  delete cart[slug];
  saveCart(cart);
  renderCart();
}

function renderCart() {
  const cart = readCart();
  const items = getCartItems(cart);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const total = items.reduce((sum, item) => sum + getProductPrice(item.product) * item.quantity, 0);

  document.querySelectorAll(".cart-count").forEach((counter) => {
    counter.textContent = String(totalItems);
    counter.toggleAttribute("hidden", totalItems === 0);
  });

  const itemsRoot = document.querySelector("[data-cart-items]");
  if (itemsRoot) {
    itemsRoot.innerHTML = items.length
      ? items.map(CartItem).join("")
      : `<div class="cart-empty"><h3>Tu carrito está vacío</h3><p>Agregá tu sabor favorito y lo dejamos guardado para cuando vuelvas.</p></div>`;
  }

  const totalRoot = document.querySelector("[data-cart-total]");
  if (totalRoot) totalRoot.textContent = formatPrice(total);

  const checkout = document.querySelector("[data-cart-checkout]");
  if (checkout) {
    checkout.classList.toggle("is-disabled", items.length === 0);
    checkout.setAttribute("aria-disabled", String(items.length === 0));
    checkout.href = items.length ? buildCheckoutHref(items, total) : "mailto:hola@proffee.com.ar";
  }
}

function CartItem({ product, quantity }) {
  const itemTotal = getProductPrice(product) * quantity;

  return `
    <article class="cart-item">
      <img src="${href(product.images.front)}" alt="${product.name}" />
      <div class="cart-item-copy">
        <h3>${product.name}</h3>
        <span>${formatPrice(getProductPrice(product))} c/u</span>
        <div class="cart-quantity" aria-label="Cantidad de ${product.name}">
          <button type="button" data-cart-quantity="-1" data-slug="${product.slug}" aria-label="Restar ${product.name}">−</button>
          <strong>${quantity}</strong>
          <button type="button" data-cart-quantity="1" data-slug="${product.slug}" aria-label="Sumar ${product.name}">+</button>
        </div>
      </div>
      <div class="cart-item-side">
        <strong>${formatPrice(itemTotal)}</strong>
        <button type="button" data-cart-remove="true" data-slug="${product.slug}">Quitar</button>
      </div>
    </article>
  `;
}

function getCartItems(cart) {
  return products
    .filter((product) => cart[product.slug])
    .map((product) => ({ product, quantity: cart[product.slug] }));
}

function getProductPrice(product) {
  return product.price || DEFAULT_PRODUCT_PRICE;
}

function formatPrice(value) {
  return priceFormatter.format(value).replace(/\s/g, " ");
}

function buildCheckoutHref(items, total) {
  const detail = items.map(({ product, quantity }) => `- ${quantity} x ${product.name}`).join("\n");
  const body = `Hola, quiero hacer un pedido de Proffee:\n\n${detail}\n\nTotal estimado: ${formatPrice(total)}\n\nGracias.`;
  return `mailto:hola@proffee.com.ar?subject=${encodeURIComponent("Pedido Proffee")}&body=${encodeURIComponent(body)}`;
}

function flashCartButton(button) {
  const originalLabel = button.dataset.originalLabel || button.textContent;
  button.dataset.originalLabel = originalLabel;
  button.textContent = "Agregado";
  button.disabled = true;

  window.setTimeout(() => {
    button.textContent = originalLabel;
    button.disabled = false;
  }, 900);
}

function wireFlipButtons() {
  document.querySelectorAll(".product-flip").forEach((flip) => {
    const button = flip.querySelector(".flip-toggle");
    if (!button) return;

    button.addEventListener("click", () => {
      const isFlipped = flip.classList.toggle("is-flipped");
      flip.dataset.view = isFlipped ? "back" : "front";
      const productName = flip.querySelector(".product-front")?.alt.replace(" - frente", "") || "producto";
      button.setAttribute("aria-label", isFlipped ? `Ver frente de ${productName}` : `Ver dorso de ${productName}`);
    });
  });
}

const routes = {
  home: HomePage,
  products: ProductsPage,
  product: ProductPage,
  about: AboutPage,
  where: WherePage,
};

(routes[page] || HomePage)();
