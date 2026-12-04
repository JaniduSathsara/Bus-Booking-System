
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
    console.log(data);
}


export async function checkLogIn() {
    let userNames = document.getElementById("txtEmail").value;
    let passwords = document.getElementById("txtPassword").value;

    if (userNames === "" || passwords === "") {
        alert("Enter values");
    } else {
        let loginObj = {
            userName: userNames,
            password: passwords
        };
        const response = await fetch(
            "https://api.freeprojectapi.com/api/BusBooking/login",
            {
                method: "POST",
                headers: {
                    "Accept": "application/json",
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(loginObj)
            }
        )
        const data = await response.json();
        // console.log(data);
        if (response.ok) {
            // console.log("Login Successful");
            window.location.assign("index.html");
        } else {
            console.log("Login Failed");
        }
    }
}

export async function searchBuses() {

    let destination = document.getElementById("textDestination").value
    let startLocation = document.getElementById("textStartLocation").value

    const response = await fetch(
        `https://api.freeprojectapi.com/api/BusBooking/searchBus?fromLocation=${startLocation}&toLocation=${destination}`,
        {
            method: "GET",
            headers: {
                "Accept": "application/json"
            }
        }
    );
    const data = await response.json();

    // console.log(data);
    document.getElementById("").innerHTML = `
    
    add bus page
    `
}