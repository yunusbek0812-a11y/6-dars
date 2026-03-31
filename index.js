// Array.prototype.a = function(){
//   for (let i = 0; i < this.length; i++) {
//   if(typeof this[i] === "number"){
//     this[i] = this[i] + ""
    
//   }
//   }
//   return this 
// }
// let arr = ["apple","banana",1,"nice"]

// console.log(arr.a());


//  String.prototype.c = function(){
//   let str = ""
//   for (let i = this.length - 1; i >= 0; i--) {
// str += this[i]
//   }
//   return str 
// }

// let str = "55431241154 "
// console.log(str.c());


// Object.prototype.b = function(){
//   let obj = ""
// }

// class MyMath {
//   static add(a, b) {
//     return a + b
//   }

//   static substract(a, b) {
//     return a - b
//   }
// }

// console.log(MyMath.substract(3, 5));

// class MyMath {
// static add(a,b){
//   return a + b
// }
// static substract(a,b){
//   return a / b 
// }
// }

// console.log(MyMath.substract(3 , 6));



//uyga vazifa 
// 1-masala
Array.prototype.multiplyTwo = function () {
  return this.map(num => num * 2);
};

// console.log([1, 2, 3].multiplyTwo()); 

// 2-masala 
String.prototype.reverse = function () {
  return this.split('').reverse().join('');
};

// console.log("hello".reverse()); 

// 3-masala 
function User(name) {
  this.name = name;
}
User.prototype.sayHello = function () {
  return `Hello ${this.name}`;
};
let u = new User("Behruz");
// console.log(u.sayHello());

// 4-masala 
function Car(name ){
  this.name = name 
}

Car.prototype.getName = function(){
  return this.name 
}

let a = new Car ("BMW")
let b = new Car ("Mercedes")

// console.log([a.getName(), b.getName()]);

// 5-masala 
Array.prototype.MyConcat = function(arr){
  return[...this, ...arr]
}
// console.log([1,2].MyConcat([3,4]));

// 6-masala 
Object.prototype.myKeys = function () {
  return Object.keys(this);
};

// console.log({a:1, b:2}.myKeys());

// 7-masala 
Object.prototype.sayHi = function(){
  return "Hi"
}

let obj = {}

// console.log(obj.sayHi());

delete Object.prototype.sayHi

// console.log("sayHi" in obj);

// 8-masala 
String.prototype.toUpperCustom  = function (){
  return this.toUpperCase()
}

// console.log("salom".toUpperCustom());

// 9-masala 
Array.prototype.sum = function(){
  return this.reduce((a,b) => a + b, 0)
}
// console.log([1,2,3,4].sum());

// 10-masala 
Object.prototype.valuesSum = function () {
  return Object.values(this).reduce((a,b) => a + b, 0)
}

// console.log({a: 5, b: 10, c: 3}.valuesSum());