
// ========================================
// YEONU - Shopping Cart JavaScript
// ========================================


// 1. 장바구니 데이터 불러오기
let cart = JSON.parse(localStorage.getItem("cart")) || [];


// 2. 장바구니 데이터 저장하기
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}


// 3. 장바구니 상품 개수 업데이트
function updateCartCount() {
    const cartCount = document.getElementById("cart-count");

    if (!cartCount) return;

    const totalCount = cart.reduce(function(total, item) {
        return total + item.quantity;
    }, 0);

    cartCount.textContent = totalCount;
}


// 4. 상품 장바구니에 추가하기
function addToCart(button) {
    const id = button.dataset.id;
    const name = button.dataset.name;
    const price = Number(button.dataset.price);

    // 이미 장바구니에 있는 상품인지 확인
    const existingItem = cart.find(function(item) {
        return item.id === id;
    });

    if (existingItem) {
        // 이미 있으면 수량 1 증가
        existingItem.quantity++;
    } else {
        // 없으면 새로운 상품 추가
        cart.push({
            id: id,
            name: name,
            price: price,
            quantity: 1
        });
    }

    saveCart();
    updateCartCount();

    alert("장바구니에 상품이 담겼습니다!");
}


// 5. 상품 추가 버튼에 클릭 이벤트 연결
const addCartButtons = document.querySelectorAll(".add-cart");

addCartButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        addToCart(button);
    });
});


// 6. 장바구니 상품 화면에 표시하기
function renderCart() {
    const cartItems = document.getElementById("cart-items");

    // 장바구니 페이지가 아니면 종료
    if (!cartItems) return;

    cartItems.innerHTML = "";

    // 장바구니가 비어 있을 때
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <p class="empty-cart">
                장바구니가 비어 있습니다.
            </p>
        `;

        updateTotal();
        return;
    }

    // 장바구니 상품 하나씩 화면에 생성
    cart.forEach(function(item) {
        const cartItem = document.createElement("div");

        cartItem.className = "cart-item";

        cartItem.innerHTML = `
            <div class="cart-item-info">
                <h3>${item.name}</h3>
                <p>${item.price.toLocaleString()}원</p>
            </div>

            <div class="cart-item-controls">
                <button class="quantity-minus"
                    data-id="${item.id}">-</button>

                <span>${item.quantity}</span>

                <button class="quantity-plus"
                    data-id="${item.id}">+</button>

                <button class="remove-item"
                    data-id="${item.id}">삭제</button>
            </div>
        `;

        cartItems.appendChild(cartItem);
    });

    // 수량 변경 버튼
    const plusButtons = cartItems.querySelectorAll(".quantity-plus");
    const minusButtons = cartItems.querySelectorAll(".quantity-minus");
    const removeButtons = cartItems.querySelectorAll(".remove-item");

    plusButtons.forEach(function(button) {
        button.addEventListener("click", function() {
            changeQuantity(button.dataset.id, 1);
        });
    });

    minusButtons.forEach(function(button) {
        button.addEventListener("click", function() {
            changeQuantity(button.dataset.id, -1);
        });
    });

    removeButtons.forEach(function(button) {
        button.addEventListener("click", function() {
            removeItem(button.dataset.id);
        });
    });

    updateTotal();
}


// 7. 상품 수량 변경하기
function changeQuantity(id, change) {
    const item = cart.find(function(item) {
        return item.id === id;
    });

    if (!item) return;

    item.quantity += change;

    // 수량이 0이 되면 상품 삭제
    if (item.quantity <= 0) {
        cart = cart.filter(function(item) {
            return item.id !== id;
        });
    }

    saveCart();
    renderCart();
    updateCartCount();
}


// 8. 상품 하나 삭제하기
function removeItem(id) {
    cart = cart.filter(function(item) {
        return item.id !== id;
    });

    saveCart();
    renderCart();
    updateCartCount();
}


// 9. 전체 상품 삭제하기
const clearCartButton = document.getElementById("clear-cart");

if (clearCartButton) {
    clearCartButton.addEventListener("click", function() {
        if (cart.length === 0) {
            alert("장바구니가 이미 비어 있습니다.");
            return;
        }

        const confirmClear = confirm("장바구니를 모두 비우시겠습니까?");

        if (confirmClear) {
            cart = [];

            saveCart();
            renderCart();
            updateCartCount();
        }
    });
}


// 10. 총금액 계산하기
function updateTotal() {
    const cartTotal = document.getElementById("cart-total");

    if (!cartTotal) return;

    const totalPrice = cart.reduce(function(total, item) {
        return total + item.price * item.quantity;
    }, 0);

    cartTotal.textContent = totalPrice.toLocaleString() + "원";
}


// 11. 페이지가 열리면 장바구니 정보 표시
updateCartCount();
renderCart();


// 12. 문의사항 입력 확인
const contactForm = document.getElementById("contact-form");
if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();
        const name = document.getElementById("contact-name").value.trim();
        const message = document.getElementById("contact-message").value.trim();
        const status = document.getElementById("contact-status");
        if (!name || !message) {
            status.textContent = "이름과 문의 내용을 입력해주세요.";
            return;
        }
        status.textContent = name + "님, 문의 내용 입력이 완료되었습니다.";
        contactForm.reset();
        document.querySelector("#text-count").textContent = "0 / 200";
    });
}


// 13. 문의 내용 글자 수 표시
const contactMessage = document.querySelector("#contact-message");
const textCount = document.querySelector("#text-count");
if (contactMessage && textCount) {
    contactMessage.addEventListener("input", function() {
        textCount.textContent = contactMessage.value.length + " / 200";
    });
}

// 14. 모바일 햄버거 메뉴
const hamburger = document.querySelector("#hamburger");
const menu = document.querySelector(".menu");
if (hamburger && menu) {
    hamburger.addEventListener("click", function() {
        menu.classList.toggle("open");
        const isOpen = menu.classList.contains("open");
        hamburger.setAttribute("aria-expanded", isOpen);
        hamburger.setAttribute("aria-label", isOpen ? "메뉴 닫기" : "메뉴 열기");
        hamburger.textContent = isOpen ? "×" : "☰";
    });
    menu.querySelectorAll("a").forEach(function(link) {
        link.addEventListener("click", function() {
            menu.classList.remove("open");
            hamburger.setAttribute("aria-expanded", "false");
            hamburger.setAttribute("aria-label", "메뉴 열기");
            hamburger.textContent = "☰";
        });
    });
}
