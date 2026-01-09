let cart = [];

function addToCart(name, price) {
  let item = cart.find((i) => i.name === name);
  if (item) {
    item.qty++;
  } else {
    cart.push({ name, price, qty: 1 });
  }
  updateUI();
}

function changeQty(index, delta) {
  cart[index].qty += delta;
  if (cart[index].qty < 1) cart.splice(index, 1);
  updateUI();
}
const modal = document.getElementById("cartModal");
document.getElementById("cartBtn").onclick = () =>
  (modal.style.display = "block");
function closeModal() {
  modal.style.display = "none";
}
window.onclick = (e) => {
  if (e.target == modal) closeModal();
};

function updateUI() {
  const list = document.getElementById("cartItems");
  const total = document.getElementById("totalPrice");
  const count = document.getElementById("cartCount");

  list.innerHTML = "";
  let totalSum = 0;
  let totalQty = 0;

  cart.forEach((item, index) => {
    totalSum += item.price * item.qty;
    totalQty += item.qty;
    list.innerHTML += `
            <li style="display:flex; justify-content:space-between; margin-bottom:10px; border-bottom:1px solid #eee; padding-bottom:5px;">
                <div><b>${item.name}</b><br>$${item.price} x ${item.qty}</div>
                <div>
                    <button onclick="changeQty(${index}, -1)">-</button>
                    <span style="margin:0 5px">${item.qty}</span>
                    <button onclick="changeQty(${index}, 1)">+</button>
                </div>
            </li>`;
  });

  total.innerText = totalSum;
  count.innerText = `( ${totalQty} )`;
}



const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');


menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // shu joytini AI dan soradim
    const icon = menuToggle.querySelector('i');
    if (navMenu.classList.contains('active')) {
        icon.classList.replace('fa-bars', 'fa-xmark');
    } else {
        icon.classList.replace('fa-xmark', 'fa-bars');
    }
}); //  shu joygacha

document.querySelectorAll('.nav_links').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        menuToggle.querySelector('i').classList.replace('fa-xmark', 'fa-bars');
    });
});