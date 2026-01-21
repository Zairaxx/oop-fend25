const user = {
    name:"Brandon",
    age: 31,
    hobbies: [],
    greet: function(){
        console.log("Hej!")
    }
}

let fruits = ["Äpple","Päron","Mango"];

let fruitsInstance = new Array("Äpple","Päron","Mango")

let milkshakes = fruits.map((x) => {return x + "milkshake"}) 

let myName = "Brandon";

let balance = 999.327568585;

console.log(balance.toFixed(3));

//En klass (ett recept på objekt som vi sen skapar upp)
class User {
    constructor(name,age){
        this.name = name;
        this.age = age;
        this.isLegal = age > 18
    }

    greet(){
        console.log("Hej! Jag heter " + this.name)
    }

}


// if(2+2 === 4){
//     return "True"
// } else {
//     return "False"
// }


// What ? True : False

2+2=== 4 ? "Hej" : "Hejdå"

// Två instanser av klassen User
let firstUser = new User("Brandon",31)
let secondUser = new User("Batman",17);

console.log(firstUser,secondUser)
