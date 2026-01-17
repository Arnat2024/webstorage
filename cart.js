 let cart = JSON.parse(localStorage.getItem('myCart')) || [];

        function saveCart() {
            localStorage.setItem('myCart', JSON.stringify(cart));
            renderCart();
        }

        function addToCart(id, name, price) {
            const item = cart.find(i => i.id === id);
            if (item) {
                item.quantity += 1;
            } else {
                cart.push({ id, name, price, quantity: 1 });
            }
            saveCart();
        }

        function clearCart() {
            if(confirm("Ви впевнені, що хочете очистити кошик?")) {
                cart = [];
                saveCart();
            }
        }

        function renderCart() {
            const list = document.getElementById('cart-items');
            const total = document.getElementById('total-price');
            list.innerHTML = '';
            let sum = 0;

            cart.forEach(item => {
                const li = document.createElement('li');
                li.className = 'cart-item';
                li.innerHTML = `
                    <div class="cart-item-info">
                        <strong>${item.name}</strong>
                        <span class="cart-item-price">${item.price} грн x ${item.quantity}</span>
                    </div>
                    <span>${item.price * item.quantity} грн</span>
                `;
                list.appendChild(li);
                sum += item.price * item.quantity;
            });

            total.textContent = sum.toLocaleString('uk-UA');
        }

        renderCart();