let products = [];

async function server() {
  try {
    const res = await fetch(
      "https://690b34556ad3beba00f3e8cd.mockapi.io/shape"
    );
    products = await res.json();
    return products;
  } catch (error) {
    console.error("Ошибка при получении данных:", error);
    return [];
  }
}

function createModal() {
  if (document.querySelector(".modal-overlay")) return;

  const modal = document.createElement("div");
  modal.className = "modal-overlay";
  modal.innerHTML = `
        <div class="modal-content">
            <span class="closeBTN">&times;</span>
            <img class="cardImg" src="" alt="">
            <h2 class="nameCard"></h2>
            <p><strong>Category: </strong><span class="Category"></span></p>
            <p><strong>Ingredients: </strong><span class="Ingredients"></span></p>
            <p><strong>Price: </strong><span class="Price"></span></p>
        </div>
    `;
  document.body.appendChild(modal);

  modal.querySelector(".closeBTN").onclick = closeModal;
  modal.onclick = function (e) {
    if (e.target.className === closeBTN) closeModal();
  };
}

function closeModal() {
  const modal = document.querySelector(".modal-overlay");
  if (modal) modal.style.display = "none";
}

function openModal(productId) {
  const product = products.find((p) => p.id == productId);
  if (!product) return;

  const modal = document.querySelector(".modal-overlay");
  if (!modal) return;

  modal.querySelector(".nameCard").textContent =
    product.name || "Название не указано";
  modal.querySelector(".cardImg").src = product.img || "";
  modal.querySelector(".cardImg").alt = product.name || "";
  modal.querySelector(".Category").textContent =
    product.category || "Не указана";
  modal.querySelector(".Ingredients").textContent =
    product.ingredients || product.description || "Не указаны";
  modal.querySelector(".Price").textContent = product.price
    ? `${product.price}`
    : "Цена не указана";
  modal.style.display = "block";
}

function updateProductCards() {
  document.querySelectorAll(".container_menu_card").forEach((card, index) => {
    if (products[index]) {
      const product = products[index];
      const img = card.querySelector("img");
      const title = card.querySelector("h4");

      if (img) img.src = product.image || img.src;
      if (title) title.textContent = product.title || title.textContent;

      card.style.cursor = "pointer";
      card.onclick = () => openModal(product.id);
    }
  });
}
const search = document.querySelector("#search_SEO");
const texts = document.querySelectorAll("#SEO_text");
const button = document.querySelector(".SEO_button");
const input = document.querySelector("#SEO");
const price = document.querySelectorAll("#sale_SEO");

const checkbox = document.querySelector("#checkbox");

function productFilter() {
  const url = new URL("https://690b34556ad3beba00f3e8cd.mockapi.io/shape");
  url.searchParams.delete("price");
  url.searchParams.delete("name");
  url.searchParams.delete("search");
  url.searchParams.delete("checkbox");
  if (input.value.trim()) {
    url.searchParams.append("search", input.value.toLowerCase());
  }
  if (search.value.trim()) {
    url.searchParams.append("price", search.value);
  }

  fetch(url, {
    method: "GET",
    headers: { "content-type": "application/json" },
  })
    .then((res) => {
      if (res.ok) {
        return res.json();
      }
    })
    .then((data) => {
        console.log("Данные с сервера:", data);
    });
}

button.addEventListener("click", (e) => {
    e.preventDefault();
    const searchValue = input.value.toLowerCase().trim();
    
    texts.forEach(text => {
        const isVisible = searchValue === "" || 
                         text.textContent.toLowerCase().includes(searchValue);
        text.parentElement.style.display = isVisible ? "block" : "none";
        productFilter();
    });
    
});

search.addEventListener("input", (e) => {
    e.preventDefault();
    const searchValue = search.value.trim();
    
    price.forEach(text => {
        const isVisible = searchValue === "" || 
                         text.textContent.includes(searchValue);
        text.parentElement.parentElement.style.display = isVisible ? "block" : "none";
        productFilter();
    });
    
});
async function init() {
  await server();
  productFilter();
  createModal();
  updateProductCards();
}

document.addEventListener("DOMContentLoaded", init);
