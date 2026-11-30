const EventEmitter = require("ev ents");

const eventEmitter = new EventEmitter();

eventEmitter.on("userRegistered", (username) => {
    console.log(username + " registered successfully!");
});

eventEmitter.on("newMessage", (message) => {
    console.log("New Message: " + message);
});

eventEmitter.emit("userRegistered", "Harshita");

eventEmitter.emit("newMessage", "Hello everyone!");