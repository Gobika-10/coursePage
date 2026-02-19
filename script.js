const SignForm = document.getElementById('signupForm');

const sucessMessage = document.getElementById('successMsg');

const nameInput = document.getElementById('username');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirmPassword');

const error={name: document.getElementById('nameError'),
email: document.getElementById('emailError'),
password: document.getElementById('passwordError'),
confirmPassword: document.getElementById('confirmPasswordError')};

function setError(input, message, errorElement) {
    
    input.classList.add('invalid');
    input.classList.remove('valid');
    errorElement.textContent = message;
}
function setSuccess(input, errorElement) {
    input.classList.remove('invalid');
    input.classList.add('valid');
    errorElement.textContent = '';
}

function valiDate(){
    let valid = true;

    if(nameInput.value.trim() === ''){
        setError(nameInput, 'Username is required', error.name);
        valid = false;
    }else setSuccess(nameInput, error.name);

    if(!emailInput.checkValidity()){
        setError(emailInput, emailInput.validationMessage, error.email);
        valid = false;
    }else setSuccess(emailInput, error.email);
    if(passwordInput.value.length < 8){
        setError(passwordInput, 'Password must be at least 8 characters long', error.password);     
        valid = false;
    }else setSuccess(passwordInput, error.password);
    if(confirmPasswordInput.value !== passwordInput.value || confirmPasswordInput.value === ''){
        setError(confirmPasswordInput, 'Passwords do not match', error.confirmPassword);
        valid = false;
    }else setSuccess(confirmPasswordInput, error.confirmPassword);

    return valid;
}

nameInput.addEventListener("mouseover", () => {
  nameInput.style.backgroundColor = "#f0f0f0";
});

emailInput.addEventListener("mouseover", () => {
  emailInput.style.backgroundColor = "#f0f0f0";
});

nameInput.addEventListener("mouseout", () =>{
    nameInput.style.backgroundColor="white";
});
nameInput.addEventListener("focus", () =>{
    nameInput.style.backgroundColor="#f0f0f0";
});
nameInput.addEventListener("blur", () =>{
    nameInput.style.backgroundColor="white";
});

SignForm.addEventListener('submit', function(event){
    event.preventDefault();
    if(valiDate()){
        sucessMessage.textContent = 'Sign up successful!';
        SignForm.reset();
    }
});
