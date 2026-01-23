(async () => {
  const url = "https://fakestoreapi.com/products";
  const search = document.getElementById("searchInput");
  const container = document.getElementById("container");
  const fetchProducts = async () => {
    try {
      const res = await fetch(url);
      return await res.json();
    } catch (error) {
      return error;
    }
  };

  const products = await fetchProducts();
  const generateProducts = (product) => {
    return `<div class="card shadow-md w-[650px] min-h-[150px] flex gap-2  m-3   ">
        <div class="img-container border-r-2 flex flex-1   ">
          <img
            class="w-full h-full object-contain"
            src="${product.image}"
            alt=""
          />
        </div>
        <div class="content-container flex flex-[5] flex-col leading-tight ">
          <h2 class="text-2xl font-semibold leading-tight">${product.title}</h2>
          <p class="">
            ${product.description}
          </p>
          <button class="px-4 py-2 mt-2 bg-blue-600 text-white rounded-lg self-start ml-auto mr-3" >${product.price}$</button>
        </div>
      </div>`;
  };
  const renderProducts = (products) => {
    container.innerHTML = "";
    products.forEach((product) => {
      container.innerHTML += generateProducts(product);
    });
  };

  const filterHandler = (event) => {
    const searchText = event.target.value.toLowerCase();
    if (!searchText) {
      renderProducts(products);
      return;
    }
    const filteredProducts = products.filter((product) => {
      return (
        product.title.toLowerCase().includes(searchText) ||
       product.description.toLowerCase().includes(searchText) ||
       product.price.toString().toLowerCase().includes(searchText)
      )
    });

    renderProducts(filteredProducts);
  };
  search.addEventListener("input", filterHandler);

  renderProducts(products);
})();
