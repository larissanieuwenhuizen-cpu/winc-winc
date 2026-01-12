'use strict';

console.log('script.js loaded');
console.log(mockData.length);

const profile = {};

/* first name */
let firstName;
while (true) {
  firstName = prompt("What is your first name?");
  if (firstName && firstName.trim() !== "") {
    profile.first_name = firstName.trim();
    break;
  }
  alert("Please enter a valid first name.");
}

/* last name */
let lastName;
while (true) {
  lastName = prompt("What is your last name?");
  if (lastName && lastName.trim() !== "") {
    profile.last_name = lastName.trim();
    break;
  }
  alert("Please enter a valid last name.");
}

/* age */
let age;
while (true) {
  age = Number(prompt("What is your age?"));
  if (Number.isInteger(age) && age >= 18) {
    profile.age = age;
    break;
  }
  alert("Please enter a valid age (18 or older).");
}

/* gender */
let gender;
while (true) {
  gender = prompt("What is your gender? (M, F or X)").toUpperCase();
  if (gender === "M" || gender === "F" || gender === "X") {
    profile.gender = gender;
    break;
  }
  alert("Please enter M, F or X.");
}

/* gender interest */
let genderInterest;
while (true) {
  genderInterest = prompt("Which gender are you interested in? (M, F or X)").toUpperCase();
  if (genderInterest === "M" || genderInterest === "F" || genderInterest === "X") {
    profile.gender_interest = genderInterest;
    break;
  }
  alert("Please enter M, F or X.");
}

/* location */
let userLocation;
while (true) {
  userLocation = prompt("Where do you live? (city or rural)").toLowerCase();
  if (userLocation === "city" || userLocation === "rural") {
    profile.location = userLocation;
    break;
  }
  alert("Please enter either 'city' or 'rural'.");
}

/* min age interest */
let minAge;
while (true) {
  minAge = Number(prompt("What is the minimum age you are interested in?"));
  if (Number.isInteger(minAge) && minAge >= 18) {
    profile.min_age_interest = minAge;
    break;
  }
  alert("Minimum age must be 18 or older.");
}

/* max age interest */
let maxAge;
while (true) {
  maxAge = Number(prompt("What is the maximum age you are interested in?"));
  if (Number.isInteger(maxAge) && maxAge >= 18 && maxAge >= minAge) {
    profile.max_age_interest = maxAge;
    break;
  }
  alert("Maximum age must be 18+ and not smaller than the minimum age.");
}


/* matching */
const matches = [];

for (const person of mockData) {

  const ageMatch =
    person.age >= profile.min_age_interest &&
    person.age <= profile.max_age_interest &&
    profile.age >= person.min_age_interest &&
    profile.age <= person.max_age_interest;

  const genderMatch =
    person.gender === profile.gender_interest;

  const interestMatch =
    person.gender_interest === profile.gender;

  const locationMatch =
    person.location === profile.location;

  if (ageMatch && genderMatch && interestMatch && locationMatch) {
    matches.push(person);
  }
}

console.log("Your profile:", profile);
console.log("Your matches:", matches);
console.log("Number of matches:", matches.length);

if (matches.length === 0) {
  console.log("No matches found.");
} else {
  console.log("Your possible matches:");

  for (let i = 0; i < matches.length; i++) {
    const person = matches[i];

    const output =
      person.first_name +
      " " +
      person.last_name +
      " — Age: " +
      person.age +
      ", Location: " +
      person.location;

    console.log(output);
  }
}

