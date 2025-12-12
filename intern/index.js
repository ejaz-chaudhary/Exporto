document.getElementById("inquiryForm").addEventListener("submit", function (e) {
  e.preventDefault(); // stop page reload

  swal("Success!", "Your inquiry has been submitted!", "success");

  // clear the form
  document.getElementById("inquiryForm").reset();
});

// PRODUCT SEARCH FILTER
const searchInput = document.getElementById("productSearch");
const productCards = document.querySelectorAll(".product-card");

searchInput.addEventListener("keyup", function () {
  let filter = searchInput.value.toLowerCase();

  productCards.forEach((card) => {
    let title = card.querySelector("h3").innerText.toLowerCase();

    if (title.includes(filter)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});
