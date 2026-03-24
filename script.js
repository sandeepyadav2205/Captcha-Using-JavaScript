let num = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
let upperAlpha = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'];
let lowerAlpha = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z'];
let captcha = document.querySelector('.captcha');

window.onload = () => {
    let str = '';
    let indx1 = Math.floor(Math.random() * 26);
    let indx2 = Math.floor(Math.random() * 26);
    let indx3 = Math.floor(Math.random() * 26);
    let indx4 = Math.floor(Math.random() * 10);
    let indx5 = Math.floor(Math.random() * 10);
    let indx6 = Math.floor(Math.random() * 10);

    str += upperAlpha[indx1] + num[indx4] + lowerAlpha[indx2] + num[indx5] + upperAlpha[indx3] + num[indx6];
    captcha.innerHTML = str;

    localStorage.setItem('captcha', str);
}

let changeCaptcha = document.querySelector('#changeCaptcha')
changeCaptcha.addEventListener('click', () => {
    let str = '';
    let indx1 = Math.floor(Math.random() * 26);
    let indx2 = Math.floor(Math.random() * 26);
    let indx3 = Math.floor(Math.random() * 26);
    let indx4 = Math.floor(Math.random() * 10);
    let indx5 = Math.floor(Math.random() * 10);
    let indx6 = Math.floor(Math.random() * 10);

    str += upperAlpha[indx1] + num[indx4] + lowerAlpha[indx2] + num[indx5] + upperAlpha[indx3] + num[indx6];
    captcha.innerHTML = str;
    localStorage.setItem('captcha', str);
})



let Submit = document.querySelector('#Submit');
Submit.addEventListener('click', () => {
    let captchaInput = document.querySelector('.captchaInput');
    if (!captchaInput.value == '') {
        if (captchaInput.value == localStorage.getItem('captcha')) {
            document.querySelector('.rightMsg').style.display = 'flex'
        } else {
            let str = '';
            let indx1 = Math.floor(Math.random() * 26);
            let indx2 = Math.floor(Math.random() * 26);
            let indx3 = Math.floor(Math.random() * 26);
            let indx4 = Math.floor(Math.random() * 10);
            let indx5 = Math.floor(Math.random() * 10);
            let indx6 = Math.floor(Math.random() * 10);

            str += upperAlpha[indx1] + num[indx4] + lowerAlpha[indx2] + num[indx5] + upperAlpha[indx3] + num[indx6];
            captcha.innerHTML = str;
            localStorage.setItem('captcha', str);
            captchaInput.value = '';
            document.querySelector('.wrongMsg').style.display = 'flex'
        }
    }

})


let captchaContainer = document.querySelector('.captchaContainer');
captchaContainer.addEventListener('click', (e) =>{
    if(e.target.classList.contains('fa-xmark')){
        e.target.parentElement.style.display = 'none';
    }
})





