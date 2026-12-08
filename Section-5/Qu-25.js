let predefinedUsername = "admin";
let predefinedPassword = "12345";
let accountStatus = "Active";

let enteredUsername = "admin";
let enteredPassword = "12345";
let failedAttempts = 1;

if (failedAttempts >= 3) {
    console.log("Account locked.");
}
else if (accountStatus !== "Active") {
    console.log("Account is inactive.");
}
else if (enteredUsername === predefinedUsername &&
    enteredPassword === predefinedPassword) {
    console.log("Welcome");
}
else {
    failedAttempts++;

    if (failedAttempts >= 3) {
        console.log("Incorrect credentials.");
        console.log("Account locked.");
    }
    else {
        console.log("Incorrect username or password.");
    }
}