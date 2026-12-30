//Objects: In Java script, objects are used to store collections of data and more complex entities. An object is a standalone entity, with properties and type. It's similar to real-life objects, like a car, which has properties like color, brand, and model. 
//Object is the collection of properties and methods. A property is an association between a name (or key) and a value. A method is a function associated with an object.   
//Real world example for objects in javascript in QA is a test case object that contains properties like test name, description, and steps, along with methods to execute the test.
//Config files in QA can also be represented as objects, containing properties like environment settings, database configurations, and API endpoints, along with methods to load and validate the configurations.

let car = {
    brand: "Toyota",
    color: "blue",
    model: "Camry",
    getCarInfo() {
        console.log(`Car Brand: ${this.brand}, Color: ${this.color}, Model: ${this.model}`);
    }
};
car.getCarInfo();

let user1={
    name: "John Doe",
    age: 30,
    email: "john.doe@example.com",
    address: {city: "New York"},
};
let copyUser={...user1}; //copying user1 object to copyUser object
console.log(copyUser);
copyUser.name="Jhon Smith"; //changing the name property of copyUser object
copyUser.address.city="Los Angeles"; //changing the city property of copyUser object
console.log(copyUser);
console.log(user1.name); //original user1 object remains unchanged
console.log(user1.address.city);

//Deep copy 
let user2={
    name: "Jane Doe",
    age: 25,
    email: "jane.doe@example.com",
    address: {city: "Los Angeles"}
};
let copuser2=structuredClone(user2); //deep copying user2 object to copuser2 object
console.log(copuser2);
copuser2.name="Jane Smith"; //changing the name property of copuser2 object
copuser2.address.city="San Francisco";  //changing the city property of copuser2 object
console.log(copuser2);
console.log(user2.name); //original user2 object remains unchanged
console.log(user2.address.city); //original user2 object remains unchanged