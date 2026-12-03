
// ======================================
// 1. DANH SÁCH SẢN PHẨM
// ======================================

const products = [
    {
        id: 1,
        name: "iPhone 15 Pro Max",
        category: "Điện thoại",
        price: 25000000,
        image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600",
        description: "Điện thoại Apple cao cấp, camera chuyên nghiệp.",
        specification: "Màn hình Super Retina XDR, chip A17 Pro, camera 48MP.",
        warranty: "12 tháng"
    },
    {
        id: 2,
        name: "iPhone 16 Pro",
        category: "Điện thoại",
        price: 22000000,
        image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600",
        description: "Thiết kế titan cao cấp, hiệu năng mạnh mẽ.",
        specification: "Màn hình Super Retina XDR, chip A18 Pro, camera Fusion 48MP.",
        warranty: "12 tháng"
    },
    {
        id: 3,
        name: "Samsung Galaxy",
        category: "Điện thoại",
        price: 12000000,
        image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600",
        description: "Màn hình sắc nét, camera hiện đại.",
        specification: "Màn hình AMOLED, camera độ phân giải cao, pin dung lượng lớn.",
        warranty: "12 tháng"
    },
    {
        id: 4,
        name: "Laptop Dell",
        category: "Laptop",
        price: 18000000,
        image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600",
        description: "Laptop phù hợp học tập và làm việc.",
        specification: "CPU Intel Core i5, RAM 16GB, SSD 512GB.",
        warranty: "12 tháng"
    },
    {
        id: 5,
        name: "Tai nghe Bluetooth",
        category: "Phụ kiện",
        price: 1500000,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
        description: "Tai nghe không dây, âm thanh rõ ràng.",
        specification: "Kết nối Bluetooth, âm thanh stereo, pin sạc.",
        warranty: "6 tháng"
    },
    {
        id: 6,
        name: "Đồng hồ thông minh",
        category: "Phụ kiện",
        price: 3000000,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
        description: "Theo dõi hoạt động và sức khỏe.",
        specification: "Theo dõi vận động, thông báo điện thoại, màn hình cảm ứng.",
        warranty: "12 tháng"
    },
    {
        id: 7,
        name: "MacBook",
        category: "Laptop",
        price: 28000000,
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600",
        description: "Laptop Apple cao cấp, thiết kế mỏng nhẹ.",
        specification: "Chip Apple Silicon, màn hình Retina, SSD tốc độ cao.",
        warranty: "12 tháng"
    },
    {
        id: 8,
        name: "Loa Bluetooth",
        category: "Phụ kiện",
        price: 2500000,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600",
        description: "Âm thanh sống động, kết nối tiện lợi.",
        specification: "Kết nối Bluetooth, âm thanh stereo, pin sạc.",
        warranty: "6 tháng"
    },
    {
        id: 9,
        name: "Chuột máy tính",
        category: "Phụ kiện",
        price: 800000,
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600",
        description: "Thiết kế tiện dụng, thao tác chính xác.",
        specification: "Chuột quang học, kết nối USB, thiết kế tiện dụng.",
        warranty: "6 tháng"
    }
];


// ======================================
// 2. BIẾN TOÀN CỤC
// ======================================

let cart = [];

let currentCategory = "all";


// ======================================
// 3. ĐỊNH DẠNG TIỀN
// ======================================

function formatMoney(number) {
    return number.toLocaleString("vi-VN") + "đ";
}


// ======================================
// 4. HIỂN THỊ SẢN PHẨM
// ======================================

function displayProducts(list) {

    const productList = document.getElementById("productList");

    const noProduct = document.getElementById("noProduct");

    productList.innerHTML = "";

    if (list.length === 0) {
        noProduct.hidden = false;
        return;
    }

    noProduct.hidden = true;

    list.forEach(product => {

        productList.innerHTML += `
            <div class="product-card">

                <div class="product-image">
                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600';"
                    >
                </div>

                <div class="product-info">

                    <h3>${product.name}</h3>

                    <p class="product-description">
                        ${product.description}
                    </p>

                    <p class="product-price">
                        ${formatMoney(product.price)}
                    </p>

                    <button onclick="showDetail(${product.id})">
                        Xem chi tiết
                    </button>

                    <button class="add-cart"
                        onclick="addToCart(${product.id})">
                        🛒 Thêm giỏ hàng
                    </button>

                </div>

            </div>
        `;
    });
}


