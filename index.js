function addStudent(){

    let name=document.getElementById("name").value;
    let roll=document.getElementById("roll").value;

    if(name==="" || roll===""){
        alert("Enter all details");
        return;
    }

    let table=document.getElementById("studentList");

    let row=table.insertRow();

    row.insertCell(0).innerHTML=name;
    row.insertCell(1).innerHTML=roll;

    row.insertCell(2).innerHTML=
    "<button onclick='deleteStudent(this)'>Delete</button>";

    document.getElementById("name").value="";
    document.getElementById("roll").value="";
}

function deleteStudent(btn){
    btn.parentElement.parentElement.remove();
}