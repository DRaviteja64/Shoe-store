import products from './products.js';

const Data = document.querySelector(".Data_container");
const Total_AMOUNT_Buy_List = document.querySelector(".Total_AMOUNT_Buy_List");
const Total_AMOUNT_Buy_List_old=document.querySelector(".Total_AMOUNT_Buy_List_old");
const discount_on_total_items=document.querySelector(".discount_on_total_items");


let BuyList = JSON.parse(localStorage.getItem("Buy List")) || [];

// ===============================
// RENDER PRODUCTS
// ===============================
function readerProducts(list) {
  Data.innerHTML = "";
  if (BuyList.length === 0) {
    window.location.href = "index.html";
  }

  if (list.length === 0) {
    Data.innerHTML = `<p class="no-results">No products found.</p>`;
    Total_AMOUNT_Buy_List.innerHTML = "The Total Amount : Rs. 0"; // ✅ reset total when empty
    return;
  }

  for (let i = 0; i < list.length; i++) {
    const product = list[i];

    const main_container = document.createElement("div");
    main_container.classList.add("Shoe_container");

    const img_container = document.createElement("div");
    img_container.classList.add("img_container");

    const image = document.createElement("img");
    image.classList.add("img");
    image.src = product.img;
    image.alt = product.alt || "shoe image";

    img_container.appendChild(image);
    main_container.appendChild(img_container);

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

    count_container.appendChild(Button_dec);
    count_container.appendChild(qty);
    count_container.appendChild(Button_inc);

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

    data_container.appendChild(count_container);
    data_container.appendChild(Brand);
    data_container.appendChild(Type);
    data_container.appendChild(Amount);
    data_container.appendChild(Rating);
    main_container.appendChild(data_container);

    const Button_remove = document.createElement("button");
    Button_remove.classList.add("Button_remove");
    Button_remove.setAttribute("data-id", product.id);
    Button_remove.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" 
      fill="currentColor" class="bi bi-trash2-fill" viewBox="0 0 16 16">
          <path d="M2.037 3.225A.7.7 0 0 1 2 3c0-1.105 
          2.686-2 6-2s6 .895 6 2a.7.7 
          0 0 1-.037.225l-1.684 10.104A2 2 
          0 0 1 10.305 15H5.694a2 2 
          0 0 1-1.973-1.671zm9.89-.69C10.966 2.214 
          9.578 2 8 2c-1.58 0-2.968.215-3.926.534-.477.16-.795.327-.975.466.18.14.498.307.975.466C5.032 3.786 6.42 4 8 4s2.967-.215 3.926-.534c.477-.16.795-.327.975-.466-.18-.14-.498-.307-.975-.466z"/>
      </svg>
      REMOVE
    `;

    main_container.appendChild(Button_remove);
    Data.appendChild(main_container);
  }
}

readerProducts(BuyList);
calculateBill();

// ===============================
// REMOVE BUTTON
// ===============================
document.addEventListener("click", (e) => {
  const removeBtn = e.target.closest(".Button_remove");
  if (!removeBtn) return;

  const id = removeBtn.getAttribute("data-id");
  BuyList = BuyList.filter(p => p.id != id);

  localStorage.setItem("Buy List", JSON.stringify(BuyList));
  readerProducts(BuyList);
  calculateBill();
});

// ===============================
// INCREMENT / DECREMENT
// ===============================
document.addEventListener("click", (e) => {
  const incBtn = e.target.closest(".inc");
  const decBtn = e.target.closest(".dec");

  if (incBtn) {
    const id = incBtn.getAttribute("data-id");
    const item = BuyList.find(p => p.id == id);
    if (item) {
      item.qty = (item.qty || 1) + 1;
      localStorage.setItem("Buy List", JSON.stringify(BuyList)); // ✅ fixed
      readerProducts(BuyList);
      calculateBill();
    }
  }

  if (decBtn) {
    const id = decBtn.getAttribute("data-id");
    const item = BuyList.find(p => p.id == id);
    if (item && item.qty > 1) {
      item.qty -= 1;
    } else {
      BuyList = BuyList.filter(p => p.id != id);
    }
    localStorage.setItem("Buy List", JSON.stringify(BuyList)); // ✅ fixed
    readerProducts(BuyList);
    calculateBill();
  }
});

// ===============================
// BILL CALCULATION
// ===============================
function calculateBill() {
  let total = 0;
  let total_amount = 0;
  let total_amount_discount=0;
  for (let i = 0; i < BuyList.length; i++) {
    total += parseFloat(BuyList[i].amount) * (BuyList[i].qty || 1);
    total_amount += parseFloat(BuyList[i].old) * (BuyList[i].qty || 1);
    total_amount_discount=total_amount-total;
  }

  console.log("🧾 Total Bill: Rs.", total);
  if (Total_AMOUNT_Buy_List) {
    Total_AMOUNT_Buy_List.innerHTML = `${total.toFixed(2)}`;
  }
  if(Total_AMOUNT_Buy_List_old){
    Total_AMOUNT_Buy_List_old.innerHTML=`${total_amount.toFixed(2)}`;
  }
  if(discount_on_total_items){
    discount_on_total_items.innerHTML=`-${total_amount_discount.toFixed(2)}`
  }
}