// ======================================
// 5. TÌM KIẾM SẢN PHẨM
// ======================================

function searchProducts() {

    const keyword = document
        .getElementById("searchInput")
        .value.toLowerCase()
        .trim();

    const result = products.filter(product => {

        const matchKeyword =
            product.name.toLowerCase().includes(keyword) ||
            product.category.toLowerCase().includes(keyword) ||
            product.description.toLowerCase().includes(keyword);

        const matchCategory =
            currentCategory === "all" ||
            product.category === currentCategory;

        return matchKeyword && matchCategory;
    });

    displayProducts(result);
}


// Tìm kiếm ngay khi nhập
document.getElementById("searchInput")
    .addEventListener("input", searchProducts);


// ======================================
// 6. LỌC DANH MỤC
// ======================================

function filterCategory(category, button) {

    currentCategory = category;

    document.querySelectorAll(".category-btn")
        .forEach(btn => btn.classList.remove("active"));

    button.classList.add("active");

    searchProducts();
}


// ======================================
// 7. XEM CHI TIẾT SẢN PHẨM
// ======================================

function showDetail(id) {

    const product = products.find(item => item.id === id);

    if (!product) return;

    document.getElementById("detailContent").innerHTML = `

        <img src="${product.image}"
            class="detail-image"
            alt="${product.name}"
            onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600';">

        <div class="detail-info">

            <h3>${product.name}</h3>

            <p><b>Danh mục:</b> ${product.category}</p>

            <p><b>Mô tả:</b> ${product.description}</p>

            <p><b>Cấu hình:</b> ${product.specification}</p>

            <p><b>Bảo hành:</b> ${product.warranty}</p>

            <p class="detail-price">
                Giá bán: ${formatMoney(product.price)}
            </p>

            <button class="checkout-btn"
                onclick="addToCart(${product.id}); closeDetail();">
                🛒 THÊM VÀO GIỎ HÀNG
            </button>

        </div>
    `;

    document.getElementById("detailModal").style.display = "block";
}


function closeDetail() {
    document.getElementById("detailModal").style.display = "none";
}


// ======================================
// 8. THÊM SẢN PHẨM VÀO GIỎ HÀNG
// ======================================

function addToCart(id) {

    const product = products.find(item => item.id === id);

    if (!product) return;

    const existingProduct = cart.find(item => item.id === id);

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();

    alert("Đã thêm " + product.name + " vào giỏ hàng!");
}


// ======================================
// 9. CẬP NHẬT GIỎ HÀNG
// ======================================

function updateCart() {

    const cartCount = document.getElementById("cartCount");

    const totalQuantity = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    cartCount.textContent = totalQuantity;

    displayCart();
}


function calculateTotal() {

    return cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );
}


// ======================================
// 10. HIỂN THỊ GIỎ HÀNG
// ======================================

