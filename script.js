let cart =[];
let toatalAmount = 0;

function addTpCart(productName, Price) {
    cart.push({ name: productName, price: price});
    totalAmount += price;

    document.getElementById('cart-count').innerText = cart.length;

    let productName = cart.map(item => item.name).join(', ');
    document.getElementById('order-list').value = productName;
    document.getElementById('order-list').value = totalAmount.toLocaleString() + 'ກີບ';

    alert('ເພີ່ມ' + productName + ' ໃສ່ກະຕ່າແລ້ວ! ');
}

function submitOrder(){
    let name = document.getElementById('name').value;
    let phone = document.getElementById('phone').value;
    let status = document.getElementById('status');

    if (name === "" || phone === "" || cart.length === 0) {   
        status.innerText = "X ກະລຸນາປ້ອນຂໍ້ມູນໃຫ້ຄົບຖ້ວນ ແລະ ເລືອກສີນຄ້າກ່ອນ!";
        status.style.color = "red";
    } else {
        status.innerText = "✓ ສັ່ງຊື້ສຳເລັດ! ຂອບໃຈທີ່ໃຊ້ບໍລິການ!";
        status.style.color = "green";

        document.getElementById('name').value = "";
        document.getElementById('phone').value = "";
        document.getElementById('address').value = "";
        document.getElementById('order-list').value = "ຍັງບໍ່ມີສີນຄ້າ";
        document.getElementById('total-price').value = "0 ກີບ";
        document.getElementById('cart-count').innerText = "0";

        cart = [];
        totalAmount = 0;
    }
}