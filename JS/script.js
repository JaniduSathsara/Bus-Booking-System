import { addNewUser } from "./app.js";
import { checkLogIn } from "./app.js";

window.btnLogIn = function () {
    checkLogIn()
}

window.btnRegister = function () {
    addNewUser()
}