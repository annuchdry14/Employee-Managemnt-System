
// Load Admin Dashboard

window.onload = function(){

    displayEmployees();

    displayTasks();

    updateDashboard();

};





// ADD EMPLOYEE

function addEmployee(){


    let name =
    document.getElementById("empName").value;


    let username =
    document.getElementById("empUsername").value;


    let password =
    document.getElementById("empPassword").value;




    if(name=="" || username=="" || password==""){

        alert("Fill all employee details");

        return;

    }



    let employees =
    JSON.parse(localStorage.getItem("employees")) || [];




    let employee={


        id:Date.now(),

        name:name,

        username:username,

        password:password


    };



    employees.push(employee);



    localStorage.setItem(
        "employees",
        JSON.stringify(employees)
    );



    alert("Employee Added");



    displayEmployees();


    updateEmployeeDropdown();


    updateDashboard();



}







// DISPLAY EMPLOYEES


function displayEmployees(){


    let employees =
    JSON.parse(localStorage.getItem("employees")) || [];



    let table =
    document.getElementById("employeeTable");



    table.innerHTML="";




    employees.forEach((emp,index)=>{


        table.innerHTML += `

        <tr>

        <td>${index+1}</td>

        <td>${emp.name}</td>

        <td>${emp.username}</td>


        <td>

        <button class="delete"
        onclick="deleteEmployee(${emp.id})">

        Delete

        </button>

        </td>


        </tr>


        `;


    });



    updateEmployeeDropdown();


}







// DELETE EMPLOYEE


function deleteEmployee(id){


    let employees =
    JSON.parse(localStorage.getItem("employees"));



    employees =
    employees.filter(
        e=>e.id!=id
    );



    localStorage.setItem(
        "employees",
        JSON.stringify(employees)
    );



    displayEmployees();


    updateDashboard();


}








// EMPLOYEE DROPDOWN


function updateEmployeeDropdown(){


    let employees =
    JSON.parse(localStorage.getItem("employees")) || [];



    let dropdown =
    document.getElementById("assignEmployee");



    if(!dropdown) return;



    dropdown.innerHTML =
    `<option value="">
    Select Employee
    </option>`;




    employees.forEach(emp=>{


        dropdown.innerHTML += `

        <option value="${emp.id}">

        ${emp.name}

        </option>


        `;


    });


}









// ADD TASK


function addTask(){



    let title =
    document.getElementById("taskTitle").value;



    let employeeId =
    document.getElementById("assignEmployee").value;



    let priority =
    document.getElementById("taskPriority").value;



    let status =
    document.getElementById("taskStatus").value;





    if(title=="" || employeeId==""){


        alert("Enter task details");

        return;


    }





    let tasks =
    JSON.parse(localStorage.getItem("tasks")) || [];




    let task={


        id:Date.now(),

        title:title,

        employeeId:employeeId,

        priority:priority,

        status:status


    };




    tasks.push(task);



    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );



    alert("Task Assigned");



    displayTasks();


    updateDashboard();



}








// DISPLAY TASKS


function displayTasks(){



    let tasks =
    JSON.parse(localStorage.getItem("tasks")) || [];



    let employees =
    JSON.parse(localStorage.getItem("employees")) || [];




    let table =
    document.getElementById("taskTable");



    if(!table) return;



    table.innerHTML="";




    tasks.forEach((task,index)=>{



        let emp =
        employees.find(
            e=>e.id==task.employeeId
        );



        table.innerHTML += `


        <tr>


        <td>${index+1}</td>


        <td>${task.title}</td>


        <td>${emp ? emp.name:"Deleted User"}</td>


        <td>${task.priority}</td>


        <td>${task.status}</td>


        <td>

        <button class="delete"
        onclick="deleteTask(${task.id})">

        Delete

        </button>


        </td>


        </tr>



        `;



    });



}








// DELETE TASK


function deleteTask(id){


    let tasks =
    JSON.parse(localStorage.getItem("tasks"));



    tasks =
    tasks.filter(
        t=>t.id!=id
    );



    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );



    displayTasks();


    updateDashboard();



}









// DASHBOARD COUNTS


function updateDashboard(){



    let employees =
    JSON.parse(localStorage.getItem("employees")) || [];



    let tasks =
    JSON.parse(localStorage.getItem("tasks")) || [];




    if(document.getElementById("employeeCount"))

    document.getElementById("employeeCount").innerHTML =
    employees.length;




    if(document.getElementById("taskCount"))

    document.getElementById("taskCount").innerHTML =
    tasks.length;



    if(document.getElementById("completedCount"))

    document.getElementById("completedCount").innerHTML =

    tasks.filter(
        t=>t.status=="Completed"
    ).length;



    if(document.getElementById("pendingCount"))

    document.getElementById("pendingCount").innerHTML =

    tasks.filter(
        t=>t.status=="Pending"
    ).length;


}