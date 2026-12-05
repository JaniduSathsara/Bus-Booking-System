import { addNewUser, checkLogIn, searchBuses } from "./app.js";

window.btnLogIn = function () {
    checkLogIn()
}

window.btnRegister = function () {
    addNewUser()
}

window.btnSearch = function () {
    searchBuses()
}

window.btnViewMyBookings = function () {
    // sweet alert
    window.location.assign("booking.html");
}