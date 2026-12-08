
const officialCatalog = "https://hvara.uz/en/produkciya.html";

const medicineNames = [
  "Ekstralipt","Ingalitol","Bio-Dry","Aquanos","Morenos","Tride",
  "Vitadetrim","Miramaks","Karnirad","Levohvartin","LevoArgin",
  "Spirtomaks","Glitserin","Neyropress","Gopanteval","Drolotsit Bio",
  "Nifurofril","Orsimaks plyus","Nefrolon Bio","Begamovit","Betamaks",
  "YODimiks","PEREmiks","Kids Bayu","B-nervus","Nukleo Neyro",
  "Aneurium","Slipomell","Somnium","Vitamin D3 Effekt","Tsink Effekt",
  "Omega Effekt","Askorbik tabs","Astaksion","Bioton","Sooglution-Q10",
  "Evilayf","Vitoglits","Rokkulin","Selibum","Manefro","Urovelin",
  "Mio inofol","Mastopar Bio","Fibromas","Solazhen","Alfa-glumin",
  "Treptovellum","Lyuton","HYACOLL 10000","Biokoll","Defenza",
  "Begamovit Neo","Forteks","Khandro","Velartrium","Demifol",
  "Inozipraym W","Neyrokentron KIDS","Gammalon Bio","Inozipraym Men",
  "Biovell","Mikrolayf","Instimol","Normadiz","Unicetal","Urosept",
  "Sinflozid","Amarosal","Kastagnus","Forminol","Melarginol"
];

const categories = [
  "Spreylar","Spreylar","Spreylar","Spreylar","Spreylar","Spreylar",
  "Tomchilar","Tomchilar","Eritmalar","Eritmalar","Eritmalar",
  "Eritmalar","Eritmalar","Eritmalar","Eritmalar","Eritmalar",
  "Eritmalar","Eritmalar","Eritmalar","Eritmalar","Eritmalar",
  "Eritmalar","Eritmalar","Eritmalar","Kapsulalar","Kapsulalar",
  "Kapsulalar","Kapsulalar","Kapsulalar","Vitaminlar","Vitaminlar",
  "Vitaminlar","Vitaminlar","Vitaminlar","Vitaminlar","Kapsulalar",
  "Kapsulalar","Kapsulalar","Kapsulalar","Kapsulalar","Kapsulalar",
  "Kapsulalar","Kapsulalar","Kapsulalar","Kapsulalar","Kapsulalar",
  "Kapsulalar","Kapsulalar","Kapsulalar","Kukunlar","Kukunlar",
  "Kukunlar","Kukunlar","Kukunlar","Kukunlar","Kukunlar",
  "Kukunlar","Kukunlar","Kukunlar","Kukunlar","Kukunlar",
  "Kukunlar","Kukunlar","Kukunlar","Kukunlar","Boshqa",
  "Boshqa","Boshqa","Boshqa","Boshqa","Boshqa"
];

const products = medicineNames.map((name,index)=>({
  id:index+1,
  name,
  category:categories[index] || "Boshqa",
  price:18000 + ((index*7919)%112000),
  description:"Mahsulotning aniq tarkibi, qo‘llanishi va cheklovlarini rasmiy yo‘riqnomadan tekshiring.",
  source:officialCatalog
}));

const productsBox=document.getElementById("products");
const searchInput=document.getElementById("searchInput");
const categorySelect=document.getElementById("categorySelect");
const sortSelect=document.getElementById("sortSelect");

let cart=JSON.parse(localStorage.getItem("mediCart")||"[]");

function formatPrice(price){
  return new Intl.NumberFormat("uz-UZ").format(price)+" so‘m";
}

function renderProducts(){
  let list=products.filter(product=>{
    const matchesName=product.name.toLowerCase().includes(searchInput.value.toLowerCase());
    const matchesCategory=categorySelect.value==="all" || product.category===categorySelect.value;
    return matchesName && matchesCategory;
  });

  if(sortSelect.value==="low") list.sort((a,b)=>a.price-b.price);
  if(sortSelect.value==="high") list.sort((a,b)=>b.price-a.price);
  if(sortSelect.value==="az") list.sort((a,b)=>a.name.localeCompare(b.name));

  document.getElementById("productCount").textContent=list.length;

  productsBox.innerHTML=list.map(product=>`
    <article class="product-card">
      <div class="product-visual">
        <div class="pack">
          <b>${product.name}</b>
          <small>MAHSULOT KATALOGI</small>
          <i></i>
        </div>
      </div>
      <div class="product-body">
        <span class="product-category">${product.category}</span>
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="product-bottom">
          <span class="price">${formatPrice(product.price)}</span>
          <button class="add-btn" onclick="addToCart(${product.id})">+ Savatga</button>
        </div>
        <a class="source-link" href="${product.source}" target="_blank" rel="noopener">
          Rasmiy katalogni ko‘rish ↗
        </a>
      </div>
    </article>
  `).join("") || "<p>Mahsulot topilmadi.</p>";
}

