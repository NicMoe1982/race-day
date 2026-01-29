//Race registration number is given randomly
let raceNumber = Math.floor(Math.random() * 1000);
    console.log(`Congratulations! Your race number is ${raceNumber}.`);

//Registration status and age
const earlyBird = true;
const age = 85;

//Check if the runner is an early bird and an adult
if (earlyBird && age >= 18) {
  raceNumber += 1000;
}   

//Determine race time based on age and registration status
if (earlyBird && age >= 18) {
  console.log(`${raceNumber}, your race will start at 9:30 am.`);
} else if (!earlyBird && age >= 18) {
  console.log(`${raceNumber}, your race will start at 11:00 am.`);
} else if (age < 18) {
  console.log(`${raceNumber}, your race will start at 12:30 pm.`);
}
