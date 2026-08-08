let cart = [];

function addToCart(name, price) {

    let item = cart.find(product => product.name === name);

    if(item){
        item.qty++;
    }else{
        cart.push({
            name:name,
            price:price,
            qty:1
        });
    }

    updateCart();
}

function removeItem(name){

    cart = cart.filter(item => item.name !== name);

    updateCart();
}

function updateCart(){

    let tbody = document.querySelector("#cartTable tbody");
    tbody.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach(item=>{

        total += item.price * item.qty;
        count += item.qty;

        let row = `
        <tr>
            <td>${item.name} x${item.qty}</td>
            <td>$${(item.price*item.qty).toFixed(2)}</td>
            <td>
                <button class="remove"
                onclick="removeItem('${item.name}')">×</button>
            </td>
        </tr>
        `;

        tbody.innerHTML += row;
    });

    document.getElementById("total").innerText = total.toFixed(2);
    document.getElementById("cartCount").innerText = count;
}