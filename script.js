const list = document.querySelector('ul')
const buttonShowAll = document.querySelector('.show-all')
const buttonMapAll = document.querySelector('.map-all')
const buttonSumAll = document.querySelector('.sum-all')
const buttonFilterAll = document.querySelector('.filter-all')


function formatCurrency(value) {
return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

function showAll(productsArray) {
    let myLi = '' // Reset antes de adicionar
/* FOREACH*/    productsArray.forEach((product) => {
        myLi += `
         <li>
             <img src="${product.src}" alt="${product.name}">
             <p>${product.name}</p>
             <p class="item-price">R$ ${formatCurrency(product.price)}</p>
        </li>`

    })

    list.innerHTML = myLi
}

/*MAP*/
function mapAll() {
    const newPrices = menuOptions.map((product) => ({
        ...product,
        price: product.price * 0.9,
    }))
    showAll(newPrices)
}

/* REDUCE*/
function sumAll() {
    const totalValue = menuOptions.reduce((acc, curr) => acc + curr.price, 0)

     list.innerHTML =   `<li>
            <p>O valor total é de: R$ ${formatCurrency(totalValue)}</p>
        </li>`
}

/*FILTER*/
function filterAll() {
    const onlyVegan = menuOptions.filter((product) => product.vegan)
    showAll(onlyVegan)
}

buttonShowAll.addEventListener('click', () => showAll(menuOptions))
buttonMapAll.addEventListener('click', mapAll)
buttonSumAll.addEventListener('click', sumAll)
buttonFilterAll.addEventListener('click',filterAll)

