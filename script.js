const list = document.querySelector('ul')
const buttonShowAll = document.querySelector('.show-all')
const buttonMapAll = document.querySelector('.map-all')


function showAll(productsArray) {
    let myLi = '' // Reset antes de adicionar
    productsArray.forEach((product) => {
    myLi += `
         <li>
             <img src="${product.src}" alt="${product.name}">
             <p>${product.name}</p>
             <p class="item-price">R$ ${product.price}</p>
        </li>`

})

list.innerHTML = myLi
}

function mapAll() {
  const newPrices = menuOptions.map((product) => ({
    ...product,
    price: product.price * 0.9,
  }))
  showAll(newPrices)
}

buttonShowAll.addEventListener('click', ()=> showAll(menuOptions))
buttonMapAll.addEventListener('click', mapAll)

