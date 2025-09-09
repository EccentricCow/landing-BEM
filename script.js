window.onload = function () {

    document.getElementById('choose-pizza').onclick = (e) => {
        document.getElementsByClassName('products')[0].scrollIntoView({behavior: "smooth"});
    }

    let productInput = document.getElementById('product-input');

    let addToCartButtons = document.getElementsByClassName('btn__add-to-cart');
    for (let i = 0; i < addToCartButtons.length; i++) {
        addToCartButtons[i].onclick = function() {
            console.log(1);
            scrollToForm.call(this);
        };
    }

    function scrollToForm() {
        productInput.value = this.parentElement.previousElementSibling.previousElementSibling.innerText;
        document.getElementsByClassName('order')[0].scrollIntoView({behavior: "smooth"});
    }

    document.getElementById('create-order').onclick = (e) => {
        if (!productInput.value) {
            alert('Please enter a valid product');
            return;
        }
        if (!document.getElementById('address-input').value) {
            alert('Please enter an address');
            return;
        }
        if (!document.getElementById('phone-input').value) {
            alert('Please enter your phone number');
            return;
        }
        $.ajax( {
            method: 'GET',
            url: 'https://testologia.ru/test-cookie?name=' + productInput.value,
            xhrFields: {
                withCredentials: true,
            }
        })
        productInput.value = '';
        document.getElementById('address-input').value = '';
        document.getElementById('phone-input').value = '';
    }

    if (!localStorage.getItem('cookieAccepted')) {
        $('.cookie').fadeIn();
    }


    $('.cookie__accept').click(function () {
        $('.cookie').fadeOut();
        localStorage.setItem('cookieAccepted', '1');
    })


}

let cookie = {
    set: (name, value, options) => {
        if (!name || !value) {
            return null;
        }
        let string = name + '=' + value;
        if (options) {
            string += ';' + options;
        }

        document.cookie = string;
        return cookie;
    },

    get: (name) => {
        const value = `; ${document.cookie}`;
        const parts = value.split(`; ${name}=`);
        if (parts.length === 2)
            return parts.pop().split(';').shift();

    },

    delete: (name) => {
        document.cookie = name + '=;expires=Thu, 01 Jan 1970 00:00:00 GMT;';
    }
}