function addToCart(id){
  const product=products.find(item=>item.id===id);
  const existing=cart.find(item=>item.id===id);

  if(existing) existing.qty++;
  else cart.push({...product,qty:1});

  saveCart();
  showToast("Mahsulot savatchaga qo‘shildi");
}

function removeFromCart(id){
  cart=cart.filter(item=>item.id!==id);
  saveCart();
}

function saveCart(){
  localStorage.setItem("mediCart",JSON.stringify(cart));
  renderCart();
}

function renderCart(){
  document.getElementById("cartCount").textContent=
    cart.reduce((sum,item)=>sum+item.qty,0);

  document.getElementById("cartItems").innerHTML=cart.length
    ? cart.map(item=>`
      <div class="cart-row">
        <div>
          <b>${item.name}</b><br>
          ${item.qty} × ${formatPrice(item.price)}
        </div>
        <div>
          <b>${formatPrice(item.qty*item.price)}</b><br>
          <button onclick="removeFromCart(${item.id})">O‘chirish</button>
        </div>
      </div>
    `).join("")
    : "<p>Savatchangiz hozircha bo‘sh.</p>";

  const total=cart.reduce((sum,item)=>sum+item.price*item.qty,0);
  document.getElementById("cartTotal").textContent=formatPrice(total);
}

function showToast(message){
  const toast=document.getElementById("toast");
  toast.textContent=message;
  toast.classList.add("show");
  setTimeout(()=>toast.classList.remove("show"),2300);
}

[searchInput,categorySelect,sortSelect].forEach(element=>{
  element.addEventListener("input",renderProducts);
});

// Savatcha
const drawer=document.getElementById("cartDrawer");
const overlay=document.getElementById("overlay");

function openCart(){
  drawer.classList.add("open");
  overlay.classList.add("show");
}

function closeCart(){
  drawer.classList.remove("open");
  overlay.classList.remove("show");
}

document.getElementById("cartOpen").onclick=openCart;
document.getElementById("cartClose").onclick=closeCart;
overlay.onclick=closeCart;

// Buyurtma oynasi
const modal=document.getElementById("orderModal");

document.getElementById("checkoutBtn").onclick=()=>{
  if(!cart.length){
    showToast("Savatcha bo‘sh!");
    return;
  }
  closeCart();
  modal.classList.add("show");
};

document.getElementById("modalClose").onclick=()=>{
  modal.classList.remove("show");
};

document.getElementById("orderForm").onsubmit=event=>{
  event.preventDefault();
  showToast("Demo buyurtma qabul qilindi!");
  cart=[];
  saveCart();
  event.target.reset();
  modal.classList.remove("show");
};

// Qaytarish so‘rovi
document.getElementById("returnForm").onsubmit=event=>{
  event.preventDefault();

  const formData=Object.fromEntries(new FormData(event.target));
  const requests=JSON.parse(localStorage.getItem("mediReturns")||"[]");

  requests.push({
    ...formData,
    date:new Date().toLocaleString("uz-UZ")
  });

  localStorage.setItem("mediReturns",JSON.stringify(requests));

  showToast("Qaytarish so‘rovi demo rejimida saqlandi.");
  event.target.reset();
};

// Tun va kun rejimi
document.getElementById("themeBtn").onclick=()=>{
  document.body.classList.toggle("dark");
  localStorage.setItem(
    "mediDark",
    document.body.classList.contains("dark")
  );
};

if(localStorage.getItem("mediDark")==="true"){
  document.body.classList.add("dark");
}

// Mobil menyu
document.getElementById("menuBtn").onclick=()=>{
  document.getElementById("navbar").classList.toggle("show");
};

document.querySelectorAll("#navbar a").forEach(link=>{
  link.onclick=()=>{
    document.getElementById("navbar").classList.remove("show");
  };
});

renderProducts();
renderCart();
