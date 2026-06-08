function bookAppointment(){

    let name = document.getElementById("name").value;
    let date = document.getElementById("date").value;
    let doctor = document.getElementById("doctor").value;

    let appointment = {
        patientName: name,
        date: date,
        doctor: doctor
    };

    localStorage.setItem("appointment", JSON.stringify(appointment));

    alert("Appointment Booked Successfully");
}
function searchDoctor(){

let input=document.getElementById("search")
.value.toLowerCase();

let doctors=document.querySelectorAll("#doctorList li");

doctors.forEach(doc=>{
doc.style.display=
doc.textContent.toLowerCase().includes(input)
? "block":"none";
});

}
function searchDoctor(){

let input=document.getElementById("search")
.value.toLowerCase();

let doctors=document.querySelectorAll("#doctorList li");

doctors.forEach(doc=>{
doc.style.display=
doc.textContent.toLowerCase().includes(input)
? "block":"none";
});

}
function registerPatient(){

    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let mobilenumber = document.getElementById("mobilenumber").value;
    let address = document.getElementById("address").value;
    let patient = {
        name:name,
        age:age,
        mobilenumber:mobilenumber,
        address:address
    };

    localStorage.setItem("patient", JSON.stringify(patient));

    alert("Patient Registered Successfully");
}
sessionStorage.setItem("patientName", name);
const accordions = document.querySelectorAll(".accordion");

accordions.forEach(item => {

    item.addEventListener("click", function(){

        const panel = this.nextElementSibling;

        if(panel.style.display === "block"){
            panel.style.display = "none";
        }
        else{
            panel.style.display = "block";
        }

    });

});