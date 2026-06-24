let products = [
  {
    name: "Беспроводной наушники М10",
    price: 35,
    img: "https://ir.ozone.ru/s3/multimedia-1-r/c500/8099697231.jpg",
    colors: ["Черный"]
  },
  {
    name: "Смарт часы Т800",
    price: 60,
    img: "https://ir.ozone.ru/s3/multimedia-n/6835903871.jpg",
    colors: ["Черный", "Белый", "Оранжовый"]
  },
  {
    name: "Кабель микро USB быстро заряд",
    price: 10,
    img: "https://ir.ozone.ru/s3/multimedia-1-8/c1000/7120312136.jpg",
    colors: ["Белый"]
  },
  {
    name: "Кабель тайпси USB",
    price: 5,
    img: "https://5x86.ru/pic/big/1160757.jpg",
    colors: ["Черный"]
  }
];
let cart = [];

const container = document.getElementById("products");
const cartCount = document.getElementById("cartCount");

function render() {

  container.innerHTML = "";

  products.forEach((p, i) => {

    let colorOptions = "";

    p.colors.forEach(color => {
      colorOptions += `
        <option value="${color}">
          ${color}
        </option>
      `;
    });

    container.innerHTML += `
      <div class="card">

        <img src="${p.img}">

        <h3>${p.name}</h3>

        <p>${p.price} сомонӣ</p>

        <div class="product-controls">

          <input
            type="number"
            id="qty-${i}"
            value="1"
            min="1"
            class="qty"
          >

          <select
            id="color-${i}"
            class="color-select"
          >
            ${colorOptions}
          </select>

          <button onclick="addToCart(${i})">
            ➕ В корзину
          </button>

        </div>

      </div>
    `;
  });

  updateCount();
}

function addToCart(i) {

  let qtyInput = document.getElementById("qty-" + i);
  let colorInput = document.getElementById("color-" + i);

  let qty = parseInt(qtyInput.value);

  if (isNaN(qty) || qty < 1) {
    qty = 1;
  }

  let color = colorInput.value;

  let item = products[i];

  let found = cart.find(
    p => p.name === item.name &&
         p.color === color
  );

  if (found) {
    found.qty += qty;
  } else {
    cart.push({
      name: item.name,
      price: item.price,
      img: item.img,
      qty: qty,
      color: color
    });
  }

  updateCount();

  alert(
    "Добавлено в корзину:\n\n" +
    item.name +
    "\nЦвет: " + color +
    "\nКоличество: " + qty
  );
}

function updateCount() {

  let totalItems = 0;

  cart.forEach(item => {
    totalItems += item.qty;
  });

  cartCount.innerText = totalItems;
}

function buy() {

  if (cart.length === 0) {
    alert("Корзина пустая!");
    return;
  }

  let total = 0;

  let message = "Заказ:\n\n";

  cart.forEach(item => {

    let sum = item.price * item.qty;

    total += sum;

    message +=
      item.name + "\n" +
      "Цвет: " + item.color + "\n" +
      "Количество: " + item.qty + "\n" +
      "Сумма: " + sum + " сомонӣ\n\n";
  });

  message += "Итого: " + total + " сомонӣ";

  window.open(
    "https://wa.me/992800313100?text=" +
    encodeURIComponent(message),
    "_blank"
  );
}

render();