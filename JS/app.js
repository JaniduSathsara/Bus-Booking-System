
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
    document.getElementById("availableBusses").innerHTML = `
   <div class="container py-5">
        <h2 class="text-center mb-4">Available Busses</h2>
        <div class="row g-4">
            <div class="col-md-6 col-lg-4">
                <div class="card shadow-sm border-0 h-100">
                    <div class="card-header bg-primary text-white">
                        <h5 class="mb-0">Bus No : NB-1234</h5>
                    </div>
                    <div class="card-body">
                        <h5 class="text-primary">Colombo → Kandy</h5>
                        <hr>
                        <p>📍 <strong>From:</strong> Colombo</p>
                        <p>📍 <strong>To:</strong> Kandy</p>
                        <div class="row text-center my-3">
                            <div class="col-6">
                                <h6>Departure</h6>
                                <h5 class="text-success">06:00 AM</h5>
                            </div>
                            <div class="col-6">
                                <h6>Arrival</h6>
                                <h5 class="text-danger">09:30 AM</h5>
                            </div>
                        </div>
                        <hr>
                        <p><strong>Duration:</strong> 3h 30m</p>
                        <p><strong>Price:</strong> Rs. 850.00</p>
                        <p><strong>Available Seats:</strong> 25</p>
                        <button class="btn btn-primary w-100">
                            Book Now
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
    `
}