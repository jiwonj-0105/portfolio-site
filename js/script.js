document.addEventListener("DOMContentLoaded", function () {
    const amountInput = document.getElementById("demoAmount");
    const demoButton = document.getElementById("demoButton");
    const demoResult = document.getElementById("demoResult");

    if (amountInput && demoButton && demoResult) {
        demoButton.addEventListener("click", function () {
            const value = amountInput.value.trim();

            demoResult.classList.remove("ok", "error");

            if (value === "") {
                demoResult.textContent = "エラー：金額が未入力です。入力欄が空の場合は登録できません。";
                demoResult.classList.add("error");
                return;
            }

            if (!/^[0-9]+$/.test(value)) {
                demoResult.textContent = "エラー：金額は数字のみ入力してください。文字や記号は登録できません。";
                demoResult.classList.add("error");
                return;
            }

            const amount = Number(value);

            if (amount <= 0) {
                demoResult.textContent = "エラー：金額は1円以上で入力してください。";
                demoResult.classList.add("error");
                return;
            }

            demoResult.textContent = `正常：${amount.toLocaleString()}円として登録可能です。`;
            demoResult.classList.add("ok");
        });
    }

    const modal = document.getElementById("imageModal");
    const modalImage = document.getElementById("modalImage");
    const modalClose = document.getElementById("modalClose");
    const imageButtons = document.querySelectorAll(".image-button");

    if (modal && modalImage && modalClose && imageButtons.length > 0) {
        imageButtons.forEach(function (button) {
            button.addEventListener("click", function () {
                const image = button.querySelector("img");

                if (!image) {
                    return;
                }

                modalImage.src = image.src;
                modalImage.alt = image.alt;
                modal.classList.add("is-open");
                modal.setAttribute("aria-hidden", "false");
            });
        });

        modalClose.addEventListener("click", closeModal);

        modal.addEventListener("click", function (event) {
            if (event.target === modal) {
                closeModal();
            }
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") {
                closeModal();
            }
        });
    }

    function closeModal() {
        if (!modal || !modalImage) {
            return;
        }

        modal.classList.remove("is-open");
        modal.setAttribute("aria-hidden", "true");
        modalImage.src = "";
        modalImage.alt = "";
    }
});