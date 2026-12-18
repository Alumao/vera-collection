"use strict";
const products = window.VERA_PRODUCTS;
const WA_NUMBER = "254794630756";
const imagePath = n => "assets/images/IMG-20261218-WA" + String(n).padStart(4,"0") + ".webp";
const whatsapp = product => "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent("Hello Vera Collection! I'm interested in the " + product.name + ". Please confirm the price, available sizes and stock. Thank you!");
const grid = document.querySelector("#product-grid");
const search = document.querySelector("#search");
const count = document.querySelector("#result-count");
const filters = [...document.querySelectorAll(".filter")];
const dialog = document.querySelector("#product-dialog");
const detailImage = document.querySelector("#detail-image");
const thumbs = document.querySelector("#thumbnails");
const prev = document.querySelector(".gallery-arrow.prev");
const next = document.querySelector(".gallery-arrow.next");
let category = "All", selectedProduct, photoIndex = 0, lastFocused = null;

function createCard(product) {
  const article = document.createElement("article");
  article.className = "product-card";
  const picture = document.createElement("button");
  picture.className = "product-picture";
  picture.type = "button";
  picture.setAttribute("aria-label", "View " + product.name);
  const img = document.createElement("img");
  img.src = imagePath(product.images[0]);
  img.alt = product.name;
  img.loading = "lazy";
  img.decoding = "async";
  picture.append(img);
  picture.addEventListener("click", () => showProduct(product));
  if (product.images.length > 1) {
    const badge = document.createElement("span");
    badge.className = "photo-count";
    badge.textContent = product.images.length + " photos";
    picture.append(badge);
  }
  const info = document.createElement("div");
  info.className = "product-info";
  const label = document.createElement("p");
  label.className = "product-category";
  label.textContent = product.category;
  const title = document.createElement("h3");
  title.textContent = product.name;
  const button = document.createElement("button");
  button.className = "product-button";
  button.type = "button";
  button.textContent = "View details";
  button.setAttribute("aria-label","View details for " + product.name);
  button.addEventListener("click", () => showProduct(product));
  const enquire = document.createElement("a");
  enquire.className = "quick-enquire";
  enquire.textContent = "Enquire ↗";
  enquire.href = whatsapp(product);
  enquire.target = "_blank";
  enquire.rel = "noopener noreferrer";
  enquire.setAttribute("aria-label","Enquire about " + product.name + " on WhatsApp");
  const actions = document.createElement("div");
  actions.className = "product-actions";
  actions.append(button,enquire);
  info.append(label,title,actions);
  article.append(picture,info);
  return article;
}

function render() {
  const query = search.value.trim().toLowerCase();
  const matches = products.filter(p => (category === "All" || p.category === category) && (p.name+" "+p.description+" "+p.category).toLowerCase().includes(query));
  grid.replaceChildren(...matches.map(createCard));
  count.textContent = matches.length + (matches.length === 1 ? " product" : " products");
  if (!matches.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    const title = document.createElement("h3");
    title.textContent = "No matching products";
    const text = document.createElement("p");
    text.textContent = "Try a different search or browse all products.";
    const reset = document.createElement("button");
    reset.className = "button";
    reset.textContent = "Show all products";
    reset.addEventListener("click", () => { search.value = ""; setCategory("All"); });
    empty.append(title,text,reset);
    grid.append(empty);
  }
}
function setCategory(value) {
  category = value;
  filters.forEach(btn=>{
    const active=btn.dataset.filter === value;
    btn.classList.toggle("active",active);
    btn.setAttribute("aria-pressed",String(active));
  });
  render();
}
filters.forEach(btn => btn.addEventListener("click", () => setCategory(btn.dataset.filter)));
document.querySelectorAll(".category-tile").forEach(btn => {
  btn.addEventListener("click", () => {
    search.value = "";
    setCategory(btn.dataset.category);
    document.querySelector("#collection").scrollIntoView({behavior:"smooth"});
  });
});
search.addEventListener("input",render);
function setPhoto(index) {
  const total = selectedProduct.images.length;
  photoIndex = (index+total)%total;
  detailImage.src = imagePath(selectedProduct.images[photoIndex]);
  detailImage.alt = selectedProduct.name + " — photo " + (photoIndex+1) + " of " + total;
  [...thumbs.children].forEach((btn,i)=>{
    btn.classList.toggle("selected",i===photoIndex);
    btn.setAttribute("aria-pressed",String(i===photoIndex));
  });
}
function showProduct(product) {
  lastFocused = document.activeElement;
  selectedProduct = product;
  document.querySelector("#detail-title").textContent = product.name;
  document.querySelector("#detail-category").textContent = product.category;
  document.querySelector("#detail-description").textContent = product.description;
  document.querySelector("#detail-whatsapp").href = whatsapp(product);
  thumbs.replaceChildren(...product.images.map((image,i)=>{
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-label","View photo " +(i+1));
    const img = document.createElement("img");
    img.src = imagePath(image);
    img.alt = "";
    button.append(img);
    button.addEventListener("click",()=>setPhoto(i));
    return button;
  }));
  prev.hidden = next.hidden = product.images.length < 2;
  thumbs.hidden = product.images.length < 2;
  setPhoto(0);
  dialog.showModal();
  document.body.classList.add("modal-open");
}
prev.addEventListener("click",()=>setPhoto(photoIndex-1));
next.addEventListener("click",()=>setPhoto(photoIndex+1));
dialog.querySelector(".dialog-close").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",event=>{ if(event.target === dialog) dialog.close(); });
dialog.addEventListener("keydown",event=>{
  if(event.key === "ArrowLeft"){event.preventDefault();setPhoto(photoIndex-1);}
  if(event.key === "ArrowRight"){event.preventDefault();setPhoto(photoIndex+1);}
});
dialog.addEventListener("close",()=>{document.body.classList.remove("modal-open");if(lastFocused)lastFocused.focus();});
const menu = document.querySelector(".menu-toggle");
const nav = document.querySelector("#navigation");
function closeMenu() {
  menu.setAttribute("aria-expanded","false");
  menu.setAttribute("aria-label","Open navigation");
  nav.classList.remove("open");
}
menu.addEventListener("click",()=>{
  if(menu.getAttribute("aria-expanded")==="true"){closeMenu();return;}
  menu.setAttribute("aria-expanded","true");
  menu.setAttribute("aria-label","Close navigation");
  nav.classList.add("open");
});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeMenu));
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu();});
render();
