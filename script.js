'use strict';

if (typeof mockData === "undefined") {
  throw new Error(
    "mockData is not loaded. Make sure mockData.js is loaded before script.js."
  );

}

console.log('script.js loaded');
console.log('MockData length:', mockData.length);

const profile = {};

/* first name */
while (true) {
  const input = prompt("What is your first name?");
  if (input && input.trim() !== "") {
    profile.first_name = input.trim();
    break;
  }
  alert("Please enter a valid first name.");
}

/* last name */
while (true) {
  const input = prompt("What is your last name?");
  if (input && input.trim() !== "") {
    profile.last_name = input.trim();
    break;
  }
  alert("Please enter a valid last name.");
}

/* age */
while (true) {
  const input = Number(prompt("What is your age?"));
  if (Number.isInteger(input) && input >= 18) {
    profile.age = input;
    break;
  }
  alert("Age must be 18 or older.");
}

/* gender */
while (true) {
  const input = prompt("What is your gender? (M, F or X)").toUpperCase();
  if (input === "M" || input === "F" || input === "X") {
    profile.gender = input;
    break;
  }
  alert("Please enter M, F or X.");
}

/* gender interest */
while (true) {
  const input = prompt("Which gender are you interested in? (M, F or X)").toUpperCase();
  if (input === "M" || input === "F" || input === "X") {
    profile.gender_interest = input;
    break;
  }
  alert("Please enter M, F or X.");
}

/* location */
while (true) {
  const input = prompt("Where do you live? (city or rural)").toLowerCase();
  if (input === "city" || input === "rural") {
    profile.location = input;
    break;
  }
  alert("Please enter either 'city' or 'rural'.");
}

/* min age interest */
while (true) {
  const input = Number(prompt("What is the minimum age you are interested in?"));
  if (Number.isInteger(input) && input >= 18) {
    profile.min_age_interest = input;
    break;
  }
  alert("Minimum age must be 18 or older.");
}

/* max age interest */
while (true) {
  const input = Number(prompt("What is the maximum age you are interested in?"));
  if (
    Number.isInteger(input) &&
    input >= 18 &&
    input >= profile.min_age_interest
  ) {
    profile.max_age_interest = input;
    break;
  }
  alert("Maximum age must be 18+ and not smaller than the minimum age.");
}

/* matching  */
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

/* output */
console.log("Your profile:", profile);
console.log("Number of matches:", matches.length);

if (matches.length === 0) {
  console.log("No matches found.");
} else {
  console.log("Your possible matches:");
  for (const match of matches) {
    console.log(
      `${match.first_name} ${match.last_name} — Age: ${match.age}, Location: ${match.location}`
    );
  }
}
