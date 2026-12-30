
// ============================================
// GADGET HUB KENYA - COMPLETE STORE SCRIPT
// ============================================

const WHATSAPP_NUMBER = "254111676594";

// ============================================
// PRODUCT LIST WITH DETAILS AND SPECIFICATIONS
// ============================================

const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        category: "Audio",
        price: 2500,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
        description: "Enjoy your favourite music, podcasts and calls without the inconvenience of tangled wires. These wireless headphones are a practical everyday audio companion.",
        benefits: "A convenient choice for commuting, studying, working and relaxing. Enjoy cable-free listening and a comfortable over-ear design.",
        specifications: [
            ["Connectivity", "Wireless Bluetooth"],
            ["Design", "Over-ear headphones"],
            ["Microphone", "Built-in microphone"],
            ["Charging", "Rechargeable"],
            ["Compatibility", "Compatible Bluetooth devices"],
            ["Use", "Music, calls and entertainment"]
        ]
    },
    {
        id: 2,
        name: "Smart Watch",
        category: "Smart Devices",
        price: 3500,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
        description: "Bring convenience to your wrist with a stylish smartwatch designed to complement your everyday routine.",
        benefits: "A practical accessory for keeping track of selected daily activities and conveniently accessing compatible smart features without constantly reaching for your phone.",
        specifications: [
            ["Display", "Digital smartwatch display"],
            ["Connectivity", "Wireless connectivity"],
            ["Design", "Modern wristwatch design"],
            ["Functions", "Smart notifications and activity features"],
            ["Charging", "Rechargeable battery"],
            ["Compatibility", "Compatible smartphones"]
        ]
    },
    {
        id: 3,
        name: "Wireless Charger",
        category: "Accessories",
        price: 1800,
        image: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=600",
        description: "Enjoy a more convenient charging experience with a wireless charging accessory designed for compatible smartphones and devices.",
        benefits: "Reduce cable clutter on your desk or bedside table. Simply position a compatible device on the charging surface.",
        specifications: [
            ["Charging type", "Wireless charging"],
            ["Connection", "Wireless charging surface"],
            ["Design", "Compact and convenient"],
            ["Usage", "Home, office and bedside"],
            ["Compatibility", "Supported wireless-charging devices"],
            ["Operation", "Place compatible device on charger"]
        ]
    },
    {
        id: 4,
        name: "Laptop",
        category: "Computers",
        price: 45000,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600",
        description: "A versatile computing companion for productivity, learning, business tasks and everyday digital activities.",
        benefits: "A practical investment for students, professionals and business owners who need a computer for working, studying, browsing and managing everyday tasks.",
        specifications: [
            ["Device type", "Portable laptop computer"],
            ["Display", "Laptop screen"],
            ["Keyboard", "Integrated keyboard"],
            ["Connectivity", "Wireless and wired connectivity"],
            ["Usage", "Work, study and entertainment"],
            ["Operating system", "Confirm with seller before purchase"]
        ]
    },
    {
        id: 5,
        name: "Bluetooth Speaker",
        category: "Audio",
        price: 2800,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600",
        description: "Take your entertainment up a notch with a convenient Bluetooth speaker for enjoying music and audio wherever you go.",
        benefits: "A great option for personal entertainment, small gatherings and relaxing at home. Wireless connectivity makes connecting compatible devices simple.",
        specifications: [
            ["Connectivity", "Bluetooth"],
            ["Audio", "Wireless sound playback"],
            ["Design", "Portable speaker design"],
            ["Power", "Rechargeable (confirm model)"],
            ["Compatibility", "Bluetooth-enabled devices"],
            ["Usage", "Music and audio entertainment"]
        ]
    },
    {
        id: 6,
        name: "Power Bank",
        category: "Accessories",
        price: 2200,
        image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=600",
        description: "Keep a convenient backup power source close at hand when your phone or other compatible device needs charging.",
        benefits: "A useful everyday companion for travelling, working and busy days when access to a wall socket is limited.",
        specifications: [
            ["Product type", "Portable power bank"],
            ["Charging", "USB charging output"],
            ["Design", "Portable and compact"],
            ["Usage", "Backup device charging"],
            ["Compatibility", "Compatible USB-charging devices"],
            ["Convenience", "Useful for travel and everyday use"]
        ]
    }
];

// ============================================
// RESTORE SAVED CART
// ============================================

