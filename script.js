
// ============================================================
// Part 1 Section A- Registration Page by Brianna Higgins
// ============================================================

/**
 * Basic email format checker
 * Very simple pattern: some text, @, some text, dot, some text
 */
function isValidEmail(email) {
    const emailPattern = /^\S+@\S+\.\S+$/;
    return emailPattern.test(email);
}

/**
 * Validates the registration form fields.
 * Checks for empty fields, email format, password length and match.
 */
let RegistrationData = JSON.parse(localStorage.getItem("RegistrationData")) || [];

function calculateAge(dob) {
	let birth = new Date(dob);
	let today = new Date();
	let age = today.getFullYear() - birth.getFullYear();
	let m = today.getMonth() - birth.getMonth();
	if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
		age--;
	}
	return age;
}

function validTRN(trn) {
	const pattern = /^\d{3}-\d{3}-\d{3}$/;
	return pattern.test(trn);
}

function registerUser() {
    let fname = document.getElementById("fname").value.trim();
    let lname = document.getElementById("lname").value.trim();
    let dob = document.getElementById("dob").value;
    let gender = document.getElementById("gender").value;
    let phone = document.getElementById("phone").value.trim();
    let email = document.getElementById("email").value.trim();
    let trn = document.getElementById("trn").value.trim();
    let password = document.getElementById("password").value;

    if (!fname || !lname || !dob || !gender || !phone || !email || !trn || !password) {
        alert("All fields are required!");
        return;
    }

    if (calculateAge(dob) < 18) {
	alert("You must be at least 18 years old to register.");
	return;
    }

    if (password.length < 8) {
	alert("Password must be at least 8 characters.");
	return;
    }

    if (!validTRN(trn)) {
	alert("TRN must be in the format 000-000-000");
	return;
    }

    if (calculateAge(dob) < 18) {
	alert("You must be at least 18 years old to register.");
	return;
    }


    let exists = RegistrationData.find(u => u.trn === trn);
    if (exists) {
	alert("TRN already registered!");
	return;
    }

    const newUser = {
	fname,
	lname,
	dob,
	gender,
	phone,
	email,
	trn,
	password,
	dateOfRegistration: new Date().toISOString(),
	cart: {},
	invoices: []
     };

     RegistrationData.push(newUser);
     localStorage.setItem("RegistrationData", JSON.stringify(RegistrationData));

     alert("Registration successful!");
     document.getElementById("regForm").reset();
     window.location.href = "login.html";
}

function setupRegistrationForm() {
	const regForm = document.getElementById("regForm");
	
	if (regForm) {
		regForm.addEventListener("submit", function (e) {
		  e.preventDefault();
		  registerUser();
		});
	}
}

// ======================================================
// Part 1 Section B - Login Page by Brianna Higgins
// ======================================================


let loginAttempts = 3;

function attemptLogin() {
	let trn = document.getElementById("loginTRN").value.trim();
	let password = document.getElementById("loginPassword").value;

	let users = JSON.parse(localStorage.getItem("RegistrationData")) || [];
	localStorage.setItem("loggedInUser", trn);

	let user = users.find(u => u.trn === trn && u.password === password);

	if (user) {

		localStorage.setItem("CurrentUserTRN", trn);

		alert("Login Successful!");
		window.location.href = "index.html";
	} else {
		loginAttempts--;

		if (loginAttempts <= 0) {
			alert("Account locked. Too many failed attempts.");
			window.location.href = "account_locked.html";
			return;
		}

		alert("Incorrect TRN or password. Attempts left: " + loginAttempts);
	}
}

function resetPassword() {
	let trn = document.getElementById("resetTRN").value.trim();
	let newPassword = document.getElementById("newPassword").value;

	let users = JSON.parse(localStorage.getItem("RegistrationData")) || [];

	let userIndex = users.findIndex(u => u.trn === trn);

	if (userIndex === -1) {
		alert("TRN not found.");
		return;
	}

	if (newPassword.length < 8) {
		alert("Password must be at least 8 characters.");
		return;
	}

	users[userIndex].password = newPassword;
	localStorage.setItem("RegistrationData", JSON.stringify(users));

	alert("Password reset successful!");
	window.location.href = "login.html"; 
}

// ==============================================
// Part 2 - Product Catalogue by Jervon Spencer
// ==============================================
// localStorage key for all products
const PRODUCT_STORAGE_KEY = "AllProducts";

