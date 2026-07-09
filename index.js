 let total = 0;
let count = 0;

function addToCart(name, price) {

```
let li = document.createElement("li");

li.innerHTML =
    name +
    " - ₹" +
    price +
    " <button onclick='removeItem(this," +
    price +
    ")'>Remove</button>";

document.getElementById("cartItems").appendChild(li);

total += price;
count++;

document.getElementById("total").innerText = total;
document.getElementById("count").innerText = count;
```

}

function removeItem(button, price) {

```
button.parentElement.remove();

total -= price;
count--;

document.getElementById("total").innerText = total;
document.getElementById("count").innerText = count;
```

}

