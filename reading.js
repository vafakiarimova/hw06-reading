// reading.js - a week of reading
let sum = 0;
let bigDays = 0;
let activeDays = 0;

for (let day = 1; day <= 7; day++) {
  if (day === 4) {
    continue;
  }

  const pages = 10 + day;
  sum += pages;
  activeDays++;

  if (pages > 13) {
    bigDays++;
  }
}

const average = sum / activeDays;

let bookPages = 0;
let bookDays = 0;
const bookGoal = 200;
const perDay = 15;

while (bookPages < bookGoal) {
  bookPages += perDay;
  bookDays++;
}

console.log(`სულ გვერდები: ${sum}`);
console.log(`13-ზე მეტი გვერდის დღეები: ${bigDays}`);
console.log(`საშუალო: ${average}`);
console.log(`200-გვერდიანი წიგნი დასრულდება ${bookDays} დღეში`);