// Default product list for Latest Car Rental
const defaultProducts = [
    {
        id: "axio2018",
        name: "Toyota Axio 2018",
        price: 8500,
        category: "sedan",
        description: "Automatic, air conditioning, fuel efficient. Perfect for city and highway trips.",
        image: "../Assets/images/axio.jpg"
    },
    {
        id: "vitz2013",
        name: "Toyota Vitz 2013",
        price: 7000,
        category: "compact",
        description: "Compact, easy to park, great on gas. Ideal for students and solo drivers.",
        image: "../Assets/images/vitz.jpg"
    },
    {
        id: "probox2017",
        name: "Toyota Probox 2017",
        price: 9000,
        category: "compact",
        description: "Spacious cargo area, comfortable ride. Good for families and small business use.",
        image: "../Assets/images/probox.jpeg"
    },
    {
        id: "corolla2020",
        name: "Toyota Corolla 2020",
        price: 10000,
        category: "sedan",
        description: "Modern sedan with premium comfort, Bluetooth audio, and advanced fuel efficiency.",
        image: "../Assets/images/corolla2020.jpg"
    },
    {
        id: "yaris2018",
        name: "Toyota Yaris 2018",
        price: 7500,
        category: "compact",
        description: "Compact, stylish, easy to drive and highly efficient — perfect for everyday use.",
        image: "../Assets/images/yaris2018.jpg"
    },

    // SUVs
    {
        id: "rav42018",
        name: "Toyota RAV4 2018",
        price: 14000,
        category: "suv",
        description: "Spacious SUV with strong performance, great for road trips and rough terrain.",
        image: "../Assets/images/rav4.jpg"
    },
    {
        id: "hondacrv2017",
        name: "Honda CR-V 2017",
        price: 13500,
        category: "suv",
        description: "Comfortable and reliable SUV with large cargo space and smooth handling.",
        image: "../Assets/images/honda-crv.jpg"
    },

    // Vans / People Movers
    {
        id: "noah2016",
        name: "Toyota Noah 2016",
        price: 16000,
        category: "van",
        description: "7-seater family van perfect for group travel, tours, and airport pickups.",
        image: "../Assets/images/noah2016.jpg"
    },
    
    // Luxury Option
    {
        id: "benzC300",
        name: "Mercedes-Benz C300",
        price: 30000,
        category: "luxury",
        description: "Luxury sedan offering top-tier comfort, performance, and premium travel experience.",
        image: "../Assets/images/benz-c300.jpg"
    }
];


/**
 * Loads the current product list from localStorage (AllProducts).
 * If none exists yet, it seeds AllProducts with defaultProducts.
 */
function loadProductsFromStorage() {
    const storedData = localStorage.getItem(PRODUCT_STORAGE_KEY);

    if (!storedData) {
        // Seed first-time products
        localStorage.setItem(PRODUCT_STORAGE_KEY, JSON.stringify(defaultProducts));
        return [...defaultProducts]; // return a fresh copy
    }

    try {
        const products = JSON.parse(storedData);

        // basic sanity check - should be a non-empty array
        if (Array.isArray(products) && products.length > 0) {
            return products;
        } else {
            // if something is off, reset to default
            localStorage.setItem(PRODUCT_STORAGE_KEY, JSON.stringify(defaultProducts));
            return [...defaultProducts];
        }
    } catch (err) {
        // if JSON is corrupted, reset to default
        localStorage.setItem(PRODUCT_STORAGE_KEY, JSON.stringify(defaultProducts));
        return [...defaultProducts];
    }
}

/**
 * Saves a given product array to localStorage under AllProducts.
 */
function saveProductsToStorage(productsArray) {
    localStorage.setItem(PRODUCT_STORAGE_KEY, JSON.stringify(productsArray));
}

/**
 * Renders the product catalogue into the products grid on index.html.
 * It builds each card using the product objects and keeps them in sync
 * with the Add to Cart buttons.
 */
