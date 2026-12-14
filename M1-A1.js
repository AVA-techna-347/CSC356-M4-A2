function validqateForm(){
    let form = document.signIn;
    var msg = document.getElementById("invalMsg");
    var name = form.inName.value.trim();
    let isValid = true;
    if(name.length < 5){
        msg.innerHTML = "Invalid Name » Please enter both first and last name. Valid Names are greater than 4 letters."
        isValid = false;
    }
    return isValid;
}