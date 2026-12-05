import { addNewUser, checkLogIn, searchBuses, addBooking, displayBookings } from "./app.js";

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
    window.location.assign("booking.html");
}

window.btnBook = function () {
    addBooking()
}
if (document.getElementById("bookingTableBody")) {
    displayBookings();
}
