
export async function addNewUser() {

    let name = document.getElementById("txtName").value;
    let email = document.getElementById("txtEmail").value;
    let password = document.getElementById("txtPassword").value;

    let userObj = {
        userId: 0,
        userName: name,
        emailId: email,
        fullName: name,
        role: "User",
        createdDate: new Date().toISOString(),
        password: password,
        projectName: "BusBooking",
        refreshToken: "",
        refreshTokenExpiryTime: new Date().toISOString()
    };

    const response = await fetch(
        "https://api.freeprojectapi.com/api/BusBooking/AddNewUser",
        {
            method: "POST",
            headers: {
                "Accept": "application/json",
                "Content-Type": "application/json"
            },
            body: JSON.stringify(userObj)
        }
    )
    const data = await response.json();
    // console.log(data);
}



export async function checkLogIn() {

    // let userName = document.getElementById("txtEmail").value;
    // let password = document.getElementById("txtPassword").value;

    // if (userName === "" || password === "") {
    //     alert("Enter values");
    // } else {
    //     let loginObj = {
    //         userName: userName,
    //         password: password
    //     };
    //     const response = await fetch(
    //         "https://api.freeprojectapi.com/api/BusBooking/login",
    //         {
    //             method: "POST",
    //             headers: {
    //                 "Accept": "application/json",
    //                 "Content-Type": "application/json"
    //             },
    //             body: JSON.stringify(loginObj)
    //         }
    //     )
    //     const data = await response.json();

    //     console.log(data);
    //     if (response.ok) {
            console.log("Login Successful");
    //     } else {
    //         console.log("Login Failed");
    //     }
    // }
}
