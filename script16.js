const productsContainer = document.getElementById("productsContainer");
const cartCount = document.getElementById("cartCount");

const productModal = document.getElementById("productModal");
const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalPrice = document.getElementById("modalPrice");
const modalDesc = document.getElementById("modalDesc");
const modalAddCart = document.getElementById("modalAddCart");
const modalClose = document.querySelector(".close");

let cart = 0;

const products = [
  { title:"Wireless Headphones", price:59, img:"https://images.pexels.com/photos/3394665/pexels-photo-3394665.jpeg", desc:"High quality wireless headphones with great sound." },
  { title:"Smart Watch", price:120, img:"https://images.pexels.com/photos/277406/pexels-photo-277406.jpeg", desc:"Track your health and notifications in style." },
  { title:"Sneakers", price:80, img:"https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg", desc:"Comfortable and stylish sneakers for everyday use." },
  { title:"Backpack", price:40, img:"https://images.pexels.com/photos/4149070/pexels-photo-4149070.jpeg", desc:"Durable backpack with multiple compartments." },
  { title:"Camera", price:300, img:"https://images.pexels.com/photos/212372/pexels-photo-212372.jpeg", desc:"DSLR camera to capture stunning moments." },
  { title:"Sunglasses", price:25, img:"https://images.pexels.com/photos/46710/pexels-photo-46710.jpeg", desc:"Stylish sunglasses to protect your eyes." }
];

// Render products
function renderProducts(filter="") {
  productsContainer.innerHTML = "";
  products.filter(p => p.title.toLowerCase().includes(filter.toLowerCase()))
          .forEach(product => {
    const card = document.createElement("div");
    card.classList.add("product-card");
    card.innerHTML = `
      <img src="${product.img}" alt="${product.title}">
      <div class="product-info">
        <h3>${product.title}</h3>
        <p>$${product.price}</p>
        <button>View</button>
      </div>
    `;
    productsContainer.appendChild(card);

    // Open modal
    card.querySelector("button").addEventListener("click", () => {
      modalImg.src = product.img;
      modalTitle.textContent = product.title;
      modalPrice.textContent = `$${product.price}`;
      modalDesc.textContent = product.desc;
      productModal.style.display = "flex";

      modalAddCart.onclick = () => {
        cart++;
        cartCount.textContent = cart;
        productModal.style.display = "none";
      };
    });
  });
}

// Search functionality
document.getElementById("searchInput").addEventListener("input", e => {
  renderProducts(e.target.value);
});

// Close modal
modalClose.addEventListener("click", () => productModal.style.display="none");
window.addEventListener("click", e => { if(e.target == productModal) productModal.style.display="none"; });

renderProducts();
