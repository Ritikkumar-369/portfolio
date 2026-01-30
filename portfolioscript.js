const form = document.querySelector('#form');
const name = document.querySelector('#name');
const email = document.querySelector('#email');
const message = document.querySelector('#message');
const error = document.querySelector('#error');


form.addEventListener('submit',(e) => {
    e.preventDefault();

    if(!name.value.trim()){
        // alert('Name is required!');
        error.innerText = 'Name is reqired !'
    }
    else if(name.value.length < 4){
        error.innerText ='Name should contain atleast 4 letter'
    }

     else if(!email.value.trim()){
        error.innerText = "email is required"
    }

     else if(!message.value.trim()){
        error.innerText = "You must add message to send"
    }
    else{
        error.innerText = 'Form submitted successfully'
        
    }
})