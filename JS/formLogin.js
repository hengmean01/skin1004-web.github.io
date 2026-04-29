        
const inputEmail = document.getElementById('email');
const defaultPlaceholderem = inputEmail.getAttribute('placeholder');
const inputPW = document.getElementById('password');
const defaultPlaceholderpw = inputPW.getAttribute('placeholder');
const btnLogin = document.getElementById('login');
const rememberMeCheckbox = document.getElementById('rememberMe');
const iconeye = document.querySelector('i');


//clear placeholder input email field
inputEmail.addEventListener('focus', () => {
    inputEmail.setAttribute('placeholder', '');
});
inputEmail.addEventListener('blur', () => {
    if(!inputEmail.value){
        inputEmail.setAttribute('placeholder', defaultPlaceholderem);
    }
});

//use key enter for the next input field
inputEmail.addEventListener('keydown', () => {
    if(event.key ==='Enter'){
        event.preventDefault();
        inputPW.focus();
    }
});

//clear placeholder input password field
inputPW.addEventListener('focus', () => {
    inputPW.setAttribute('placeholder','');
});
inputPW.addEventListener('blur', () => {
    if(!inputPW.value){
        inputPW.setAttribute('placeholder',defaultPlaceholderpw);
    }
});

//save data to local disk
// Load credentials on page load
//after exit the form and run again there are save email and password that click remember me last time
window.addEventListener('load', () => {
    const savedEmail = localStorage.getItem('email');
    const savedPassword = localStorage.getItem('password'); // Not recommended in production
    const rememberMe = localStorage.getItem('rememberMe') === 'true';

    if (rememberMe) {
        inputEmail.value = savedEmail || '';
        inputPW.value = savedPassword || '';
        rememberMeCheckbox.checked = true;
    }
});

// Login button click
btnLogin.addEventListener('click', () => {
    if (inputEmail.value && inputPW.value) {
        if (rememberMeCheckbox.checked) {
            // Save credentials to localStorage
            localStorage.setItem('email', inputEmail.value);
            localStorage.setItem('password', inputPW.value); // Not secure, used here for demonstration
            localStorage.setItem('rememberMe', 'true');
        }else{
            localStorage.setItem('email', '');
            localStorage.setItem('password','');
            localStorage.setItem('rememberMe','false');
        } 
        alert('Login successful!');   
        logInform.classList.remove('hidden');   
        inputEmail.value = '';
        inputEmail.setAttribute('placeholder', defaultPlaceholderem);
        inputPW.value = '';
        inputPW.setAttribute('placeholder',defaultPlaceholderpw);
        rememberMeCheckbox.checked = false;        
    } else {
        alert('Please enter both email and password!');
    }     
});

//icon eye
iconeye.addEventListener('click', () => {
    if(inputPW.type === 'password'){
        inputPW.type = 'text';
        iconeye.classList.remove('bi-eye-slash-fill');
        iconeye.classList.add('bi-eye-fill');
        setTimeout(() => {
            iconeye.classList.replace('bi-eye-fill','bi-eye-slash-fill');
            inputPW.type='password';
        }, 700);
    }else{
        inputPW.type = 'password';
        iconeye.classList.remove('bi-eye-fill');
        iconeye.classList.add('bi-eye-slash-fill');
    }
});


const logInform = document.getElementById('loginForm');
const txtSignUp = document.querySelector('.SignUp');
const createAccount = document.getElementById('CreateAccount'); 
const btnCreateAccount = document.getElementById('btnCreate');
txtSignUp.addEventListener('click', function() {
    logInform.classList.add('hidden');
    createAccount.classList.remove('hidden');
    inputEmail.value='';
    inputPW.value='';
});


//createForm
const inputEmail2 = document.getElementById('email2');
const defaultPlaceholderEm2 = inputEmail.getAttribute('placeholder');
const inputPW2 = document.getElementById('password2');
const defaultPlaceholderPw2 = inputEmail.getAttribute('placeholder');
const rememberMeCheckbox2 = document.getElementById('rememberMe2');
const iconeye2 = document.getElementById('iconEye2');

inputEmail2.addEventListener('focus', () => {
    inputEmail2.setAttribute('placeholder', '');
});
inputEmail2.addEventListener('blur', () => {
    if(!inputEmail2.value){
        inputEmail2.setAttribute('placeholder', defaultPlaceholderEm2);
    }
});

inputEmail2.addEventListener('keydown', () => {
    if(event.key ==='Enter'){
        event.preventDefault();
        inputPW2.focus();
    }
});

inputPW2.addEventListener('focus', () => {
    inputPW2.setAttribute('placeholder','');
});
inputPW.addEventListener('blur', () => {
    if(!inputPW2.value){
        inputPW2.setAttribute('placeholder',defaultPlaceholderPw2);
    }
});

window.addEventListener('load', () => {
    const savedEmail2 = localStorage.getItem('email2');
    const savedPassword2 = localStorage.getItem('password2'); // Not recommended in production
    const rememberMe2 = localStorage.getItem('rememberMe2') === 'true';

    if (rememberMe2) {
        inputEmail2.value = savedEmail2 || '';
        inputPW2.value = savedPassword2 || '';
        rememberMeCheckbox2.checked = true;
    }
});

iconeye2.addEventListener('click', () => {
    if(inputPW2.type === 'password'){
        inputPW2.type = 'text';
        iconeye2.classList.remove('bi-eye-slash-fill');
        iconeye2.classList.add('bi-eye-fill');
        setTimeout(() => {
            iconeye2.classList.replace('bi-eye-fill','bi-eye-slash-fill');
            inputPW2.type='password';
        }, 700);
    }else{
        inputPW2.type = 'password';
        iconeye2.classList.remove('bi-eye-fill');
        iconeye2.classList.add('bi-eye-slash-fill');
    }
});

btnCreateAccount.addEventListener('click', ()=>{
    if (inputEmail2.value && inputPW2.value) {
        if (rememberMeCheckbox2.checked) {
            // Save credentials to localStorage
            localStorage.setItem('email2', inputEmail2.value);
            localStorage.setItem('password2', inputPW2.value); // Not secure, used here for demonstration
            localStorage.setItem('rememberMe2', 'true');
        }else{
            localStorage.setItem('email2', '');
            localStorage.setItem('password2','');
            localStorage.setItem('rememberMe2','false');
        } 
        alert('Welcome!');         
        inputEmail2.value = '';
        inputEmail2.setAttribute('placeholder', defaultPlaceholderem);
        inputPW2.value = '';
        inputPW2.setAttribute('placeholder',defaultPlaceholderpw);
        rememberMeCheckbox2.checked = false;        
    } else {
        alert('Please enter both email and password!');
    }
});




