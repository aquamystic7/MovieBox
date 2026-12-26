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
    const { results } = await fetchAPIData(endpoint);

    results.forEach((item) => {
        const div = document.createElement('div');
        div.classList.add('card');
        div.innerHTML = `
        <a href="${endpoint.includes('movie') ? 'movie' : 'tv'}-details.html?id=${item.id}">
        ${item.poster_path
            ? ` <img
            src="https://image.tmdb.org/t/p/w500/${item.poster_path}"
            class="card-img-top"
            alt="${item[altTextProperty]}"
            />`
        : `<img
            src="../images/no-image.png"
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