function renderProductCatalog() {
    const productsGrid = document.querySelector('.products-grid');

    // If we’re not on the home/products page, do nothing.
    if (!productsGrid) {
        return;
    }

    // Get products from localStorage (or defaults)
    const products = loadProductsFromStorage();

    // Clear any existing content
    productsGrid.innerHTML = "";

    products.forEach(product => {
        const card = document.createElement('article');
        card.className = "product-card";

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <h3>${product.name}</h3>
            <p class="price">JMD $${product.price.toLocaleString()}</p>
            <p class="product-description">
                ${product.description}
            </p>
            <button
                class="btn add-to-cart"
                data-id="${product.id}"
                data-name="${product.name}"
                data-price="${product.price}">
                Add to Cart
            </button>
        `;

        productsGrid.appendChild(card);
    });

    // IMPORTANT: Attach click handlers to the new buttons
    setupAddToCartButtons();
}

// =======================================
// Part 3 - Cart Page by Tastroy James
// =======================================

// Global cart array & storage key
let cart = [];
const CART_STORAGE_KEY = "latestCarCart";

/**
 * Loads cart data from localStorage (if available)
 */
function loadCartFromStorage() {
    const storedCart = localStorage.getItem(CART_STORAGE_KEY);
    if (storedCart) {
        try {
            cart = JSON.parse(storedCart);
        } catch (e) {
            cart = [];
        }
    } else {
        cart = [];
    }
}

/**
 * Saves current cart data to localStorage
 */
function saveCartToStorage() {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
}

/**
 * Updates the cart counter in the navbar
 */
function updateCartCount() {
    loadCartFromStorage();

    const cartCountSpan = document.getElementById('cart-count');
    if (!cartCountSpan) return;

    let totalItems = 0;
    cart.forEach(item => {
        totalItems += item.quantity;
    });

    cartCountSpan.textContent = totalItems;
}

/**
 * Adds a car to the cart, or increases quantity if it already exists
 * @param {string} id 
 * @param {string} name 
 * @param {number} price 
 */
function addToCart(id, name, price) {
    // ensure latest data from storage
    loadCartFromStorage();

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: id,
            name: name,
            price: price,
            quantity: 1
        });
    }

    saveCartToStorage();
    updateCartCount();
    alert(name + " was added to your cart.");
}

/**
 * Handles click events on all 'Add to Cart' buttons
 */
function setupAddToCartButtons() {
    const addButtons = document.querySelectorAll('.add-to-cart');

    if (!addButtons || addButtons.length === 0) {
        return; // not on products page
    }

    addButtons.forEach(button => {
        button.addEventListener('click', function () {
            const id = this.getAttribute('data-id');
            const name = this.getAttribute('data-name');
            const price = Number(this.getAttribute('data-price'));

            addToCart(id, name, price);
        });
    });
}


/**
 * Calculates subtotal, discount, tax, and total for the cart.
 * Discount rule (example): 10% off if subtotal >= 30,000 JMD.
 * Tax: 15% of (subtotal - discount).
 */
function getCartTotals() {
    let subtotal = 0;

    cart.forEach(item => {
        subtotal += item.price * item.quantity;
    });

    let discount = 0;
    if (subtotal >= 30000) {
        discount = subtotal * 0.10; // 10% discount
    }

    const taxableAmount = subtotal - discount;
    const tax = taxableAmount * 0.15; // 15% tax
    const total = taxableAmount + tax;

    return {
        subtotal: subtotal,
        discount: discount,
        tax: tax,
        total: total
    };
}

/**
 * Renders the cart items into the cart table.
 */
function renderCart() {
    const tbody = document.getElementById('cart-body');
    const subtotalSpan = document.getElementById('cart-subtotal');
    const discountSpan = document.getElementById('cart-discount');
    const taxSpan = document.getElementById('cart-tax');
    const totalSpan = document.getElementById('cart-total');

    // If we're not on the cart page, exit quietly
    if (!tbody || !subtotalSpan || !discountSpan || !taxSpan || !totalSpan) {
        return;
    }

    loadCartFromStorage();

    // Clear existing rows
    tbody.innerHTML = "";

    if (cart.length === 0) {
        const row = document.createElement('tr');
        const cell = document.createElement('td');
        cell.colSpan = 4;
        cell.textContent = "Your cart is empty.";
        row.appendChild(cell);
        tbody.appendChild(row);

        subtotalSpan.textContent = "0";
        discountSpan.textContent = "0";
        taxSpan.textContent = "0";
        totalSpan.textContent = "0";
        return;
    }

    // Build table rows
    cart.forEach(item => {
        const row = document.createElement('tr');

        // Vehicle name
        const nameCell = document.createElement('td');
        nameCell.textContent = item.name;
        row.appendChild(nameCell);

        // Price per day
        const priceCell = document.createElement('td');
        priceCell.textContent = item.price.toFixed(2);
        row.appendChild(priceCell);

        // Quantity / days (editable)
        const qtyCell = document.createElement('td');
        const qtyInput = document.createElement('input');
        qtyInput.type = "number";
        qtyInput.min = "1";
        qtyInput.value = item.quantity;
        qtyInput.classList.add('cart-qty-input');

        // When quantity changes, update cart and re-render totals
        qtyInput.addEventListener('change', function () {
            let newQty = Number(this.value);

            // Basic validation: if NaN or < 1, reset to 1
            if (isNaN(newQty) || newQty < 1) {
                newQty = 1;
                this.value = "1";
            }

            item.quantity = newQty;
            saveCartToStorage();
            updateCartCount();
            renderCart();
        });

        qtyCell.appendChild(qtyInput);
        row.appendChild(qtyCell);

        // Sub-total for that vehicle
        const subTotalCell = document.createElement('td');
        const itemSubTotal = item.price * item.quantity;
        subTotalCell.textContent = itemSubTotal.toFixed(2);
        row.appendChild(subTotalCell);

        tbody.appendChild(row);
    });

    // Update totals
    const totals = getCartTotals();
    subtotalSpan.textContent = totals.subtotal.toFixed(2);
    discountSpan.textContent = "-" + totals.discount.toFixed(2);
    taxSpan.textContent = totals.tax.toFixed(2);
    totalSpan.textContent = totals.total.toFixed(2);
}

/**
 * Sets up buttons on the cart page.
 */
function setupCartPage() {
    const clearBtn = document.getElementById('btn-clear-cart');
    const checkoutBtn = document.getElementById('btn-checkout');
    const closeBtn = document.getElementById('btn-close-cart');

    // Only run on cart.html
    if (!clearBtn || !checkoutBtn || !closeBtn) {
        return;
    }

    clearBtn.addEventListener('click', function () {
        cart = [];
        saveCartToStorage();
        updateCartCount();
        renderCart();
    });

    checkoutBtn.addEventListener('click', function () {
        // Go to checkout page
        window.location.href = "checkout.html";
    });

    closeBtn.addEventListener('click', function () {
        // Go back to home/products
        window.location.href = "index.html";
    });

    // Initial render
    renderCart();
}

// ========================================
// Part 4 - Checkout Page by Tastroy James
// ========================================

/**
 * Renders the checkout summary and item list.
 */
function renderCheckoutSummary() {
    const itemsList = document.getElementById('checkout-items');
    const subtotalSpan = document.getElementById('checkout-subtotal');
    const discountSpan = document.getElementById('checkout-discount');
    const taxSpan = document.getElementById('checkout-tax');
    const totalSpan = document.getElementById('checkout-total');
    const amountInput = document.getElementById('chk-amount');

    // If not on checkout page, exit
    if (!itemsList || !subtotalSpan || !discountSpan || !taxSpan || !totalSpan) {
        return;
    }

    loadCartFromStorage();
    itemsList.innerHTML = "";

    if (cart.length === 0) {
        const li = document.createElement('li');
        li.textContent = "Your cart is empty.";
        itemsList.appendChild(li);

        subtotalSpan.textContent = "0";
        discountSpan.textContent = "0";
        taxSpan.textContent = "0";
        totalSpan.textContent = "0";
        return;
    }

    cart.forEach(item => {
        const li = document.createElement('li');
        const leftSpan = document.createElement('span');
        const rightSpan = document.createElement('span');

        leftSpan.textContent = item.name + " (x" + item.quantity + ")";
        const lineTotal = item.price * item.quantity;
        rightSpan.textContent = lineTotal.toFixed(2);

        li.appendChild(leftSpan);
        li.appendChild(rightSpan);
        itemsList.appendChild(li);
    });

    const totals = getCartTotals();
    subtotalSpan.textContent = totals.subtotal.toFixed(2);
    discountSpan.textContent = "-" + totals.discount.toFixed(2);
    taxSpan.textContent = totals.tax.toFixed(2);
    totalSpan.textContent = totals.total.toFixed(2);

    if (amountInput) {
	amountInput.value = totals.total.toFixed(2);
    }
}

/**
 * Validates checkout form fields and compares amount paid to total.
 */
function validateCheckoutForm(event) {
    event.preventDefault();

    loadCartFromStorage();

    const nameInput = document.getElementById('chk-name');
    const addressInput = document.getElementById('chk-address');
    const phoneInput = document.getElementById('chk-phone');
    const locationSelect = document.getElementById('chk-location');
    const amountInput = document.getElementById('chk-amount');
    const errorDiv = document.getElementById('checkout-error');
    const totalSpan = document.getElementById('checkout-total');

    if (!nameInput || !addressInput || !phoneInput || !locationSelect || !amountInput || !errorDiv || !totalSpan) {
        return;
    }

    const name = nameInput.value.trim();
    const address = addressInput.value.trim();
    const phone = phoneInput.value.trim();
    const location = locationSelect.value;
    const amountPaid = Number(amountInput.value);
    const totalDue = Number(totalSpan.textContent);

    let errorMessage = "";

    if (cart.length === 0) {
        errorMessage = "Your cart is empty. Please add a vehicle before checking out.";
    } else if (name === "" || address === "" || phone === "" || location === "" || isNaN(amountPaid)) {
        errorMessage = "Please complete all fields and enter the amount being paid.";
    } else if (amountPaid < totalDue) {
        errorMessage = "The amount being paid cannot be less than the total due.";
    }

    if (errorMessage !== "") {
        errorDiv.textContent = errorMessage;
    } else {
        errorDiv.textContent = "";
        alert("Thank you, " + name + "! Your booking has been confirmed.\n\nPickup: " + location);

	alert("A copy of your invoice has been sent to your email.");
       
	// --- Create invoice object to save ---
	const invoice = {
    		invoiceNumber: Date.now(),
    		date: new Date().toLocaleString(),
    		items: cart,
    		totals: getCartTotals(),
    		customer: {
       		 name: name,
      		 address: address,
       		 amountPaid: amountPaid
   	        }
	};

	// Save invoice to the correct user account
	let users = JSON.parse(localStorage.getItem("RegistrationData")) || [];

	let currentTRN = localStorage.getItem("loggedInUser");

	let userIndex = users.findIndex(u => u.trn === currentTRN);

	if (userIndex !== -1) {
    		if (!users[userIndex].invoices) {
        		users[userIndex].invoices = [];
    		}

    		users[userIndex].invoices.push(invoice);

    		// Save updated users list
    		localStorage.setItem("RegistrationData", JSON.stringify(users));
	}

	//Save this invoice as the latest one for display
	localStorage.setItem("LatestInvoice", JSON.stringify(invoice));

	// clear cart after successful checkout
        cart = [];
        saveCartToStorage();
        updateCartCount();

        // redirect back to home
        window.location.href = "invoice.html";
    }
}

/**
 * Sets up the checkout page (form + cancel button).
 */
function setupCheckoutPage() {
    const checkoutForm = document.getElementById('checkoutForm');
    const cancelBtn = document.getElementById('btn-cancel-checkout');

    if (!checkoutForm || !cancelBtn) {
        return; // not on checkout page
    }

    renderCheckoutSummary();

    checkoutForm.addEventListener('submit', validateCheckoutForm);

    cancelBtn.addEventListener('click', function () {
        // Go back to cart without clearing anything
        window.location.href = "cart.html";
    });
}

// ==============================================
// Part 5 - Invoice Generation by Zavaine Thomas
// ==============================================

function displayLatestInvoice() {
    const container = document.getElementById("invoice-container");
    const invoiceData = localStorage.getItem("LatestInvoice");

    if (!invoiceData || !container) {
        container.innerHTML = "<p>No invoice found.</p>";
        return;
    }

    const invoice = JSON.parse(invoiceData);

    let html = `
        <div class="invoice-box">
            <h2>Invoice #${invoice.invoiceNumber}</h2>
            <p><strong>Date:</strong> ${invoice.date}</p>

            <h3>Customer Information</h3>
            <p><strong>Name:</strong> ${invoice.customer.name}</p>
            <p><strong>Address:</strong> ${invoice.customer.address}</p>

            <h3>Order Items</h3>
            <table class="cart-table">
                <thead>
                    <tr>
                        <th>Product</th>
                        <th>Qty</th>
                        <th>Price</th>
                        <th>SubTotal</th>
                    </tr>
                </thead>
                <tbody>
    `;

    invoice.items.forEach(item => {
        html += `
            <tr>
                <td>${item.name}</td>
                <td>${item.quantity}</td>
                <td>${item.price.toFixed(2)}</td>
                <td>${(item.quantity * item.price).toFixed(2)}</td>
            </tr>
        `;
    });

    html += `
                </tbody>
            </table>

            <h3>Totals</h3>
            <p><strong>Subtotal:</strong> ${invoice.totals.subtotal.toFixed(2)}</p>
            <p><strong>Discount:</strong> ${invoice.totals.discount.toFixed(2)}</p>
            <p><strong>Tax:</strong> ${invoice.totals.tax.toFixed(2)}</p>
            <p><strong>Total:</strong> ${invoice.totals.total.toFixed(2)}</p>

            <h3>Payment</h3>
            <p><strong>Amount Paid:</strong> ${invoice.customer.amountPaid}</p>
            <p><strong>Balance:</strong> ${(invoice.customer.amountPaid - invoice.totals.total).toFixed(2)}</p>

        </div>
    `;

    container.innerHTML = html;
}

function downloadInvoice() {
    window.print();
}


// ====================================================
// Part 6 - Additional Functionality by Zavaine Thomas
// ====================================================

// Gender + Age Group Frequency
function ShowUserFrequency() {
    const regData = JSON.parse(localStorage.getItem("RegistrationData")) || [];
    
    const gender = { Male: 0, Female: 0, Other: 0 };
    const ageGroups = { "18-25": 0, "26-35": 0, "36-50": 0, "50+": 0 };

    regData.forEach(user => {
        // Count gender
        if (gender[user.gender] !== undefined) {
            gender[user.gender]++;
        }

        // Calculate age
        const age = Math.floor((Date.now() - new Date(user.dob)) / (365.25 * 24 * 60 * 60 * 1000));

        if (age >= 18 && age <= 25) ageGroups["18-25"]++;
        else if (age <= 35) ageGroups["26-35"]++;
        else if (age <= 50) ageGroups["36-50"]++;
        else ageGroups["50+"]++;
    });

    // Render charts
    const genderDiv = document.getElementById("gender-chart");
    const ageDiv = document.getElementById("age-chart");

    if (genderDiv) {
        genderDiv.innerHTML = "";
        for (let g in gender) {
            genderDiv.innerHTML += `
                <div class="bar">
                    <span>${g} (${gender[g]})</span>
                    <div style="width:${gender[g] * 30}px" class="bar-fill"></div>
                </div>
            `;
        }
    }

    if (ageDiv) {
        ageDiv.innerHTML = "";
        for (let a in ageGroups) {
            ageDiv.innerHTML += `
                <div class="bar">
                    <span>${a} (${ageGroups[a]})</span>
                    <div style="width:${ageGroups[a] * 30}px" class="bar-fill"></div>
                </div>
            `;
        }
    }
}


// Show All Invoices
function showAllInvoices() {
    let users = JSON.parse(localStorage.getItem("RegistrationData")) || [];
    let allInvoices = [];

    users.forEach(u => {
        if (u.invoices && u.invoices.length > 0) {
            allInvoices = allInvoices.concat(u.invoices);
        }
    });

    displayInvoices(allInvoices);
}



// Search Invoices by TRN
function searchInvoices() {
    let input = document.getElementById("invoice-search");
    if (!input) return;

    let trn = input.value.trim();

    let formattedTRN = trn.includes("-")
        ? trn
        : trn.replace(/(\d{3})(\d{3})(\d{3})/, "$1-$2-$3");

    let users = JSON.parse(localStorage.getItem("RegistrationData")) || [];
    let results = [];

    let user = users.find(u => u.trn === formattedTRN);

    if (user && user.invoices && user.invoices.length > 0) {
        results = user.invoices;
    }

    displayInvoices(results);
}



// Helper — Render Table
function displayInvoices(invoices) {
    const container = document.getElementById("invoice-results");

    if (!invoices || invoices.length === 0) {
        container.innerHTML = "<p>No invoices found.</p>";
        return;
    }

    let html = "<ul>";

    invoices.forEach(inv => {
        html += `
            <li class="invoice-item">
                <strong>Invoice #${inv.invoiceNumber}</strong><br>
                Date: ${inv.date}<br>
                Total: ${inv.totals ? inv.totals.total : inv.total}<br>
            </li>
        `;
    });

    html += "</ul>";

    container.innerHTML = html;
}

  

// ===================================
// GLOBAL INITIALISATION
// ===================================

document.addEventListener('DOMContentLoaded', function () {
    loadCartFromStorage();   // ensure cart is ready everywhere
    setupAddToCartButtons(); // Products page
    updateCartCount();       // Navbar count
    setupRegistrationForm(); // Register
    setupCartPage();         // Cart
    setupCheckoutPage();     // Checkout
    renderProductCatalog();  // Product Catalog
});
