
// Default admin account

let admin = {
    username: "admin",
    password: "admin123"
};


// Initialize data

if(!localStorage.getItem("employees")){

    localStorage.setItem("employees", JSON.stringify([]));

}


if(!localStorage.getItem("tasks")){

    localStorage.setItem("tasks", JSON.stringify([]));

}





// LOGIN FUNCTION

function login(){


    let username = document.getElementById("username").value;

    let password = document.getElementById("password").value;

    let role = document.getElementById("role").value;



    if(role=="admin"){


        if(username==admin.username && password==admin.password){


            localStorage.setItem(
                "currentUser",
                JSON.stringify({
                    username:"admin",
                    role:"admin"
                })
            );


            window.location.href="admin.html";


        }

        else{


            document.getElementById("message").innerHTML =
            "Invalid Admin Login";


        }



    }




    else{


        let employees =
        JSON.parse(localStorage.getItem("employees")) || [];



        let employee =
        employees.find(
            e =>
            e.username==username &&
            e.password==password
        );



        if(employee){


            localStorage.setItem(
                "currentUser",
                JSON.stringify(employee)
            );


            window.location.href="employee.html";


        }

        else{


            document.getElementById("message").innerHTML =
            "Invalid Employee Login";


        }



    }



}





// LOGOUT FUNCTION


function logout(){


    localStorage.removeItem("currentUser");

    window.location.href="index.html";


}