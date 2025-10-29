const main = document.getElementById('main');


const cart = main.querySelector('.cart .cart-items'); 

const products = main.firstElementChild           
                        .firstElementChild      
                        .firstElementChild      
                        .firstElementChild
                        .nextElementSibling
                        .children;   

const productArray = Array.from(products);

productArray.forEach((product) => {     
    product.addEventListener('click', () => {
        const div = document.createElement('div');
        const productName = document.createElement('h6');
        
        
        console.log(product);

        
        const nameElement = product.querySelector('h3.product-font');
        if (nameElement) {
            productName.innerText = nameElement.innerText;
            console.log(nameElement.innerText);  
        } else {
            console.log('Error: Product name not found');
        }

       
        div.classList.add('flex');
        div.appendChild(productName); 

        
        if (cart) {
            cart.append(div);  
        } else {
            console.log('Error: Cart element not found');
        }
    });
});
