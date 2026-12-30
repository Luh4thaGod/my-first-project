const products = [
  { n: "Klasik Burger", p: 195, c: "burger", d: "150 g köfte, cheddar, özel sos" },
  { n: "Acılı Meksika", p: 210, c: "burger", d: "Jalapeno, acı sos, mısır" },
  { n: "Mantar Burger", p: 205, c: "burger", d: "Kremalı mantar sosu" },
  { n: "Double Beef", p: 280, c: "burger", d: "300 g et, bol peynir" },
  { n: "Margarita Pizza", p: 180, c: "pizza", d: "Taze fesleğen, mozzarella" },
  { n: "Pesto Tavuklu", p: 255, c: "pizza", d: "Pesto sos, tavuk parçaları" },
  { n: "Dört Peynirli", p: 235, c: "pizza", d: "Gurme peynir harmanı" },
  { n: "Tavuklu Alfredo", p: 190, c: "makarna", d: "Fettuccine, tavuk, krema" },
  { n: "San Sebastian", p: 145, c: "tatli", d: "Belçika çikolatalı" },
  { n: "Lotus Magnolia", p: 120, c: "tatli", d: "Bisküvili taze krema" },
  { n: "Cool Lime", p: 70, c: "icecek", d: "Misket limonlu ferahlık" },
  { n: "Ev Yapımı Ayran", p: 35, c: "icecek", d: "Bol köpüklü" }

];


const cart = new Map();
const get = selector => document.querySelector(selector);
const dialog = get("dialog");
const money = new Intl.NumberFormat("tr-TR", {
  style: "currency", currency: "TRY", maximumFractionDigits: 0
});
const groups = {burger:"Burger", pizza:"Pizza", makarna:"Makarna", tatli:"Tatlı", icecek:"İçecek"};
let active = "all";

function controls(id) {
  const qty = cart.get(id);
  const name = products[id].n;
  const minus = qty ? `<button data-delta="-1" aria-label="${name} azalt">−</button> ${qty}` : "";
  return `<div class="qty" data-product="${id}">${minus}
    <button data-delta="1" aria-label="${name} ekle">${qty ? "+" : "+ Ekle"}</button></div>`;
}

function renderMenu() {
  const query = get("#search").value.trim().toLocaleLowerCase("tr");
  for (const b of document.querySelectorAll("nav button")) {
    b.setAttribute("aria-pressed", b.dataset.id === active);
  }
  get("#menu").innerHTML = products.map(({n, p, c, d}, id) => {
    if (active !== "all" && c !== active) return "";
    if (!(n + " " + d).toLocaleLowerCase("tr").includes(query)) return "";
    return `<article><small>${groups[c]}</small><h2>${n}</h2><p>${d}</p>
      <div class="row"><strong>${money.format(p)}</strong>${controls(id)}</div></article>`;
  }).join("") || "<p>Sonuç bulunamadı. Aramayı veya kategoriyi değiştirin.</p>";
}

function renderCart() {
  let total = 0;
  let count = 0;
  get("#items").innerHTML = [...cart].map(([id, qty]) => {
    const {n, p} = products[id];
    total += p * qty;
    count += qty;
    return `<div class="row"><span>${n}<br>${money.format(p * qty)}</span>${controls(id)}</div>`;
  }).join("") || "Sepetiniz boş.";
  get("#count").textContent = count;
  get("#sum").textContent = "Toplam " + money.format(total);
  get("#finish").disabled = !count;
}

get("nav").onclick = event => {
  if (!event.target.dataset.id) return;
  active = event.target.dataset.id;
  renderMenu();
};
get("#search").oninput = renderMenu;
get("#open").onclick = () => {
  renderCart();
  dialog.showModal();
};
document.addEventListener("click", event => {
  const button = event.target.closest("[data-delta]");
  if (!button) return;
  const parent = button.closest("section, dialog");
  const id = Number(button.parentElement.dataset.product);
  const qty = (cart.get(id) || 0) + Number(button.dataset.delta);
  if (qty > 0) cart.set(id, qty);
  else cart.delete(id);
  renderCart();
  renderMenu();
  const group = parent.querySelector(`[data-product="${id}"]`);
  const next = group?.querySelector(`[data-delta="${button.dataset.delta}"]`);
  (next || group?.querySelector("button") || get("dialog form button")).focus({preventScroll:true});
});
get("#finish").onclick = () => {
  cart.clear();
  renderMenu();
  renderCart();
  get("#items").textContent = "Demo tamamlandı. Sepetiniz temizlendi.";
  get("dialog form button").focus();
};
renderMenu();
renderCart();
