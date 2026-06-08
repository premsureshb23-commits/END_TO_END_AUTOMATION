import { error } from "node:console";

export const LoginLocators = {
    usernameInput: "//input[@id='user-name']",
    passwordInput: "//input[@id='password']",
    loginButton: "//input[@id='login-button']",
    errorMessage: "//h3[text()='Epic sadface: Sorry, this user has been locked out.']"
}