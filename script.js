// function calculateAge(){
//     this.age = 2026 - this.birthYear
// }
// function setNationality(country,nationality,age){
//     this.country = country;
//     this.nationality = nationality;
//     this.age = age
//     console.log(`${this.firstName} is from ${this.country} and is ${this.nationality} and is ${this.age} years`);
// }


// const kizito ={
//     firstName: "kizito",
//     birthYear: 2009,
// }
// const emmy = {
//     firstName: "Emmy",
//     birthYear: 2007,
// }
// calculateAge.call(kizito);
// console.log(kizito.age);

// calculateAge.call(emmy);
// console.log(emmy.age)

// setNationality.apply(kizito,["Rwanda", "rwandan","19"])
// setNationality.apply(emmy,["America", "American","18"])
// const h1El = document.querySelector("h1")

// setInterval(function(){
//     h1El.textContent = new Date().toLocaleString();
// }, 1000)

// let time = 5;


// const timer = setInterval(function(){
//     if(time === -1){
//         alert("ended");
//         clearInterval(timer);
//         return;
//     };
    
//      const minutes = Math.trunc(time / 60);
//      const seconds = time % 60;
//      h1El.textContent = `${minutes}: ${seconds}`;
//      time --;
// }, 1000)


const numbers = [2, 3, 4, 5, 6, 7];
const newArr = []

for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i] * 2);
}