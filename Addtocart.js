import product from './products.js';

const Data = document.querySelector(".Data_container");

const Total_AMOUNT_Buy_List = document.querySelector(".Total_AMOUNT_Buy_List");
const Total_AMOUNT_Buy_List_old = document.querySelector(".Total_AMOUNT_Buy_List_old");
const discount_on_total_items = document.querySelector(".discount_on_total_items");

// --------------------------
// CART & BUY LIST MANAGEMENT
// --------------------------
let CartList = JSON.parse(localStorage.getItem("Add to cart")) || [];
let BuyList = JSON.parse(localStorage.getItem("Buy List")) || [];

// ===============================
// RENDER PRODUCTS
// ===============================
function readerProducts(list) {
  Data.innerHTML = "";

  if (CartList.length === 0) {
    window.location.href = "index.html"; // redirect if cart is empty
    return;
  }

  calculateBill();

  if (list.length === 0) {
    Data.innerHTML = `<p class="no-results">No products found.</p>`;
    return;
  }

  for (let i = 0; i < list.length; i++) {
    const product = list[i];

    // ---------- Main container ----------
    const main_container = document.createElement("div");
    main_container.classList.add("Shoe_container");

    // ---------- Image ----------
    const img_container = document.createElement("div");
    img_container.classList.add("img_container");
    const image = document.createElement("img");
    image.classList.add("img");
    image.src = product.img;
    image.alt = product.alt || "shoe image";
    img_container.appendChild(image);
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

    // ---------- Quantity ----------
    const count_container = document.createElement("div");
    count_container.classList.add("count");

    const Button_dec = document.createElement("button");
    Button_dec.classList.add("dec");
    Button_dec.textContent = "-";
    Button_dec.setAttribute("data-id", product.id);

    const qty = document.createElement("span");
    qty.classList.add("qty");
    qty.textContent = product.qty || 1;

    const Button_inc = document.createElement("button");
    Button_inc.classList.add("inc");
    Button_inc.textContent = "+";
    Button_inc.setAttribute("data-id", product.id);

    count_container.append(Button_dec, qty, Button_inc);

    // ---------- Rating ----------
    const Rating = document.createElement("p");
    Rating.classList.add("rating");
    Rating.textContent = `${product.rating} `;
    const fullStars = Math.floor(parseFloat(product.rating));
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

    data_container.append(Brand, Type, Amount, count_container, Rating);
    main_container.appendChild(data_container);

    // ---------- Buttons ----------
    const Add_to_card_container = document.createElement("div");
    Add_to_card_container.classList.add("Add_to_card_container");

    const addToCartBtn = document.createElement("button");
    addToCartBtn.setAttribute("cart-id", product.id);
    addToCartBtn.classList.add("Add_to_cart");
    addToCartBtn.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" 
      fill="currentColor" class="bi bi-cart-check-fill" viewBox="0 0 16 16">
        <path d="M.5 1a.5.5 0 0 0 0 1h1.11l.401 1.607 
        1.498 7.985A.5.5 0 0 0 4 12h1a2 2 
        0 1 0 0 4 2 2 0 0 0 0-4h7a2 2 
        0 1 0 0 4 2 2 0 0 0 0-4h1a.5.5 
        0 0 0 .491-.408l1.5-8A.5.5 
        0 0 0 14.5 3H2.89l-.405-1.621A.5.5 
        0 0 0 2 1zM6 14a1 1 0 1 1-2 0 
        1 1 0 0 1 2 0m7 0a1 1 0 1 1-2 0 
        1 1 0 0 1 2 0m-1.646-7.646-3 3a.5.5 
        0 0 1-.708 0l-1.5-1.5a.5.5 
        0 1 1 .708-.708L8 8.293l2.646-2.647
        a.5.5 0 0 1 .708.708"/>
      </svg> REMOVE FROM CART
    `;

    const BUY = document.createElement("button");
    BUY.classList.add("BUY");
    BUY.setAttribute("buy-id", product.id);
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

    Add_to_card_container.append(addToCartBtn, BUY);
    main_container.appendChild(Add_to_card_container);
    Data.appendChild(main_container);
  }
}

// Initially render
readerProducts(CartList);

// ===============================
// HANDLE BUY BUTTON CLICK
// ===============================
document.addEventListener("click", (e) => {
  const buyElement = e.target.closest(".BUY");
  if (!buyElement) return;

  const buyId = buyElement.getAttribute("buy-id");
  const product = CartList.find(p => p.id == buyId);
  if (!product) return;

  const alreadyExists = BuyList.some(p => p.id == buyId);
  if (!alreadyExists) {
    BuyList.push(product);
    localStorage.setItem("Buy List", JSON.stringify(BuyList));
    alert(`${product.company} added to Buy List`);
    window.location.href = "Buy.html"; // redirect after adding
  } else {
    alert(`${product.company} is already in Buy List`);
  }
});

// ===============================
// QUANTITY INCREASE / DECREASE
// ===============================
document.addEventListener("click", (e) => {
  const incBtn = e.target.closest(".inc");
  const decBtn = e.target.closest(".dec");

  if (incBtn) {
    const id = incBtn.getAttribute("data-id");
    const item = CartList.find(p => p.id == id);
    if (item) {
      item.qty = (item.qty || 1) + 1;
      localStorage.setItem("Add to cart", JSON.stringify(CartList));
      readerProducts(CartList);
    }
  }

  if (decBtn) {
    const id = decBtn.getAttribute("data-id");
    const item = CartList.find(p => p.id == id);
    if (item && item.qty > 1) {
      item.qty -= 1;
    } else {
      CartList = CartList.filter(p => p.id != id);
    }
    localStorage.setItem("Add to cart", JSON.stringify(CartList));
    readerProducts(CartList);
  }
});

// ===============================
// REMOVE FROM CART
// ===============================
document.addEventListener("click", (e) => {
  const cartElement = e.target.closest(".Add_to_cart");
  if (!cartElement) return;

  const cartId = cartElement.getAttribute("cart-id");
  CartList = CartList.filter(p => p.id != cartId);

  localStorage.setItem("Add to cart", JSON.stringify(CartList));
  readerProducts(CartList);
});

// ===============================
// SEARCH FEATURE
// ===============================
const Main_heading_search = document.getElementsByClassName("Main_heading_search")[0];
Main_heading_search.addEventListener("input", (e) => {
  const search_value = e.target.value.toLowerCase();
  const search_results = CartList.filter(p =>
    p.company.toLowerCase().includes(search_value) ||
    String(p.amount).includes(search_value)
  );
  readerProducts(search_results);
});

// ===============================
// CALCULATE BILL
// ===============================
function calculateBill() {
  let total = 0, total_amount = 0, total_amount_discount = 0;

  for (let i = 0; i < CartList.length; i++) {
    total += parseFloat(CartList[i].amount) * (CartList[i].qty || 1);
    total_amount += parseFloat(CartList[i].old) * (CartList[i].qty || 1);
  }
  total_amount_discount = total_amount - total;

  console.log("🧾 Total Bill: Rs.", total);
  if (Total_AMOUNT_Buy_List)
  Total_AMOUNT_Buy_List.innerHTML = total.toFixed(2);
  if (Total_AMOUNT_Buy_List_old) 
  Total_AMOUNT_Buy_List_old.innerHTML = total_amount.toFixed(2);
  if (discount_on_total_items) 
  discount_on_total_items.innerHTML = `-${total_amount_discount.toFixed(2)}`;
}
