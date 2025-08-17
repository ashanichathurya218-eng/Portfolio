const form=document.getElementById("contactForm");
const messageBox=document.getElementById("form-message");
const emailInput=document.getElementById("email");

function isValidEmail(email){
    const regex=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

emailInput.addEventListener("input",function(){
    if(emailInput.value.trim()===""){
        messageBox.textContent="";
        messageBox.classList.add("hidden");
    } else if (!isValidEmail(emailInput.value.trim())){
        messageBox.textContent="Please enter a valid email address.";
        messageBox.style.color="red";
        messageBox.classList.remove("hidden");
    } else{
        messageBox.textContent="Email looks good!";
        messageBox.style.color="green";
        messageBox.classList.remove("hidden");
    }
});

form.addEventListener("submit", function(e){
    e.preventDefault();

    const name=document.getElementById("name").value.trim();
    const email=emailInput.value.trim();
    const subject=document.getElementById("subject").value.trim();
    const message=document.getElementById("message").value.trim();

    if(name && email && subject && message && isValidEmail(email)){
        messageBox.textContent=`Thank you, ${name}! Your message has been submitted.`;
        messageBox.style.color="green";
        messageBox.classList.remove("hidden");

        form.reset();
    }else{
        messageBox.textContent="Please fill out all fields correctly before submitting.";
        messageBox.style.color="red";
        messageBox.classList.remove("hidden");
    }
});