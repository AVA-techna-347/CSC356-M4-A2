//===[Variables]===\\

//---[Status Icon IMG]---\\
let nameStat = document.getElementById("nameStat");
let userNameStat = document.getElementById("userNameStat");
let emailStat = document.getElementById("emailStat");
let passStat = document.getElementById("passStat");

//---[Required Messages]---\\
let forName = document.getElementById("forName");
let forUserName = document.getElementById("forUserName");
let forEmail = document.getElementById("forEmail");
let forPass = document.getElementById("forPass");

//---[Inputs]---\\
let inName = document.getElementById("inName");
let inUserName = document.getElementById("inUserName");
let inEmail = document.getElementById("inEmail");
let inPass = document.getElementById("inPass");

let inDOB = document.getElementById("inDOB").value;

//---[Status Icons]---\\
let statusIcon = [
    "./images/icon/status icons/Tech/Blue Check.png",
    "./images/icon/status icons/Tech/Blue Check Shield [Secure].png",
    "./images/icon/status icons/Tech/Blue Warning [Alert].png",
    "./images/icon/status icons/Tech/Blue X [Connection Unsecure].png",
    "./images/icon/status icons/Tech/green check.png",
    "./images/icon/status icons/Tech/Yellow Warning [Alert].png",
    "./images/icon/status icons/Tech/Purple Check.png",
    "./images/icon/status icons/Tech/Red X 2.png",
    "./images/icon/status icons/Tech/Black Check 2.png"
];
let nameVal = document.getElementById("inName").value;

//---[display output]---\\
let output = 
    "Name: " + inName.value
    + "\nUserName: " + inUserName.value
    + "\nEmail: " + inEmail.value
    + "\nDOB: " + inDOB.value
    + "\nPassword: *******";

//===[Submit Button Text]===\\

const submitBtn = document.querySelectorAll('.submitBtn');
//ERROR: submitBtn.innerHTML = "submit";
submitBtn.forEach(btn => {
    btn.textContent = "Submit";
})

//===[Default icon status]===\\

nameStat.src = statusIcon[5];
userNameStat.src = statusIcon[5];
emailStat.src = statusIcon[5];
passStat.src = statusIcon[5];

//===[Functions]===\\

function getInput(event){
    //[DEBUG]: event.preventDefault();

    //---[Display Info]---\\

    if (
        inName.value.trim() &&
        inUserName.value.trim() &&
        inEmail.value.trim() &&
        inPass.value.trim()
    ){
        console.log("submitted");
        document.getElementById("infoDisplay").value = output;

        //---[Status: confirmed]---\\

        //icon
        nameStat.src = statusIcon[0];
        userNameStat.src = statusIcon[0];
        emailStat.src = statusIcon[0];
        passStat.src = statusIcon[0];

        //no warning text
        forName.textContent = "";
        forUserName.textContent = "";
        forEmail.textContent = "";
        forPass.textContent = "";
    }else{
            
        //---[Check Name]---\\

        if(inName.value.trim()){
            console.log("name typed");
            nameStat.src = statusIcon[0];
            forName.textContent = "";
        }else if(!inName.value.trim()){
            console.log("not read");
            nameStat.src = statusIcon[7];
            forName.textContent = "[!] Required [!]";
        }

        //---[Check Username]---\\

        if(inUserName.value.trim()){
            console.log("userName typed");
            userNameStat.src = statusIcon[0];
            forUserName.textContent = "";
        }else if(!inUserName.value.trim()){
            userNameStat.src = statusIcon[7];
            forUserName.textContent = "[!] Required [!]";
        }

        //---[Check Email]---\\

        if (inEmail.value.trim()){
            emailStat.src = statusIcon[0];
            forEmail.textContent = "";
        }else if(!inEmail.value.trim()){
            emailStat.src = statusIcon[7];
            forEmail.textContent = "[!] Required [!]";
        }

        //---[Check Password]---\\

        if (inPass.value.trim()){
            passStat.src = statusIcon[0];
            forPass.textContent = "";
        }else if(!inPass.value.trim()){
            passStat.src = statusIcon[7];
            forPass.textContent = "[!] Required [!]";
        }
    }
}