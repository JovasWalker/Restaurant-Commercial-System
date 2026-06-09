let orders = [];
let total = 0;

function addOrder(item, price){
    let quantity = prompt("Enter quantity:", 1);

    if(quantity === null) return;

    quantity = parseInt(quantity, 10);

    if(isNaN(quantity) || quantity <= 0){
        alert("Invalid quantity");
        return;
    }

    let amount = quantity * price;

    orders.push({
        item: item,
        quantity: quantity,
        price: price,
        amount: amount
    });

    total += amount;
    displayOrders();
}

function displayOrders(){
    let list = document.getElementById("orderList");
    list.innerHTML = "";

    orders.forEach(order => {
        let li = document.createElement("li");
        li.innerHTML = `${order.item} | Qty: ${order.quantity} | UGX ${order.amount.toLocaleString()}`;
        list.appendChild(li);
    });

    document.getElementById("total").innerText = total.toLocaleString();
}

function generateReceipt(){
    let customer = document.getElementById("customerName").value;

    if(customer.trim() === ""){
        customer = "Walk-in Customer";
    }

    if(orders.length === 0){
        alert("No orders added.");
        return;
    }

    let receipt = `==========================\nUGANDA RESTAURANT RECEIPT\n==========================\n\nCustomer: ${customer}\n\nItems:\n\n`;

    orders.forEach(order => {
        receipt += `${order.item}\nQty: ${order.quantity}\nAmount: UGX ${order.amount.toLocaleString()}\n\n`;
    });

    receipt += `--------------------------\nTOTAL: UGX ${total.toLocaleString()}\n--------------------------\n\nThank you for dining with us.\nWelcome Again!`;

    document.getElementById("receipt").innerText = receipt;
}

function clearOrder(){
    orders = [];
    total = 0;
    document.getElementById("orderList").innerHTML = "";
    document.getElementById("total").innerText = "0";
    document.getElementById("receipt").innerText = "";
}
