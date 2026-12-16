


document.addEventListener("DOMContentLoaded", function () {

    // SEPET VERİLERİNİ AL
    function getCart() {
        try {
            return JSON.parse(localStorage.getItem("noirCart")) || [];
        } catch (error) {
            return [];
        }
    }

    // SEPET VERİLERİNİ KAYDET
    function saveCart(cart) {
        localStorage.setItem("noirCart", JSON.stringify(cart));
        updateCartCount();
    }

    // SEPET SAYACINI GÜNCELLE
    function updateCartCount() {
        const cart = getCart();

        const totalQuantity = cart.reduce(function (total, item) {
            return total + (Number(item.quantity) || 0);
        }, 0);

        document.querySelectorAll(".cart-count").forEach(function (counter) {
            counter.textContent = totalQuantity;
        });
    }

    // SEPETE ÜRÜN EKLE
    document.addEventListener("click", function (event) {

        const button = event.target.closest(".add-cart");

        if (!button) return;

        const productCard = button.closest(".product-card");

        if (!productCard) return;

        const nameElement = productCard.querySelector("h3");
        const imageElement = productCard.querySelector("img");
        const priceElement = productCard.querySelector(".product-info span");

        if (!nameElement || !priceElement) {
            alert("Ürün bilgileri bulunamadı.");
            return;
        }

        const productName =
            productCard.dataset.name || nameElement.textContent.trim();

        const productPrice = Number(
            (priceElement.textContent || "").replace(/[^\d]/g, "")
        );

        const productImage = imageElement
            ? imageElement.src
            : "";

        if (!productPrice) {
            alert("Ürün fiyatı okunamadı.");
            return;
        }

        const cart = getCart();

        const productId = productName.toLocaleLowerCase("tr-TR");

        const existingProduct = cart.find(function (item) {
            return item.id === productId;
        });

        if (existingProduct) {
            existingProduct.quantity =
                (Number(existingProduct.quantity) || 1) + 1;
        } else {
            cart.push({
                id: productId,
                name: productName,
                price: productPrice,
                image: productImage,
                quantity: 1
            });
        }

        saveCart(cart);

        const oldText = button.textContent;

        button.textContent = "SEPETE EKLENDİ ✓";
        button.disabled = true;

        setTimeout(function () {
            button.textContent = oldText;
            button.disabled = false;
        }, 1200);

    });

    // MOBİL MENÜ
    const menuToggle = document.getElementById("menuToggle");
    const navigation = document.getElementById("navigation");

    if (menuToggle && navigation) {

        menuToggle.addEventListener("click", function () {

            navigation.classList.toggle("active");

            const isOpen = navigation.classList.contains("active");

            menuToggle.textContent = isOpen ? "✕" : "☰";

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Menüyü kapat" : "Menüyü aç"
            );

        });

        navigation.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {
                navigation.classList.remove("active");
                menuToggle.textContent = "☰";
            });

        });

    }

    // SAYFA AÇILDIĞINDA SEPET SAYISINI GÜNCELLE
    updateCartCount();

});
