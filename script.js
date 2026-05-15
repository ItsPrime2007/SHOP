const api = "https://fakestoreapi.com";

let termekek = [];
let kossar = [];

betoltKat();

function kezdooldal() {

    document.getElementById("products").innerHTML = "";
}


async function betoltKat() {

    let response = await fetch(
        `${api}/products/categories`
    );

    let categories = await response.json();

    let menu = document.getElementById(
        "categories"
    );

    categories.forEach(kategoria => {

        menu.innerHTML += `

<li class="nav-item">

<a
class="nav-link"
href="#"
onclick="betoltTerm('${kategoria}')">

${kategoria.toUpperCase()}

</a>

</li>

`;

    });

}


async function betoltTerm(KATI) {

    let response = await fetch(
        `${api}/products/category/${KATI}`
    );

    let data = await response.json();

    termekek = data;

    mutatTerm(data);

}


function mutatTerm(TERMEKJEK) {

    document.getElementById("home").style.display = "none";

    let output = document.getElementById(
        "products"
    );

    output.innerHTML = "";

    TERMEKJEK.forEach(product => {

        output.innerHTML += `

<div class="col-md-4 mb-4">

<div class="card h-100">

<img
src="${product.image}"
class="card-img-top product-img"
>

<div class="card-body">

<h6>${product.title}</h6>

<p>${product.price}$</p>

<button
class="btn btn-success"
onclick="kosarba('${product.title}')">

Kosárba

</button>

</div>

</div>

</div>

`;

    });

}


function keres() {

    let text = document.getElementById(
        "searchInput"
    ).value.toLowerCase();

    let szurt = termekek.filter(p =>

        p.title.toLowerCase().includes(text)

    );

    mutatTerm(szurt);

}


function kosarba(title) {

    kossar.push(title);

    kosar();

}


function kosar() {

    let area = document.getElementById(
        "cartItems"
    );

    area.innerHTML = "";

    kossar.forEach(targy => {

        area.innerHTML += `

<p>🛒 ${targy}</p>

`;

    });

}