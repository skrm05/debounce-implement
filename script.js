const URL = "https://dummyjson.com/products";
const cardContainer = document.getElementById("card-container");
const searchBox = document.getElementById("search-bx");
async function fetchData(url) {
  try {
    const res = await fetch(url);
    if (res.ok) {
      const data = await res.json();
      displayProducts(data.products);
    }
  } catch (error) {
    console.error("Failed to fetch products:", error);
  }
}
fetchData(URL);

function displayProducts(data) {
  if (data.length === 0) {
    cardContainer.innerHTML = "<p>No products found.</p>";
    return;
  }

  let html = "";
  data.forEach((item) => {
    html += `<div class="card">
          <div class="card-header">
            <img src="${item.thumbnail}" alt="${item.title}" />
          </div>
          <div class="card-body">
            <h3>${item.title}</h3>
            <div class="card-body-price-rating">
              <div class="card-body-price">$${item.price}</div>
              <div class="card-body-rating">${item.rating}</div>
            </div>
          </div>
          <div class="card-footer">
            <button>Add to cart</button>
            <button>Buy Now</button>
          </div>
        </div>`;
  });
  cardContainer.innerHTML = html;
}

function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      fn(...args);
    }, delay);
  };
}

const handleSearch = debounce(async (query) => {
  console.log("API call for:", query);
  const searchUrl = query
    ? `https://dummyjson.com/products/search?q=${query}`
    : URL;

  fetchData(searchUrl);
}, 500);

searchBox.addEventListener("input", (e) => {
  handleSearch(e.target.value.trim());
});
