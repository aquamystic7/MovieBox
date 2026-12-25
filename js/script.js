const global = {
    currentPage: window.location.pathname,
    search: {
        term: '',
        type: '',
        page: 1,
        totalPages: 1,
        totalResults: 0,
    },
    api: {
        apiKey: '6e8affa03f775cf0ece36c50cebf4441',
        apiUrl: 'https://api.themoviedb.org/3/'
    }
};
// Display 10 most popular movies
async function displayPopularItems(endpoint, containerId, altTextProperty) {
    const { result } = await fetchAPIData(endpoint);

    result.forEach((Item) => {
        const div = document.createElement('div');
        div.classList.add('card');
        div.innerHTML = `
        <a href="${endpoint.include('movie') ? 'movie'}-details.html?id=${Item.id}">
        ${Item.poster_path
            ? ` <img
            src="https://image.tmdb.org/t/p/w500/${Item.poster_path}"
            class="card-img-top"
            alt="${item[altTextProperty]}"
            />`
        : `<img
            src="../images/no-image.png
            class="card-img-top"
            alt ="${item[altTextProperty]}"
            />`
        }
        </a>
        <div class="card-body">
        <h5 class="card-title">${item[altTextProperty]}</h5>
        <p class="class-text">
            <small class="text-muted">${endpoint.includes('movie') ? 'Release' : 'Air'} Date: ${item[endpoint.includes('movie') ? 'release_date' : 'first_air_date']
        }</small>
        </p>
        </div>
        `;

        document.querySelector(containerId).appendChild(div);
    });
}
