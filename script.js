'use strict';

/* mockData check */

if (typeof mockData === "undefined") {
  throw new Error("mockData is not loaded. Check that mockData.js is loaded before script.js.");
}

console.log("script.js loaded");
console.log("MockData length:", mockData.length);

const profile = {};

/* first name */
while (true) {
  const input = prompt("What is your first name?");
  if (input && input.trim() !== "" && isNaN(Number(input))) {
    profile.first_name = input.trim();
    break;
  }
  alert("Please enter a valid first name (letters, not empty).");
}

/* last name  */
while (true) {
  const input = prompt("What is your last name?");
  if (input && input.trim() !== "" && isNaN(Number(input))) {
    profile.last_name = input.trim();
    break;
  }
  alert("Please enter a valid last name (letters, not empty).");
}

/* age */
while (true) {
  const input = Number(prompt("What is your age?"));
  if (Number.isInteger(input) && input >= 18) {
    profile.age = input;
    break;
  }
  alert("Age must be a number and 18 or older.");
}

/* gender */
while (true) {
  const input = prompt("What is your gender? (M, F or X)");
  if (!input) {
    alert("Please enter M, F or X.");
    continue;
  }

  const gender = input.trim().toUpperCase();

  if (gender === "M" || gender === "F" || gender === "X") {
    profile.gender = gender;
    break;
  }

  alert("Please enter M, F or X.");
}

/* gender interest */
while (true) {
  const input = prompt("Which gender are you interested in? (M, F or X)");
  if (!input) {
    alert("Please enter M, F or X.");
    continue;
  }

  const genderInterest = input.trim().toUpperCase();

  if (genderInterest === "M" || genderInterest === "F" || genderInterest === "X") {
    profile.gender_interest = genderInterest;
    break;
  }

  alert("Please enter M, F or X.");
}

/* location */
while (true) {
  const input = prompt("Where do you live? (city or rural)");
  if (!input) {
    alert("Please enter 'city' or 'rural'.");
    continue;
  }

  const location = input.trim().toLowerCase();

  if (location === "city" || location === "rural") {
    profile.location = location;
    break;
  }

  alert("Please enter 'city' or 'rural'.");
}

/* minimum age */
while (true) {
  const input = Number(prompt("What is the minimum age you are interested in?"));
  if (Number.isInteger(input) && input >= 18) {
    profile.min_age_interest = input;
    break;
  }
  alert("Minimum interested age must be 18 or older.");
}

/* max age */
while (true) {
  const input = Number(prompt("What is the maximum age you are interested in?"));
  if (
    Number.isInteger(input) &&
    input >= 18 &&
    input > profile.min_age_interest
  ) {
    profile.max_age_interest = input;
    break;
  }
  alert("Maximum interested age must be 18+ and higher than minimum age.");
}

/* matching */
const matches = [];

for (const person of mockData) {
  const ageMatch =
    person.age >= profile.min_age_interest &&
    person.age <= profile.max_age_interest &&
    profile.age >= person.min_age_interest &&
    profile.age <= person.max_age_interest;

  const genderMatch = person.gender === profile.gender_interest;
  const interestMatch = person.gender_interest === profile.gender;
  const locationMatch = person.location === profile.location;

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
    console.log(`${match.first_name} ${match.last_name} — Age: ${match.age}, Location: ${match.location}`);
  }
}
