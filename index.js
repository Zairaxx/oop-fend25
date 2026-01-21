class Book {
    constructor(title,author){
        this.title = title;
        this.author = author;
    }
    getTitle(){ return "Titel: " + this.title}
    getAuthor() {return "Författare: " + this.author}
}

let book1 = new Book("Harry Potter", "JK Rowling")
let book2 = new Book("Harry Potter 2", "JK Rowling")

//Uppgift 2

class Employee {
    constructor(firstName,lastName){
        this.fullname = `${firstName} ${lastName}`;
        this.email = `${firstName}.${lastName}@ankademin.com`.toLowerCase();    
    }
}

const employee1 = new Employee("Brandon", "Tsegai");

//Uppgift 3

class Calculator {

    add(a,b){
        return a+b
    }
    subtract(a,b){
        return a-b
    }
    multiply(x,y){
        return x*y
    }
    divide(x,y){
        return x/y 
    }


}

let calculator = new Calculator()

// console.log(calculator.add(50,50));

//Uppgift 4

class IceCream {
    constructor(flavor,numSprinkles){
        this.flavor = flavor;
        this.numSprinkles = numSprinkles;
    }
    getSweetness(){
        let sweetness = this.numSprinkles;

        if(this.flavor === "Vanilla" || this.flavor === "ChocolateChip"){
            sweetness += 5;
        } else if (this.flavor === "Strawberry" || this.flavor === "Chocolate"){
            sweetness +=10;
        } else {
             return sweetness
        }
        return sweetness
    }
}

let vanillaIceCream = new IceCream("Vanilla", 11);
let strawberryIceCream = new IceCream("Strawberry", 7);
let chocolateIceCream = new IceCream("Chocolate",20)

vanillaIceCream.getSweetness() // 16

const sweetestIceCream = (arr) => {

    let highestSweetness = 0;
    arr.forEach(x => {
       let sweetness = x.getSweetness();
       if(sweetness > highestSweetness){
        highestSweetness = sweetness;
       }
    })
    return highestSweetness
}

console.log(sweetestIceCream([vanillaIceCream,strawberryIceCream, chocolateIceCream]));