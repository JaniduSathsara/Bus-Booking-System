import { addNewUser, checkLogIn, searchBuses ,displayBookings} from "./app.js";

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
    displayBookings()
}
