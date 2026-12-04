import { addNewUser } from "./app.js";
import { checkLogIn } from "./app.js";
import { searchBuses } from "./app.js";


window.btnLogIn = function () {
    checkLogIn()
}

window.btnRegister = function () {
    addNewUser()
}

window.btnSearch = function (){
    searchBuses()
}