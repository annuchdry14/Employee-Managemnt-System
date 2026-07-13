
// Load Employee Dashboard

window.onload = function(){

    displayEmployeeTasks();

    updateEmployeeDashboard();

};






// DISPLAY EMPLOYEE TASKS


function displayEmployeeTasks(){


    let user =
    JSON.parse(localStorage.getItem("currentUser"));



    let tasks =
    JSON.parse(localStorage.getItem("tasks")) || [];



    let table =
    document.getElementById("employeeTaskTable");



    if(!table) return;



    table.innerHTML="";



    let myTasks =
    tasks.filter(
        task =>
        task.employeeId == user.id
    );





    myTasks.forEach((task,index)=>{



        table.innerHTML += `


        <tr>


        <td>${index+1}</td>


        <td>${task.title}</td>


        <td>${task.priority}</td>


        <td>${task.status}</td>



        <td>


        <select 
        onchange="updateTaskStatus(${task.id},this.value)">


        <option ${task.status=="Pending"?"selected":""}>
        Pending
        </option>


        <option ${task.status=="In Progress"?"selected":""}>
        In Progress
        </option>


        <option ${task.status=="Completed"?"selected":""}>
        Completed
        </option>



        </select>



        </td>



        </tr>


        `;



    });



}








// UPDATE TASK STATUS


function updateTaskStatus(id,status){



    let tasks =
    JSON.parse(localStorage.getItem("tasks"));



    tasks =
    tasks.map(task=>{


        if(task.id==id){


            task.status=status;


        }


        return task;


    });




    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );



    displayEmployeeTasks();


    updateEmployeeDashboard();


}








// EMPLOYEE DASHBOARD COUNTS


function updateEmployeeDashboard(){



    let user =
    JSON.parse(localStorage.getItem("currentUser"));



    let tasks =
    JSON.parse(localStorage.getItem("tasks")) || [];




    let myTasks =
    tasks.filter(
        task =>
        task.employeeId == user.id
    );




    if(document.getElementById("myTaskCount"))

    document.getElementById("myTaskCount").innerHTML =
    myTasks.length;





    if(document.getElementById("myCompletedCount"))

    document.getElementById("myCompletedCount").innerHTML =

    myTasks.filter(
        t=>t.status=="Completed"
    ).length;






    if(document.getElementById("myPendingCount"))

    document.getElementById("myPendingCount").innerHTML =

    myTasks.filter(
        t=>t.status!="Completed"
    ).length;



}