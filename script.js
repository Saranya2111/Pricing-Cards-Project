const toggle = document.getElementById("billingToggle");

const prices = document.querySelectorAll(".price");

const periods = document.querySelectorAll(".period");

toggle.addEventListener("change", function() {

    if (toggle.checked) {

        prices.forEach(function(price) {
            price.textContent = price.dataset.yearly;
        });

        periods.forEach(function(period) {
            period.textContent = "/year";
        });

    } else {

        prices.forEach(function(price) {
            price.textContent = price.dataset.monthly;
        });

        periods.forEach(function(period) {
            period.textContent = "/month";
        });

    }

});
