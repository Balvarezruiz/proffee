import { badges, labelDetails, products } from "./products.js";

const page = document.body.dataset.page;
const productSlug = document.body.dataset.product;
const rootPrefix = getRootPrefix();
const app = document.querySelector("#app");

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
  `;
  wireCartButtons();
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
      <button class="icon-button" type="button" aria-label="Carrito">
        <span class="cart-icon" aria-hidden="true"></span>
        <span class="cart-count">0</span>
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
        <p class="price">$9.500</p>
        <div class="actions">
          <button class="button primary cart-action" type="button">Agregar al carrito</button>
          <button class="button secondary cart-action" type="button">Comprar ahora</button>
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
      <a class="button secondary full" href="${href(`productos/${product.slug}/index.html`)}">Ver producto</a>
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

function wireCartButtons() {
  document.querySelectorAll(".cart-action").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelector(".cart-count").textContent = "1";
      button.textContent = "Agregado";
    });
  });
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
