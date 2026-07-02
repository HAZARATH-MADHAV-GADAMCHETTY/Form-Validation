'use strict';

const form = document.querySelector('form');
const uerror = document.querySelector('.usernameerror');
const mailerror = document.querySelector('.mailerror');
const pass1error = document.querySelector('.pass1error');
const pass2error = document.querySelector('.pass2error');
const username = document.querySelector('#username');
const email = document.querySelector('#email');
const password1 = document.querySelector('#password1');
const password2 = document.querySelector('#password2');
const signup = document.querySelector('.submit');



form.addEventListener("submit", (event)=>{
	console.log(password1.value)
	console.log(password2.value)
    event.preventDefault();
    validUserName(username.value); 
    validEmail(email.value);
	validPassword1(password1.value); 
	validPassword2(password2.value);
})


function validUserName(value){	
	if(value == ''){
		uerror.textContent = 'The username shouldn\'t be empty';
		uerror.classList.add('error');
	    uerror.parentElement.classList.add('error');
		uerror.classList.add('error');
		uerror.classList.remove('success');
	}	
	else if(value.length < 6){
		uerror.textContent = 'The username should be minimum 6 characters';
	    uerror.parentElement.classList.add('error');
		uerror.classList.add('error');
		uerror.classList.remove('success');
	}		
	else{
		uerror.textContent = '';
		uerror.parentElement.classList.add('success');
		uerror.parentElement.classList.remove('error');
		uerror.classList.remove('error');
		uerror.classList.add('success');
		uerror.textContent = 'username is valid';
	}  
}



function validEmail(value){
	const regex =  /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
	
	if(value == ''){
		mailerror.textContent = 'The email shouldn\'t be empty';
		mailerror.classList.add('error');
	    mailerror.parentElement.classList.add('error');
		mailerror.classList.add('error');
		mailerror.classList.remove('success');
	}
	else if(!regex.test(value)){
        mailerror.textContent = 'The email is invalid';
	    mailerror.parentElement.classList.add('error');
		mailerror.classList.add('error');
		mailerror.classList.remove('success');
	}	
	else{
		mailerror.textContent = '';
		mailerror.parentElement.classList.add('success');
		mailerror.parentElement.classList.remove('error');
		mailerror.classList.remove('error');
		mailerror.classList.add('success');
		mailerror.textContent = 'This email is valid';
	}   
}


 function validPassword1(value){
	if(value == ''){
		pass1error.textContent = 'The password shouldn\'t be empty'; 
		pass1error.classList.add('error');
	    pass1error.parentElement.classList.add('error');
		pass1error.classList.remove('success');
	}	
	else if(value.length < 8){
		pass1error.textContent = 'The password should be minimum 8 characters';
	    pass1error.parentElement.classList.add('error');
		pass1error.classList.add('error');
		pass1error.classList.remove('success');
	}		
	else{
		pass1error.textContent = '';
		pass1error.parentElement.classList.add('success');
		pass1error.parentElement.classList.remove('error');
		pass1error.classList.remove('error');
		pass1error.classList.add('success');
		pass1error.textContent = 'Password is valid';
		
	}  
 }

  function validPassword2(value){
	if(value == ''){
		pass2error.textContent = 'The password shouldn\'t be empty'; 
		pass2error.classList.add('error');
	    pass2error.parentElement.classList.add('error');
		pass2error.classList.remove('success');
	}	
	else if(password1.value === value){
		if(password1.value.length >= 8){
	    pass2error.textContent = '';
		pass2error.parentElement.classList.add('success');
		pass2error.parentElement.classList.remove('error');
		pass2error.classList.remove('error');
		pass2error.classList.add('success');
		pass2error.textContent = 'Password is valid';
		}
		else{
			pass2error.parentElement.className = 'input-control';
		}
	}
	else{
		if(password1.value.length >= 8){
		pass2error.textContent = 'The password doesn\'t match';
	    pass2error.parentElement.classList.add('error');
		pass2error.classList.add('error');
		pass2error.classList.remove('success');
		}	
		else{
			pass2error.parentElement.className = 'input-control';
			pass2error.textContent = '';
		}
	}  
 }




/*


 /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  
	// console.log("form submitted");
	// console.log("parent", uname.parentElement);
	// console.log("next sib", uname.nextElementSibling);
	// console.log("prev sib", uname.previousElementSibling);
	// console.log("children", form.children);
*/
