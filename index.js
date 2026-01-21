const user = {
    //egenskaper (properties)
    name:"Brandon",
    age: 31,
    hobbies: [],
    //metod
    greet: function(){
        console.log("Hej!")
    }
}

let fruits = ["Äpple","Päron","Mango"];

// let fruits = new Array("Äpple","Päron","Mango")

let milkshakes = fruits.map((x) => {return x + "milkshake"}) 

let myName = "Brandon";

let balance = 999.327568585;

console.log(balance.toFixed(3));

//En klass (ett recept på objekt som vi sen skapar upp)
class User {
    constructor(name,age){
        this.name = name;
        this.age = age;
        this.isLegal = age > 18;
        this.email = name + "@ankademin.se";
    }

    greet(){
        console.log("Hej! Jag heter " + this.name)
    }
}

class Admin extends User {
    constructor(name,age){
        super(name,age);
        this.isAdmin = true;
    }
    deleteUser(id){
        console.log("Deleting user with id: " + id);
    }
}

// Två instanser av klassen User
let firstUser = new User("Brandon",31)
let secondUser = new User("Batman",17);

let adminUser = new Admin("Admin",38);

console.log(adminUser);
