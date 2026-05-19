import products from './products.js';

const Data = document.getElementsByClassName("Data_container")[0];

// Load from localStorage or fallback to an empty array
const productList = JSON.parse(localStorage.getItem("products")) || products;
const WishList = JSON.parse(localStorage.getItem("wishlist")) || [];
let CartList = JSON.parse(localStorage.getItem("Add to cart")) || [];
let BuyList = JSON.parse(localStorage.getItem("Buy List")) || []; // ✅ Added missing BuyList

function readerProducts(WishList) {
  Data.innerHTML = "";

  if (WishList.length === 0) {
    Data.innerHTML = `<p class="data_wishlist">NO DATA FOUND</p>`;
}

  for (let i = 0; i < WishList.length; i++) {
    const product = WishList[i];

    const main_container = document.createElement("div");
    main_container.classList.add("Shoe_container");

    // ---------- Image container ----------
    const img_container = document.createElement("div");
    img_container.classList.add("img_container");

    const image = document.createElement("img");
    image.classList.add("img");
    image.src = product.img;
    image.alt = product.alt || "shoe image";

    // ---------- Wishlist Heart ----------
    const Heart = document.createElement("span");
    Heart.classList.add("Heart");
    Heart.setAttribute("Heart-id", product.id);

    const isLiked = WishList.some(p => p.id === product.id);

    Heart.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" 
           width="18" height="18" 
           fill="${isLiked ? 'red' : 'currentColor'}"
           class="bi bi-heart Heart_icon"
           viewBox="0 0 16 16"
           Heart-id="${product.id}">
        <path Heart-id="${product.id}" d="m8 2.748-.717-.737C5.6.281 2.514.878 
        1.4 3.053c-.523 1.023-.641 2.5.314 
        4.385.92 1.815 2.834 3.989 6.286 
        6.357 3.452-2.368 5.365-4.542 
        6.286-6.357.955-1.886.838-3.362.314-4.385
        C13.486.878 10.4.28 8.717 2.01zM8 
        15C-7.333 4.868 3.279-3.04 7.824 
        1.143q.09.083.176.171a3 3 0 0 1 
        .176-.17C12.72-3.042 23.333 4.867 8 15"/>
      </svg>`;

    img_container.appendChild(image);
    img_container.appendChild(Heart);
    main_container.appendChild(img_container);

    // ---------- Data container ----------
    const data_container = document.createElement("div");
    data_container.classList.add("data_container");

    const Brand = document.createElement("h1");
    Brand.classList.add("Brand");
    Brand.textContent = product.company;

    const Type = document.createElement("p");
    Type.classList.add("Type");
    Type.textContent = product.type;

    const Amount = document.createElement("p");
    Amount.classList.add("Amount");
    Amount.innerHTML = `
      Rs.${product.amount}<br>
      <span class="old_Amount">Rs.${product.old}</span>
      <span class="Discount">(${product.offer} off)</span>
    `;

    // ---------- Rating ----------
    const Rating = document.createElement("p");
    Rating.classList.add("rating");
    Rating.textContent = `${product.rating} `;

    const rate = parseFloat(product.rating);
    const fullStars = Math.floor(rate);
    const star_full = `
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" 
      fill="currentColor" class="svg_star" viewBox="0 0 16 16">
        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592
        l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95
        l4.898-.696L7.538.792c.197-.39.73-.39.927 
        0l2.184 4.327 4.898.696c.441.062.612.636.282.95
        l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592
        L8 13.187l-4.389 2.256z"/>
      </svg>`;

    for (let j = 0; j < fullStars; j++) {
      Rating.insertAdjacentHTML("beforeend", star_full);
    }

    data_container.appendChild(Brand);
    data_container.appendChild(Type);
    data_container.appendChild(Amount);
    data_container.appendChild(Rating);
    main_container.appendChild(data_container);

    // ---------- Buttons container ----------
    const Add_to_card_container = document.createElement("div");
    Add_to_card_container.classList.add("Add_to_card_container");

    // --- Add to Cart Button ---
    const addToCartBtn = document.createElement("button");
    addToCartBtn.setAttribute("cart-id", product.id);
    addToCartBtn.classList.add("Add_to_cart");

    const isInCart = CartList.some(p => p.id === product.id);
    addToCartBtn.innerHTML = `
   <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-cart2" viewBox="0 0 16 16">
  <path d="M0 2.5A.5.5 0 0 1 .5 2H2a.5.5 0 0 1 .485.379L2.89 4H14.5a.5.5 0 0 1 .485.621l-1.5 6A.5.5 0 0 1 13 11H4a.5.5 0 0 1-.485-.379L1.61 3H.5a.5.5 0 0 1-.5-.5M3.14 5l1.25 5h8.22l1.25-5zM5 13a1 1 0 1 0 0 2 1 1 0 0 0 0-2m-2 1a2 2 0 1 1 4 0 2 2 0 0 1-4 0m9-1a1 1 0 1 0 0 2 1 1 0 0 0 0-2m-2 1a2 2 0 1 1 4 0 2 2 0 0 1-4 0"/>
</svg>${isInCart ? "REMOVE FROM CART" : "ADD TO CART"}
    `;

    // --- Buy Button ---
    const BUY = document.createElement("a");
    BUY.href = "Buy.html";
    BUY.classList.add("BUY");
    BUY.setAttribute("Buy-id", product.id);

    BUY.innerHTML = `
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" 
  fill="currentColor" class="bi bi-cart-check" viewBox="0 0 16 16">
    <path d="M11.354 6.354a.5.5 0 0 0-.708-.708L8 8.293 
    6.854 7.146a.5.5 0 1 0-.708.708l1.5 1.5a.5.5 
    0 0 0 .708 0z"/>
    <path d="M.5 1a.5.5 0 0 0 0 1h1.11l.401 
    1.607 1.498 7.985A.5.5 0 0 0 4 12h1a2 2 
    0 1 0 0 4 2 2 0 0 0 0-4h7a2 2 
    0 1 0 0 4 2 2 0 0 0 0-4h1a.5.5 
    0 0 0 .491-.408l1.5-8A.5.5 
    0 0 0 14.5 3H2.89l-.405-1.621A.5.5 
    0 0 0 2 1zm3.915 10L3.102 4h10.796l-1.313 7zM6 
    14a1 1 0 1 1-2 0 1 1 0 0 1 2 
    0m7 0a1 1 0 1 1-2 0 1 1 0 0 
    1 2 0"/>
  </svg>
  BUY
`;

    Add_to_card_container.appendChild(addToCartBtn);
    Add_to_card_container.appendChild(BUY);
    main_container.appendChild(Add_to_card_container);
    Data.appendChild(main_container);
  }
}

readerProducts(WishList);
calculateBill();

// =========================
// SEARCH FUNCTIONALITY
// =========================
const Main_heading_search = document.getElementsByClassName("Main_heading_search")[0];
Main_heading_search.addEventListener("input", (e) => {
  const search_value = e.target.value.toLowerCase();
  const search_results = [];

  for (let i = 0; i < WishList.length; i++) {
    const company = WishList[i].company.toLowerCase();
    const amountStr = String(WishList[i].amount);

    if (company.includes(search_value) || amountStr.includes(search_value)) {
      search_results.push(WishList[i]);
    }
  }

  readerProducts(search_results);
  calculateBill();
});

// =========================
// WISHLIST REMOVE (HEART)
// =========================
document.addEventListener("click", (e) => {
  const heartElement = e.target.closest(".Heart");
  if (heartElement) {
    const heartId = heartElement.getAttribute("Heart-id");

    const product = products.find(p => p.id == heartId);
    if (!product) return;

    const index = WishList.findIndex(p => p.id == product.id);
    WishList.splice(index, 1);

    localStorage.setItem("wishlist", JSON.stringify(WishList));
    
    readerProducts(WishList);
    calculateBill();
  }
});

// =========================
// DELETE ALL WISHLIST ITEMS
// =========================
const Delete = document.querySelector(".Delete");
if (Delete) {
  Delete.addEventListener("click", () => {
    WishList.length = 0;
    localStorage.setItem("wishlist", JSON.stringify(WishList));
    readerProducts(WishList);
    calculateBill();
  });
}

// =========================
// ADD/REMOVE FROM CART
// =========================
document.addEventListener("click", (e) => {
  const cartElement = e.target.closest(".Add_to_cart");
  if (!cartElement) return;

  const cartId = cartElement.getAttribute("cart-id");
  const product = products.find(p => p.id == cartId);
  if (!product) return;

  const index = CartList.findIndex(p => p.id == product.id);

  if (index === -1) {
    CartList.push(product);
    cartElement.innerHTML = `
     <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-cart2" viewBox="0 0 16 16">
  <path d="M0 2.5A.5.5 0 0 1 .5 2H2a.5.5 0 0 1 .485.379L2.89 4H14.5a.5.5 0 0 1 .485.621l-1.5 6A.5.5 0 0 1 13 11H4a.5.5 0 0 1-.485-.379L1.61 3H.5a.5.5 0 0 1-.5-.5M3.14 5l1.25 5h8.22l1.25-5zM5 13a1 1 0 1 0 0 2 1 1 0 0 0 0-2m-2 1a2 2 0 1 1 4 0 2 2 0 0 1-4 0m9-1a1 1 0 1 0 0 2 1 1 0 0 0 0-2m-2 1a2 2 0 1 1 4 0 2 2 0 0 1-4 0"/>
</svg> REMOVE FROM CART
    `;
  } else {
    CartList.splice(index, 1);
    cartElement.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-cart2" viewBox="0 0 16 16">
  <path d="M0 2.5A.5.5 0 0 1 .5 2H2a.5.5 0 0 1 .485.379L2.89 4H14.5a.5.5 0 0 1 .485.621l-1.5 6A.5.5 0 0 1 13 11H4a.5.5 0 0 1-.485-.379L1.61 3H.5a.5.5 0 0 1-.5-.5M3.14 5l1.25 5h8.22l1.25-5zM5 13a1 1 0 1 0 0 2 1 1 0 0 0 0-2m-2 1a2 2 0 1 1 4 0 2 2 0 0 1-4 0m9-1a1 1 0 1 0 0 2 1 1 0 0 0 0-2m-2 1a2 2 0 1 1 4 0 2 2 0 0 1-4 0"/>
</svg> ADD TO CART
    `;
  }

  localStorage.setItem("Add to cart", JSON.stringify(CartList));
  calculateBill();
});

// =========================
// BUY BUTTON FUNCTIONALITY
// =========================
document.addEventListener("click", (e) => {
  const buyElement = e.target.closest(".BUY");
  if (!buyElement) return;

  const buyId = buyElement.getAttribute("Buy-id");
  const product = WishList.find(p => p.id == buyId);
  if (!product) return;


    BuyList.push(product);
    alert(`${product.company} added to Buy List`);
 

  localStorage.setItem("Buy List", JSON.stringify(BuyList));
  calculateBill();
});

// =========================
// CALCULATE BILL
// =========================
function calculateBill() {
  let total = 0;
  for (let item of CartList) {
    const amount = parseFloat(item.amount);
    if (!isNaN(amount)) {
      total += amount;
    }
  }
  console.log("🧾 Total Bill: Rs.", total);
}
