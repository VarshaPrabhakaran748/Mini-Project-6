function Guvi(name, email, aadhaar, type) {
    this.name = name
    this.email = email
    this.aadhaar = aadhaar
    this.type = type
}

//add the method to validate the prototype
Display.prototype.validate = function (guvi) {
    
    if (guvi.name.length < 2 || guvi.email.length < 5 || guvi.aadhaar.length < 12) {
        return false
    }
    else {
        return true
    }
}

//clear form
Display.prototype.clear = function () {
    let guviForm = document.getElementById('registerform');
    guviForm.reset();
}

Display.prototype.add = function (covid) {
    let tableBody = document.getElementById("tableBody");
    let uilist = `
        <tr>  
            <td>${covid.name}</td>
            <td>${covid.email}</td>
            <td>${covid.aadhaar}</td> 
            <td>${covid.type}</td>
        </tr>
    `;
    tableBody.innerHTML += uilist;
}

Display.prototype.show = function (type, displayMessage) {
    let message = document.getElementById("showmessage");
    message.innerHTML = `<div class="alert alert-${type}" role="alert"> 
    ${displayMessage} 
    </div>`
    setTimeout(function () {
        message.innerHTML = '';
    }, 3000)
}

//main function
let guviForm = document.getElementById('registerform');
guviForm.addEventListener('submit', guviFormSubmit)

function guviFormSubmit(e) {
    console.log("Form is getting submitted")
    let name = document.getElementById('name').value
    let email = document.getElementById('email').value
    let aadhaar = document.getElementById('aadhaar').value
    let male = document.getElementById('male')
    let female = document.getElementById('female')
    
    let gender=male.checked?male.value:female.checked?female.value:'';
    e.preventDefault()

    let data = new Guvi(name, email, aadhaar, gender)
    console.log(data)
    let display = new Display();
    if (display.validate(data)) {
        display.add(data);
        display.clear();
        display.show('success', "Registration is success.");
    }
    else {
        display.show('danger', "Registration is failed please fill out the form properly...");
        display.clear();
    }
}


function Display() {

}