function displayCart() {

    const cartItems = document.getElementById("cartItems");

    const cartTotal = document.getElementById("cartTotal");

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="empty-cart">
                Giỏ hàng của bạn đang trống!
            </p>
        `;

        cartTotal.textContent = "0đ";

        return;
    }

    cartItems.innerHTML = "";

    cart.forEach(item => {

        cartItems.innerHTML += `

            <div class="cart-item">

                <div class="cart-item-info">

                    <h4>${item.name}</h4>

                    <p>${formatMoney(item.price)}</p>

                </div>

                <div class="quantity-controls">

                    <button onclick="changeQuantity(${item.id}, -1)">
                        -
                    </button>

                    <span>${item.quantity}</span>

                    <button onclick="changeQuantity(${item.id}, 1)">
                        +
                    </button>

                    <button class="remove-btn"
                        onclick="removeFromCart(${item.id})">
                        Xóa
                    </button>

                </div>

            </div>
        `;
    });

    cartTotal.textContent = formatMoney(calculateTotal());
}


// ======================================
// 11. TĂNG GIẢM SỐ LƯỢNG
// ======================================

function changeQuantity(id, amount) {

    const item = cart.find(product => product.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeFromCart(id);
        return;
    }

    updateCart();
}


// ======================================
// 12. XÓA SẢN PHẨM KHỎI GIỎ
// ======================================

function removeFromCart(id) {

    cart = cart.filter(item => item.id !== id);

    updateCart();
}


// ======================================
// 13. MỞ / ĐÓNG GIỎ HÀNG
// ======================================

function openCart() {

    updateCart();

    document.getElementById("cartModal").style.display = "block";
}


function closeCart() {

    document.getElementById("cartModal").style.display = "none";
}


// ======================================
// 14. MỞ FORM ĐẶT HÀNG
// ======================================

function openCheckout() {

    if (cart.length === 0) {
        alert("Giỏ hàng đang trống!");
        return;
    }

    closeCart();

    displayCheckout();

    document.getElementById("checkoutModal").style.display = "block";
}


function closeCheckout() {

    document.getElementById("checkoutModal").style.display = "none";
}


// ======================================
// 15. HIỂN THỊ THÔNG TIN ĐƠN HÀNG
// ======================================

function displayCheckout() {

    const checkoutItems = document.getElementById("checkoutItems");

    const checkoutTotal = document.getElementById("checkoutTotal");

    checkoutItems.innerHTML = "";

    cart.forEach(item => {

        checkoutItems.innerHTML += `

            <div class="checkout-product">

                <span>
                    ${item.name} x ${item.quantity}
                </span>

                <b>
                    ${formatMoney(item.price * item.quantity)}
                </b>

            </div>
        `;
    });

    checkoutTotal.textContent = formatMoney(calculateTotal());
}


// ======================================
// 16. XÁC NHẬN ĐẶT HÀNG
// ======================================

document.getElementById("orderForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        if (cart.length === 0) {
            alert("Giỏ hàng đang trống!");
            closeCheckout();
            return;
        }

        const name = document.getElementById("customerName").value.trim();

        const phone = document.getElementById("customerPhone").value.trim();

        const email = document.getElementById("customerEmail").value.trim();

        const address = document.getElementById("customerAddress").value.trim();

        const payment = document.getElementById("paymentMethod").value;

        const note = document.getElementById("orderNote").value.trim();

        if (!name || !phone || !address || !payment) {
            alert("Vui lòng nhập đầy đủ thông tin đặt hàng!");
            return;
        }

        if (!/^[0-9]{10,11}$/.test(phone)) {
            alert("Số điện thoại phải có 10 hoặc 11 chữ số!");
            return;
        }

        // Tạo mã đơn hàng
        const orderCode = "CT" + Date.now();

        const total = calculateTotal();

        // Tạo nội dung xác nhận
        let orderMessage = `
ĐẶT HÀNG THÀNH CÔNG!

Mã đơn hàng: ${orderCode}

Khách hàng: ${name}

Số điện thoại: ${phone}

Email: ${email || "Không cung cấp"}

Địa chỉ: ${address}

Sản phẩm:
`;

        cart.forEach(item => {

            orderMessage += `
- ${item.name}
  Số lượng: ${item.quantity}
  Thành tiền: ${formatMoney(item.price * item.quantity)}
`;
        });

        orderMessage += `

Tổng thanh toán: ${formatMoney(total)}

Thanh toán: ${payment}

Ghi chú: ${note || "Không có"}

Cảm ơn bạn đã mua hàng tại SHOP CHUTAM!
`;

        // Thông báo kết quả
        alert(orderMessage);

        // Xóa giỏ hàng sau khi xác nhận
        cart = [];

        updateCart();

        // Reset biểu mẫu
        document.getElementById("orderForm").reset();

        // Đóng cửa sổ
        closeCheckout();

    });


// ======================================
// 17. ĐÓNG MODAL KHI BẤM BÊN NGOÀI
// ======================================

window.addEventListener("click", function(event) {

    const modals = [
        "detailModal",
        "cartModal",
        "checkoutModal"
    ];

    modals.forEach(id => {

        const modal = document.getElementById(id);

        if (event.target === modal) {
            modal.style.display = "none";
        }
    });
});


// ======================================
// 18. KHỞI CHẠY WEBSITE
// ======================================

displayProducts(products);

updateCart();
