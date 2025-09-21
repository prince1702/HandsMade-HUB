// Sample product data
        const products = [
            {
                id: 1,
                name: "Handcrafted Ceramic Vase",
                description: "Beautiful hand-painted ceramic vase with intricate patterns, perfect for home decoration.",
                price: 45.99,
                image: "https://images.unsplash.com/photo-1584735175097-719d848f8449?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80"
            },
            {
                id: 2,
                name: "Artisan Wooden Cutting Board",
                description: "Eco-friendly wooden cutting board made from sustainably sourced oak with a natural finish.",
                price: 32.50,
                image: "https://images.unsplash.com/photo-1558901357-ca41e027e43a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80"
            },
            {
                id: 3,
                name: "Handwoven Wool Scarf",
                description: "Warm and soft wool scarf handwoven using traditional techniques in vibrant colors.",
                price: 28.75,
                image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80"
            },
            {
                id: 4,
                name: "Handmade Leather Journal",
                description: "Premium leather journal with handmade paper, perfect for writing and sketching.",
                price: 39.99,
                image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80"
            },
            {
                id: 5,
                name: "Artisan Ceramic Mug Set",
                description: "Set of 4 unique ceramic mugs, each with its own distinctive glaze and design.",
                price: 52.00,
                image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80"
            },
            {
                id: 6,
                name: "Handcrafted Silver Necklace",
                description: "Elegant sterling silver necklace with a unique gemstone pendant, handmade by skilled artisans.",
                price: 67.50,
                image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80"
            }
        ];

        // DOM Elements
        const productsGrid = document.getElementById('productsGrid');
        const cartIcon = document.getElementById('cartIcon');
        const cartSidebar = document.getElementById('cartSidebar');
        const closeCart = document.getElementById('closeCart');
        const cartItems = document.getElementById('cartItems');
        const cartTotal = document.getElementById('cartTotal');
        const cartCount = document.querySelector('.cart-count');
        const loginBtn = document.getElementById('loginBtn');
        const signupBtn = document.getElementById('signupBtn');
        const authModal = document.getElementById('authModal');
        const closeModal = document.getElementById('closeModal');
        const authTabs = document.querySelectorAll('.auth-tab');
        const loginForm = document.getElementById('loginForm');
        const signupForm = document.getElementById('signupForm');
        const themeToggle = document.getElementById('themeToggle');
        const chatButton = document.getElementById('chatButton');
        const chatWindow = document.getElementById('chatWindow');
        const closeChat = document.getElementById('closeChat');
        const chatMessages = document.getElementById('chatMessages');
        const chatInput = document.getElementById('chatInput');
        const sendMessage = document.getElementById('sendMessage');

        // Cart state
        let cart = [];
        let isLoggedIn = false;

        // Initialize the page
        function init() {
            renderProducts();
            loadCartFromStorage();
            updateCartUI();
            setupEventListeners();
        }

        // Render products to the grid
        function renderProducts() {
            productsGrid.innerHTML = '';
            products.forEach(product => {
                const productCard = document.createElement('div');
                productCard.className = 'product-card';
                productCard.innerHTML = `
                    <img src="${product.image}" alt="${product.name}" class="product-image">
                    <div class="product-info">
                        <h3 class="product-title">${product.name}</h3>
                        <p class="product-description">${product.description}</p>
                        <div class="product-price">$${product.price.toFixed(2)}</div>
                        <div class="product-actions">
                            <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
                            <button class="view-details">Details</button>
                        </div>
                    </div>
                `;
                productsGrid.appendChild(productCard);
            });
        }

        // Set up event listeners
        function setupEventListeners() {
            // Cart toggle
            cartIcon.addEventListener('click', () => {
                cartSidebar.classList.add('open');
            });

            closeCart.addEventListener('click', () => {
                cartSidebar.classList.remove('open');
            });

            // Add to cart buttons
            productsGrid.addEventListener('click', (e) => {
                if (e.target.classList.contains('add-to-cart')) {
                    const productId = parseInt(e.target.getAttribute('data-id'));
                    addToCart(productId);
                }
            });

            // Auth modals
            loginBtn.addEventListener('click', () => {
                authModal.style.display = 'flex';
                document.getElementById('loginForm').classList.remove('d-none');
                document.getElementById('signupForm').classList.add('d-none');
                authTabs[0].classList.add('active');
                authTabs[1].classList.remove('active');
            });

            signupBtn.addEventListener('click', () => {
                authModal.style.display = 'flex';
                document.getElementById('loginForm').classList.add('d-none');
                document.getElementById('signupForm').classList.remove('d-none');
                authTabs[0].classList.remove('active');
                authTabs[1].classList.add('active');
            });

            closeModal.addEventListener('click', () => {
                authModal.style.display = 'none';
            });

            // Auth tabs
            authTabs.forEach(tab => {
                tab.addEventListener('click', () => {
                    const tabName = tab.getAttribute('data-tab');
                    authTabs.forEach(t => t.classList.remove('active'));
                    tab.classList.add('active');
                    
                    if (tabName === 'login') {
                        loginForm.classList.remove('d-none');
                        signupForm.classList.add('d-none');
                    } else {
                        loginForm.classList.add('d-none');
                        signupForm.classList.remove('d-none');
                    }
                });
            });

            // Auth forms
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                // Simulate login
                isLoggedIn = true;
                authModal.style.display = 'none';
                updateAuthUI();
            });

            signupForm.addEventListener('submit', (e) => {
                e.preventDefault();
                // Simulate signup
                isLoggedIn = true;
                authModal.style.display = 'none';
                updateAuthUI();
            });

            // Theme toggle
            themeToggle.addEventListener('click', () => {
                document.body.classList.toggle('dark-mode');
                if (document.body.classList.contains('dark-mode')) {
                    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
                } else {
                    themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
                }
            });

            // Chat widget
            chatButton.addEventListener('click', () => {
                chatWindow.style.display = 'flex';
            });

            closeChat.addEventListener('click', () => {
                chatWindow.style.display = 'none';
            });

            sendMessage.addEventListener('click', sendChatMessage);
            chatInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    sendChatMessage();
                }
            });
        }

        // Cart functionality
        function addToCart(productId) {
            const product = products.find(p => p.id === productId);
            const existingItem = cart.find(item => item.id === productId);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    ...product,
                    quantity: 1
                });
            }
            
            updateCartUI();
            saveCartToStorage();
        }

        function updateCartUI() {
            cartItems.innerHTML = '';
            let total = 0;
            let count = 0;
            
            cart.forEach(item => {
                const itemTotal = item.price * item.quantity;
                total += itemTotal;
                count += item.quantity;
                
                const cartItem = document.createElement('div');
                cartItem.className = 'cart-item';
                cartItem.innerHTML = `
                    <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                    <div class="cart-item-details">
                        <h4 class="cart-item-title">${item.name}</h4>
                        <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                        <div class="cart-item-actions">
                            <button class="quantity-btn decrease" data-id="${item.id}">-</button>
                            <span class="item-quantity">${item.quantity}</span>
                            <button class="quantity-btn increase" data-id="${item.id}">+</button>
                            <button class="remove-item" data-id="${item.id}">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                `;
                cartItems.appendChild(cartItem);
            });
            
            cartTotal.textContent = `Total: $${total.toFixed(2)}`;
            cartCount.textContent = count;
            
            // Add event listeners to cart item buttons
            document.querySelectorAll('.increase').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const id = parseInt(e.target.getAttribute('data-id'));
                    const item = cart.find(item => item.id === id);
                    item.quantity += 1;
                    updateCartUI();
                    saveCartToStorage();
                });
            });
            
            document.querySelectorAll('.decrease').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const id = parseInt(e.target.getAttribute('data-id'));
                    const item = cart.find(item => item.id === id);
                    if (item.quantity > 1) {
                        item.quantity -= 1;
                    } else {
                        cart = cart.filter(item => item.id !== id);
                    }
                    updateCartUI();
                    saveCartToStorage();
                });
            });
            
            document.querySelectorAll('.remove-item').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const id = parseInt(e.target.closest('.remove-item').getAttribute('data-id'));
                    cart = cart.filter(item => item.id !== id);
                    updateCartUI();
                    saveCartToStorage();
                });
            });
        }

        function saveCartToStorage() {
            localStorage.setItem('cart', JSON.stringify(cart));
        }

        function loadCartFromStorage() {
            const savedCart = localStorage.getItem('cart');
            if (savedCart) {
                cart = JSON.parse(savedCart);
            }
        }

        function updateAuthUI() {
            if (isLoggedIn) {
                document.querySelector('.auth-buttons').innerHTML = `
                    <button id="logoutBtn">Logout</button>
                `;
                document.getElementById('logoutBtn').addEventListener('click', () => {
                    isLoggedIn = false;
                    updateAuthUI();
                });
            } else {
                document.querySelector('.auth-buttons').innerHTML = `
                    <button id="loginBtn">Login</button>
                    <button id="signupBtn">Sign Up</button>
                `;
                // Reattach event listeners
                document.getElementById('loginBtn').addEventListener('click', () => {
                    authModal.style.display = 'flex';
                    document.getElementById('loginForm').classList.remove('d-none');
                    document.getElementById('signupForm').classList.add('d-none');
                    authTabs[0].classList.add('active');
                    authTabs[1].classList.remove('active');
                });
                document.getElementById('signupBtn').addEventListener('click', () => {
                    authModal.style.display = 'flex';
                    document.getElementById('loginForm').classList.add('d-none');
                    document.getElementById('signupForm').classList.remove('d-none');
                    authTabs[0].classList.remove('active');
                    authTabs[1].classList.add('active');
                });
            }
        }

        // AI Chat functionality
        function sendChatMessage() {
            const message = chatInput.value.trim();
            if (message === '') return;
            
            // Add user message
            addMessageToChat(message, 'user');
            chatInput.value = '';
            
            // Simulate AI response (in a real app, this would call an API)
            setTimeout(() => {
                let response = '';
                if (message.toLowerCase().includes('product') || message.toLowerCase().includes('item')) {
                    response = "We have a wide range of handmade products from skilled artisans. Is there something specific you're looking for?";
                } else if (message.toLowerCase().includes('shipping') || message.toLowerCase().includes('delivery')) {
                    response = "We offer worldwide shipping. Standard delivery takes 5-7 business days, and express shipping is available for an additional fee.";
                } else if (message.toLowerCase().includes('price') || message.toLowerCase().includes('cost')) {
                    response = "Our products are priced based on the materials used and the time taken to create them. Each product page has detailed pricing information.";
                } else if (message.toLowerCase().includes('return') || message.toLowerCase().includes('exchange')) {
                    response = "We accept returns within 30 days of purchase for items in original condition. Please contact our support team for assistance.";
                } else {
                    response = "I'm here to help you with any questions about our artisan products, shipping, returns, or anything else about our marketplace!";
                }
                
                addMessageToChat(response, 'bot');
            }, 1000);
        }

        function addMessageToChat(message, sender) {
            const messageElement = document.createElement('div');
            messageElement.className = `message ${sender}-message`;
            messageElement.textContent = message;
            chatMessages.appendChild(messageElement);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }

        // Initialize the application
        init();