let cart = [];

try {
    cart = JSON.parse(localStorage.getItem("gadgetHubCart")) || [];

    if (!Array.isArray(cart)) {
        cart = [];
    }
} catch (error) {
    cart = [];
}

let currentCategory = "All";
let cartIsOpen = false;
let selectedLocation = "";

// ============================================
// SAVE CART
// ============================================

function saveCart() {
    localStorage.setItem("gadgetHubCart", JSON.stringify(cart));
}

// ============================================
// DISPLAY PRODUCTS
// ============================================

function renderProducts() {
    const productGrid = document.getElementById("product-grid");

    if (!productGrid) return;

    const searchInput = document.getElementById("search");

    const searchTerm = searchInput
        ? searchInput.value.toLowerCase()
        : "";

    const filteredProducts = products.filter(product => {
        const matchesCategory =
            currentCategory === "All" ||
            product.category === currentCategory;

        const matchesSearch =
            product.name.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm);

        return matchesCategory && matchesSearch;
    });

    productGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card">

            <img
                src="${product.image}"
                alt="${product.name}"
                onclick="openProductDetails(${product.id})"
                style="cursor:pointer;"
                title="Click to view product details"
            >

            <h3>${product.name}</h3>

            <p>
                KSh ${product.price.toLocaleString("en-KE")}
            </p>

            <button
                onclick="openProductDetails(${product.id})"
                style="
                    background:#1769aa;
                    color:white;
                    padding:10px 15px;
                    border:none;
                    border-radius:5px;
                    cursor:pointer;
                    margin-bottom:8px;
                    width:100%;
                "
            >
                View Product Details
            </button>

            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>

        </div>
    `).join("");
}

// ============================================
// PRODUCT DETAILS POPUP
// ============================================

function createProductDetailsModal() {

    if (document.getElementById("product-details-modal")) {
        return;
    }

    const modal = document.createElement("div");

    modal.id = "product-details-modal";

    modal.style.cssText = `
        display:none;
        position:fixed;
        inset:0;
        z-index:3000;
        background:rgba(0,0,0,0.75);
        justify-content:center;
        align-items:center;
        padding:15px;
        box-sizing:border-box;
    `;

    modal.innerHTML = `
        <div id="product-details-content" style="
            background:white;
            width:100%;
            max-width:650px;
            max-height:90vh;
            overflow-y:auto;
            border-radius:14px;
            padding:22px;
            box-sizing:border-box;
            position:relative;
            color:#222;
        ">

            <button
                onclick="closeProductDetails()"
                aria-label="Close product details"
                style="
                    position:absolute;
                    top:12px;
                    right:12px;
                    width:38px;
                    height:38px;
                    border:none;
                    border-radius:50%;
                    background:#eeeeee;
                    font-size:23px;
                    cursor:pointer;
                    z-index:2;
                "
            >
                &times;
            </button>

            <div id="product-details-body"></div>

        </div>
    `;

    document.body.appendChild(modal);

    modal.addEventListener("click", function(event) {
        if (event.target === modal) {
            closeProductDetails();
        }
    });
}

// ============================================
// OPEN PRODUCT DETAILS
// ============================================

function openProductDetails(id) {

    const product = products.find(item => item.id === id);

    if (!product) return;

    createProductDetailsModal();

    const modal = document.getElementById("product-details-modal");

    const body = document.getElementById("product-details-body");

    body.innerHTML = `

        <img
            src="${product.image}"
            alt="${product.name}"
            style="
                width:100%;
                max-height:260px;
                object-fit:contain;
                border-radius:10px;
                background:#f5f5f5;
                margin-bottom:15px;
            "
        >

        <h2 style="
            margin:5px 0 8px;
            font-size:25px;
            color:#172b4d;
        ">
            ${product.name}
        </h2>

        <p style="
            display:inline-block;
            background:#e8f1ff;
            color:#1769aa;
            padding:6px 12px;
            border-radius:20px;
            font-size:13px;
            font-weight:bold;
        ">
            ${product.category}
        </p>

        <h2 style="
            color:#128c45;
            font-size:26px;
            margin:12px 0;
        ">
            KSh ${product.price.toLocaleString("en-KE")}
        </h2>

        <h3>Product Description</h3>

        <p style="
            line-height:1.7;
            color:#555;
            font-size:15px;
        ">
            ${product.description}
        </p>

        <hr style="border:0;border-top:1px solid #eee;margin:20px 0;">

        <h3 style="color:#172b4d;">
            Product Specifications
        </h3>

        <table style="
            width:100%;
            border-collapse:collapse;
            margin-top:12px;
            font-size:14px;
        ">

            <tbody>

                ${product.specifications.map(spec => `
                    <tr>
                        <td style="
                            padding:11px 8px;
                            border-bottom:1px solid #eee;
                            font-weight:bold;
                            width:38%;
                            color:#333;
                        ">
                            ${spec[0]}
                        </td>

                        <td style="
                            padding:11px 8px;
                            border-bottom:1px solid #eee;
                            color:#555;
                        ">
                            ${spec[1]}
                        </td>
                    </tr>
                `).join("")}

            </tbody>

        </table>

        <div style="
            background:#f0f8f3;
            border-left:4px solid #128c45;
            padding:15px;
            border-radius:7px;
            margin-top:22px;
        ">

            <h3 style="
                color:#128c45;
                margin-top:0;
            ">
                Why This Is a Good Purchase
            </h3>

            <p style="
                line-height:1.7;
                color:#444;
                margin-bottom:0;
                font-size:15px;
            ">
                ${product.benefits}
            </p>

        </div>

        <button
            onclick="addProductFromDetails(${product.id})"
            style="
                width:100%;
                padding:15px;
                background:#128c45;
                color:white;
                border:none;
                border-radius:7px;
                font-size:16px;
                font-weight:bold;
                cursor:pointer;
                margin-top:22px;
            "
        >
            Add to Cart - KSh ${product.price.toLocaleString("en-KE")}
        </button>

        <button
            onclick="closeProductDetails()"
            style="
                width:100%;
                padding:12px;
                background:#eeeeee;
                color:#333;
                border:none;
                border-radius:7px;
                cursor:pointer;
                margin-top:10px;
            "
        >
            Continue Shopping
        </button>

    `;

    modal.style.display = "flex";

    document.body.style.overflow = "hidden";
}

// ============================================
// ADD PRODUCT FROM DETAILS POPUP
// ============================================

function addProductFromDetails(id) {

    addToCart(id);

    closeProductDetails();
}

// ============================================
// CLOSE PRODUCT DETAILS
// ============================================

function closeProductDetails() {

    const modal = document.getElementById("product-details-modal");

    if (modal) {
        modal.style.display = "none";
    }

    document.body.style.overflow = "";
}

// ============================================
// CATEGORY FILTER
// ============================================

function filterProducts(category, button) {

    currentCategory = category;

    document.querySelectorAll(".category-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    if (button) {
        button.classList.add("active");
    }

    renderProducts();
}

// ============================================
// ADD TO CART
// ============================================

function addToCart(id) {

    const product = products.find(item => item.id === id);

    if (!product) return;

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCart();

    updateCart();
}

// ============================================
// CHANGE QUANTITY
// ============================================

function changeQuantity(id, amount) {

    const item = cart.find(product => product.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== id);
    }

    saveCart();

    updateCart();
}

// ============================================
// REMOVE ONE PRODUCT
// ============================================

function removeFromCart(id) {

    cart = cart.filter(product => product.id !== id);

    saveCart();

    updateCart();
}

// ============================================
// CLEAR ENTIRE CART
// ============================================

function clearCart() {

    if (cart.length === 0) {
        alert("Your cart is already empty.");
        return;
    }

    const confirmClear = confirm(
        "Are you sure you want to remove all products from your cart?"
    );

    if (confirmClear) {
        cart = [];

        saveCart();

        updateCart();
    }
}

// ============================================
// UPDATE CART DISPLAY
// ============================================

function updateCart() {

    const cartItems = document.getElementById("cart-items");

    const cartCount = document.getElementById("cart-count");

    const cartTotal = document.getElementById("cart-total");

    const totalQuantity = cart.reduce(
        (total, item) => total + item.quantity, 0
    );

    const totalPrice = cart.reduce(
        (total, item) => total + item.price * item.quantity, 0
    );

    if (cartCount) {
        cartCount.textContent = totalQuantity;
    }

    if (cartTotal) {
        cartTotal.textContent =
            "KSh " + totalPrice.toLocaleString("en-KE");
    }

    if (cartItems) {

        cartItems.innerHTML = cart.length

            ? cart.map(item => `
                <div class="cart-line">

                    <img
                        src="${item.image}"
                        alt="${item.name}"
                        class="cart-product-image"
                    >

                    <div class="cart-product-details">

                        <strong>${item.name}</strong>

                        <p>
                            KSh ${item.price.toLocaleString("en-KE")} each
                        </p>

                        <div class="quantity-controls">

                            <button onclick="changeQuantity(${item.id}, -1)">
                                −
                            </button>

                            <strong>${item.quantity}</strong>

                            <button onclick="changeQuantity(${item.id}, 1)">
                                +
                            </button>

                        </div>

                        <p>
                            Subtotal: KSh ${(item.price * item.quantity).toLocaleString("en-KE")}
                        </p>

                        <button onclick="removeFromCart(${item.id})">
                            Remove
                        </button>

                    </div>

                </div>
            `).join("") + `

                <button
                    onclick="clearCart()"
                    style="
                        margin-top:15px;
                        padding:12px;
                        width:100%;
                        background:#c62828;
                        color:white;
                        border:none;
                        border-radius:5px;
                        cursor:pointer;
                    "
                >
                    Clear Entire Cart
                </button>

            `

            : "<p>Your cart is empty.</p>";
    }
}

// ============================================
// OPEN AND CLOSE CART
// ============================================

function toggleCart(forceState) {

    const cartPanel = document.getElementById("cart-panel");

    const cartOverlay = document.getElementById("cart-overlay");

    if (!cartPanel) {
        alert("The cart panel could not be found.");
        return;
    }

    cartIsOpen = typeof forceState === "boolean"
        ? forceState
        : !cartIsOpen;

    cartPanel.style.position = "fixed";
    cartPanel.style.top = "0";
    cartPanel.style.right = "0";
    cartPanel.style.width = "min(400px, 90vw)";
    cartPanel.style.height = "100vh";
    cartPanel.style.overflowY = "auto";
    cartPanel.style.backgroundColor = "#ffffff";
    cartPanel.style.zIndex = "1001";
    cartPanel.style.boxSizing = "border-box";
    cartPanel.style.padding = "20px";
    cartPanel.style.transition = "transform 0.3s ease";

    cartPanel.style.transform = cartIsOpen
        ? "translateX(0)"
        : "translateX(110%)";

    cartPanel.style.visibility = "visible";

    cartPanel.style.pointerEvents = cartIsOpen ? "auto" : "none";

    if (cartOverlay) {

        cartOverlay.style.position = "fixed";
        cartOverlay.style.inset = "0";
        cartOverlay.style.backgroundColor = "rgba(0,0,0,0.5)";
        cartOverlay.style.zIndex = "1000";

        cartOverlay.style.display = cartIsOpen ? "block" : "none";
    }
}

// ============================================
// CREATE CUSTOMER CHECKOUT FORM
// ============================================

function createCheckoutForm() {

    if (document.getElementById("checkout-modal")) return;

    const modal = document.createElement("div");

    modal.id = "checkout-modal";

    modal.style.cssText = `
        display:none;
        position:fixed;
        inset:0;
        z-index:2000;
        background:rgba(0,0,0,0.65);
        justify-content:center;
        align-items:center;
        padding:15px;
        overflow-y:auto;
    `;

    modal.innerHTML = `
        <div style="
            background:white;
            width:100%;
            max-width:480px;
            padding:25px;
            border-radius:12px;
            box-sizing:border-box;
            max-height:90vh;
            overflow-y:auto;
        ">

            <h2 style="margin-top:0;">Customer Checkout</h2>

            <p>Please enter your details for home delivery.</p>

            <form id="customer-checkout-form">

                <label for="customer-name">Full Name</label>

                <input
                    id="customer-name"
                    type="text"
                    required
                    placeholder="Enter your full name"
                    style="width:100%;padding:12px;margin:7px 0 15px;box-sizing:border-box;"
                >

                <label for="customer-phone">Phone Number</label>

                <input
                    id="customer-phone"
                    type="tel"
                    required
                    placeholder="e.g. 0712345678"
                    style="width:100%;padding:12px;margin:7px 0 15px;box-sizing:border-box;"
                >

                <label for="customer-town">County / Town</label>

                <input
                    id="customer-town"
                    type="text"
                    required
                    placeholder="e.g. Thika, Kiambu"
                    style="width:100%;padding:12px;margin:7px 0 15px;box-sizing:border-box;"
                >

                <label for="customer-address">Delivery Address</label>

                <textarea
                    id="customer-address"
                    required
                    rows="3"
                    placeholder="Estate, street, building or nearby landmark"
                    style="width:100%;padding:12px;margin:7px 0 15px;box-sizing:border-box;"
                ></textarea>

                <hr>

                <h3>Share Your Delivery Location</h3>

                <p style="font-size:14px;color:#555;">
                    Help us find your home easily by sharing your location.
                </p>

                <button
                    type="button"
                    id="get-customer-location"
                    style="width:100%;padding:13px;background:#1769aa;color:white;border:none;border-radius:6px;cursor:pointer;"
                >
                    📍 Use My Current Location
                </button>

                <p
                    id="location-status"
                    style="font-size:13px;margin:10px 0;color:#555;"
                >
                    No location selected yet.
                </p>

                <label for="maps-location-link">
                    Or paste your Google Maps location link
                </label>

                <input
                    id="maps-location-link"
                    type="url"
                    placeholder="Paste your Google Maps link here"
                    style="width:100%;padding:12px;margin:7px 0 15px;box-sizing:border-box;"
                >

                <div
                    id="checkout-order-summary"
                    style="background:#f4f4f4;padding:12px;border-radius:8px;margin-bottom:15px;"
                ></div>

                <button
                    type="submit"
                    style="width:100%;padding:14px;background:#128c45;color:white;border:none;border-radius:6px;font-weight:bold;cursor:pointer;"
                >
                    Place Order via WhatsApp
                </button>

                <button
                    type="button"
                    id="close-checkout"
                    style="width:100%;padding:12px;margin-top:10px;background:#ddd;border:none;border-radius:6px;cursor:pointer;"
                >
                    Cancel
                </button>

            </form>
        </div>
    `;

    document.body.appendChild(modal);

    document.getElementById("close-checkout").addEventListener(
        "click",
        closeCheckout
    );

    document.getElementById("get-customer-location").addEventListener(
        "click",
        getCustomerLocation
    );

    document.getElementById("maps-location-link").addEventListener(
        "input",
        function() {

            selectedLocation = "";

            document.getElementById("location-status").textContent =
                "Google Maps link entered. It will be included with your order.";
        }
    );

    modal.addEventListener("click", function(event) {

        if (event.target === modal) {
            closeCheckout();
        }
    });

    document.getElementById("customer-checkout-form").addEventListener(
        "submit",
        submitCustomerOrder
    );
}

// ============================================
// GET CUSTOMER'S CURRENT LOCATION
// ============================================

function getCustomerLocation() {

    const status = document.getElementById("location-status");

    if (!navigator.geolocation) {

        status.textContent =
            "Your browser does not support location sharing. Please paste a Google Maps link instead.";

        return;
    }

    status.textContent = "Getting your location. Please wait...";

    navigator.geolocation.getCurrentPosition(

        function(position) {

            const latitude = position.coords.latitude;

            const longitude = position.coords.longitude;

            selectedLocation =
                "https://www.google.com/maps?q=" +
                latitude + "," + longitude;

            document.getElementById("maps-location-link").value = "";

            status.innerHTML =
                "Location successfully captured! " +
                '<a href="' + selectedLocation +
                '" target="_blank" rel="noopener">View your map pin</a>';
        },

        function(error) {

            selectedLocation = "";

            let errorMessage =
                "Unable to get your location. Please paste a Google Maps link instead.";

            if (error.code === 1) {

                errorMessage =
                    "Location permission was denied. Allow location access in your browser or paste a Google Maps link.";

            } else if (error.code === 3) {

                errorMessage =
                    "Location request timed out. Please try again or paste a Google Maps link.";
            }

            status.textContent = errorMessage;
        },

        {
            enableHighAccuracy: true,
            timeout: 15000,
            maximumAge: 0
        }
    );
}

// ============================================
// OPEN CHECKOUT
// ============================================

function checkout() {

    if (cart.length === 0) {

        alert("Your cart is empty. Please add products first.");

        return;
    }

    createCheckoutForm();

    const summary = document.getElementById("checkout-order-summary");

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    summary.innerHTML = `
        <strong>Your Order</strong>

        <ul>
            ${cart.map(item => `
                <li>
                    ${item.name} × ${item.quantity}
                    — KSh ${(item.price * item.quantity).toLocaleString("en-KE")}
                </li>
            `).join("")}
        </ul>

        <strong>Total: KSh ${total.toLocaleString("en-KE")}</strong>
    `;

    selectedLocation = "";

    document.getElementById("location-status").textContent =
        "No location selected yet.";

    document.getElementById("maps-location-link").value = "";

    document.getElementById("checkout-modal").style.display = "flex";

    toggleCart(false);
}

// ============================================
// CLOSE CHECKOUT
// ============================================

function closeCheckout() {

    const modal = document.getElementById("checkout-modal");

    if (modal) {
        modal.style.display = "none";
    }
}

// ============================================
// SUBMIT CUSTOMER ORDER TO WHATSAPP
// ============================================

function submitCustomerOrder(event) {

    event.preventDefault();

    if (cart.length === 0) {

        alert("Your cart is empty.");

        closeCheckout();

        return;
    }

    const customerName =
        document.getElementById("customer-name").value.trim();

    const customerPhone =
        document.getElementById("customer-phone").value.trim();

    const customerTown =
        document.getElementById("customer-town").value.trim();

    const customerAddress =
        document.getElementById("customer-address").value.trim();

    const pastedMapLink =
        document.getElementById("maps-location-link").value.trim();

    const deliveryLocation = pastedMapLink || selectedLocation;

    if (!customerName || !customerPhone || !customerTown || !customerAddress) {

        alert("Please complete all the customer details.");

        return;
    }

    if (!deliveryLocation) {

        alert("Please share your delivery location using the location button or paste a Google Maps link.");

        return;
    }

    if (pastedMapLink) {

        try {

            const mapURL = new URL(pastedMapLink);

            const allowedMapHosts = [
                "google.com",
                "www.google.com",
                "maps.google.com",
                "maps.app.goo.gl",
                "goo.gl"
            ];

            const validMapLink =
                allowedMapHosts.includes(mapURL.hostname) ||
                mapURL.hostname.endsWith(".google.com");

            if (!["https:", "http:"].includes(mapURL.protocol) || !validMapLink) {

                alert("Please enter a valid Google Maps location link.");

                return;
            }

        } catch (error) {

            alert("Please enter a valid Google Maps location link.");

            return;
        }
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    let message = "NEW ORDER - GADGET HUB KENYA\n\n";

    message += "CUSTOMER DETAILS\n";

    message += "Name: " + customerName + "\n";

    message += "Phone: " + customerPhone + "\n";

    message += "Town/County: " + customerTown + "\n";

    message += "Delivery Address: " + customerAddress + "\n";

    message += "Delivery Location: " + deliveryLocation + "\n\n";

    message += "ORDER DETAILS\n";

    cart.forEach(item => {

        message +=
            item.name + " x " + item.quantity +
            " = KSh " +
            (item.price * item.quantity).toLocaleString("en-KE") +
            "\n";
    });

    message += "\nTOTAL: KSh " + total.toLocaleString("en-KE");

    message += "\n\nPlease confirm availability and delivery arrangements.";

    const whatsappLink =
        "https://wa.me/" +
        WHATSAPP_NUMBER +
        "?text=" +
        encodeURIComponent(message);

    window.open(whatsappLink, "_blank");

    closeCheckout();
}

// ============================================
// CONTACT WHATSAPP LINK
// ============================================

const contactWhatsApp = document.getElementById("contact-whatsapp");

if (contactWhatsApp) {

    contactWhatsApp.href = "https://wa.me/" + WHATSAPP_NUMBER;
}

// ============================================
// CART OVERLAY AND KEYBOARD CONTROLS
// ============================================

document.addEventListener("DOMContentLoaded", function() {

    const overlay = document.getElementById("cart-overlay");

    if (overlay) {

        overlay.addEventListener("click", function() {

            toggleCart(false);
        });
    }

    document.addEventListener("keydown", function(event) {

        if (event.key === "Escape") {

            if (cartIsOpen) {
                toggleCart(false);
            }

            closeCheckout();

            closeProductDetails();
        }
    });
});

// ============================================
// INITIALISE WEBSITE
// ============================================

createProductDetailsModal();

renderProducts();

updateCart();

// ============================================
// END OF GADGET HUB KENYA SCRIPT
// ============================================
