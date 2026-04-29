window.onload = function(){
    document.getElementById("loginpopup").style.display="block";
    document.getElementById("overlay").style.display="block";
}
function closePopup(){
    document.getElementById("loginpopup").style.display="none";
    document.getElementById("overlay").style.display="none";
}

const email = document.getElementById('email');
const password = document.getElementById('password');
const btnLogin = document.getElementById('btnLogin');

email.addEventListener('focus',()=>{
    email.setAttribute('placeholder', '');
});

password.addEventListener('focus',()=>{
    password.setAttribute('placeholder', '');
});


btnLogin.addEventListener('click',()=>{
    if(email.value && password.value){
        localStorage.setItem('email', email);
        localStorage.setItem('password', password);
    }
});


