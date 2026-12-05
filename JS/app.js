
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
    alert("Account created Succesfully! click login to enter")
}


export async function checkLogIn() {
    let userNames = document.getElementById("txtEmail").value;
    let passwords = document.getElementById("txtPassword").value;

    if (userNames === "" || passwords === "") {
        alert("Enter email and password");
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
            alert("Booking successful! Booking ID: " + data.bookingId);
            window.location.assign("homePage.html");
        } else {
            console.log("Login Failed");
        }
    }
}

export async function searchBuses() {
    let destination = document.getElementById("textDestination").value;
    let startLocation = document.getElementById("textStartLocation").value;
    const response = await fetch("./data/buses.json");
    const data = await response.json();
    const filteredBuses = data.filter(bus =>
        bus.fromLocation.toLowerCase() === startLocation.toLowerCase() &&
        bus.toLocation.toLowerCase() === destination.toLowerCase()
    )
    let html = ""
    for (let i = 0; i < filteredBuses.length; i++) {
        let bus = filteredBuses[i];
        html += `
            <div class="col-md-6 col-lg-4">
                <div class="card shadow-sm">
                    <div class="card-header bg-primary text-white">
                        <h5 id="busName">Bus No: ${bus.busName}</h5>
                    </div>

                    <div class="card-body">
                        <h5 id="startLocation">${bus.fromLocation} → <span id="destination">${bus.toLocation}</span></h5>

                        <p>Route: ${bus.routeNo}</p>
                        <p>Departure: ${bus.depTime}</p>
                        <p>Arrival: ${bus.arrTime}</p>
                        <p>Type: ${bus.type}</p>
                    </div>
                    <button onclick="btnBook()" class="btn btn-warning btn-lg px-5">
                        Book
                    </button>
                </div>
            </div>
        `
    }
    if (filteredBuses.length > 0) {
        document.getElementById("availableBusses").innerHTML = html;
    } else {
        document.getElementById("availableBusses").innerHTML = `
            <h1 class="text-center">Sorry no buses available!</h1>
            <br>
        `;
    }
}

export function addBooking() {
    let busName = document.getElementById("busName").textContent.replace("Bus No: ", "").trim();
    let from = document.getElementById("startLocation").textContent.trim();
    let to = document.getElementById("destination").textContent.trim();
    let price = Math.floor(Math.random() * 499) + 1;
    let status = Math.random() < 0.5 ? "paid" : "non-paid";
    let bookingId = "B" + Date.now();
    // console.log(busName);
    // console.log(from);
    // console.log(to);
    let booking = {
        bookingId: bookingId,
        busName: busName,
        from: from,
        price: price,
        status: status
    };
    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
    bookings.push(booking);
    localStorage.setItem("bookings", JSON.stringify(bookings));
    alert("Booking Successful!");
}


export function displayBookings() {
    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
    let tableBody = document.getElementById("bookingTableBody");
    tableBody.innerHTML = "";
    bookings.forEach(function (b) {
        tableBody.innerHTML += `
            <tr>
                <td>${b.bookingId}</td>
                <td>${b.busName}</td>
                <td>${b.from}</td>
                <td>Rs. ${b.price}</td>
                <td>
                    <span class="badge ${b.status === 'paid' ? 'bg-success' : 'bg-warning'}">
                        ${b.status}
                    </span>
                </td>
            </tr>
        `
    })
}

// localStorage.clear()
