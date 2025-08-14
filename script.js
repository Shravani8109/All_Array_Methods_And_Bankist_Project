'use strict';

/////////////////////////////////////////////////
/////////////////////////////////////////////////
// BANKIST APP

// Data
const account1 = {
  owner: 'Jonas Schmedtmann',
  movements: [200, 450, -400, 3000, -650, -130, 70, 1300],
  interestRate: 1.2, // %
  pin: 1111,
};

const account2 = {
  owner: 'Jessica Davis',
  movements: [5000, 3400, -150, -790, -3210, -1000, 8500, -30],
  interestRate: 1.5,
  pin: 2222,
};

const account3 = {
  owner: 'Steven Thomas Williams',
  movements: [200, -200, 340, -300, -20, 50, 400, -460],
  interestRate: 0.7,
  pin: 3333,
};

const account4 = {
  owner: 'Sarah Smith',
  movements: [430, 1000, 700, 50, 90],
  interestRate: 1,
  pin: 4444,
};

const accounts = [account1, account2, account3, account4];

// Elements
const labelWelcome = document.querySelector('.welcome');
const labelDate = document.querySelector('.date');
const labelBalance = document.querySelector('.balance__value');
const labelSumIn = document.querySelector('.summary__value--in');
const labelSumOut = document.querySelector('.summary__value--out');
const labelSumInterest = document.querySelector('.summary__value--interest');
const labelTimer = document.querySelector('.timer');

const containerApp = document.querySelector('.app');
const containerMovements = document.querySelector('.movements');

const btnLogin = document.querySelector('.login__btn');
const btnTransfer = document.querySelector('.form__btn--transfer');
const btnLoan = document.querySelector('.form__btn--loan');
const btnClose = document.querySelector('.form__btn--close');
const btnSort = document.querySelector('.btn--sort');

const inputLoginUsername = document.querySelector('.login__input--user');
const inputLoginPin = document.querySelector('.login__input--pin');
const inputTransferTo = document.querySelector('.form__input--to');
const inputTransferAmount = document.querySelector('.form__input--amount');
const inputLoanAmount = document.querySelector('.form__input--loan-amount');
const inputCloseUsername = document.querySelector('.form__input--user');
const inputClosePin = document.querySelector('.form__input--pin');

const displayMovements = function (movements, sort = false) {
  containerMovements.innerHTML = '';

  const movs = sort ? movements.slice().sort((a, b) => a - b) : movements;

  movs.forEach(function (mov, i) {
    const type = mov > 0 ? 'deposit' : 'withdrawal';

    const html = `<div class="movements__row">
          <div class="movements__type movements__type--${type}">${
      i + 1
    } ${type}</div>
          <div class="movements__value">${mov}</div>
        </div>`;
    containerMovements.insertAdjacentHTML('afterbegin', html);
  });
};

const calDisplayBalance = function (acc) {
  acc.balance = acc.movements.reduce((acc, mov) => acc + mov, 0);

  labelBalance.textContent = `${acc.balance} EUR`;
};

const calDisplaySummary = function (acc) {
  const income = acc.movements
    .filter(mov => mov > 0)
    .reduce((acc, mov) => acc + mov, 0);
  labelSumIn.textContent = `${income}`;

  const out = acc.movements
    .filter(mov => mov < 0)
    .reduce((acc, mov) => acc + mov, 0);
  labelSumOut.textContent = `${Math.abs(out)}`;

  const interest = acc.movements
    .filter(mov => mov > 0)
    .map(deposit => (deposit * acc.interestRate) / 100)
    .filter((int, i, arr) => {
      return int >= 1;
    })
    .reduce((acc, int) => acc + int, 0);
  labelSumInterest.textContent = `${interest}`;
};

const createUserNames = function (accs) {
  accs.forEach(function (acc) {
    acc.username = acc.owner
      .toLowerCase()
      .split(' ')
      .map(function (name) {
        return name[0];
      })
      .join('');
  });
};

createUserNames(accounts);

const updateUI = function (acc) {
  //display movements
  displayMovements(acc.movements);

  //display balance
  calDisplayBalance(acc);

  //display summary
  calDisplaySummary(acc);
};

//event handler
let currentAcccount;
btnLogin.addEventListener('click', function (e) {
  //prevent form from submitting
  e.preventDefault();

  currentAcccount = accounts.find(
    acc => acc.username === inputLoginUsername.value
  );
  console.log(currentAcccount);

  if (currentAcccount?.pin === Number(inputLoginPin.value)) {
    //display UI and welcome message
    labelWelcome.textContent = `Welcome back ,${
      currentAcccount.owner.split(' ')[0]
    }`;
    containerApp.style.opacity = 100;

    //clear the input fields
    inputLoginUsername.value = inputLoginPin.value = '';
    inputLoginPin.blur();

    //update UI
    updateUI(currentAcccount);

    // console.log('LOGIN');
  }
});

btnTransfer.addEventListener('click', function (e) {
  e.preventDefault();
  const amount = Number(inputTransferAmount.value);
  const receiverAcc = accounts.find(
    acc => acc.username === inputTransferTo.value
  );
  inputTransferAmount.value = inputTransferTo.value = '';

  if (
    amount > 0 &&
    receiverAcc &&
    currentAcccount.balance >= amount &&
    receiverAcc?.username !== currentAcccount.username
  ) {
    //doing the transfer
    currentAcccount.movements.push(-amount);
    receiverAcc.movements.push(amount);

    //update UI
    updateUI(currentAcccount);
  }
});

btnLoan.addEventListener('click', function (e) {
  e.preventDefault();
  const amount = Number(inputLoanAmount.value);
  if (
    amount > 0 &&
    currentAcccount.movements.some(mov => mov >= amount * 0.1)
  ) {
    //add movement
    currentAcccount.movements.push(amount);

    //update UI
    updateUI(currentAcccount);
  }
  inputLoanAmount.value = '';
});

btnClose.addEventListener('click', function (e) {
  e.preventDefault();

  if (
    inputCloseUsername.value === currentAcccount.username &&
    Number(inputClosePin.value) === currentAcccount.pin
  ) {
    const index = accounts.findIndex(
      acc => acc.username === currentAcccount.username
    );
    //delete account
    accounts.splice(index, 1);

    //hide UI
    containerApp.style.opacity = 0;
  }

  inputCloseUsername.value = inputClosePin.value = '';
});

let sorted = false;
btnSort.addEventListener('click', function (e) {
  e.preventDefault();
  displayMovements(currentAcccount.movements, !sorted);
  sorted = !sorted;
});

/////////////////////////////////////////////////
/////////////////////////////////////////////////
// LECTURES

// const currencies = new Map([
//   ['USD', 'United States dollar'],
//   ['EUR', 'Euro'],
//   ['GBP', 'Pound sterling'],
// ]);

// const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];

/////////////////////////////////////////////////

//SLICE
// let arr = ['a', 'b', 'c', 'd', 'e'];
// console.log(arr.slice(2));
// console.log(arr.slice(-2));
// console.log(arr.slice(-1));
// console.log(arr.slice(1, -2));
// console.log(arr.slice(2, -1));
// console.log(arr.slice());
// console.log([...arr]);

// //SPLICE
// console.log(arr.splice(2));
// console.log(arr);
// console.log(arr.splice(-1));
// console.log(arr);

// //REVERSE
// const arr2 = ['s', 'o', 'u', 'q', 'i'];
// console.log(arr2.reverse());
// console.log(arr2);

// //CONCAT

// const letter = arr.concat(arr2);
// console.log(letter);
// console.log([...arr, ...arr2]);

// //JOIN
// console.log(letter.join('-'));

//AT method
// const dummy = [22, 3, 4, 5, 66, 7, 99];
// console.log(dummy.at(1));

// //getting last array element
// console.log(dummy[dummy.length - 1]);
// console.log(dummy.slice(-1)[0]);
// console.log(dummy.at(-1));
// console.log(dummy.at(-2));
// console.log('shravani'.at(0));
// console.log('shravani'.at(-1));

const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];

// for (const movement of movements)
// for (const [i, movement] of movements.entries())
//   if (movement > 0) {
//     console.log(`Movement ${i + 1} :you deposited ${movement}`);
//   } else {
//     console.log(` Movement ${i + 1} :you withdreaw ${Math.abs(movement)}`);
//   }

// console.log('-------FOREACH-----------');

// movements.forEach(function (move, i, arr) {
// if (movement> 0) {
//   console.log(`you deposited ${movement}`);
// } else {
//   console.log(`you withdreaw ${Math.abs(movement)}`);
// }
// if (move > 0) {
//   console.log(`Movement ${i + 1} :you deposited ${move}`);
// } else {
//   console.log(` Movement ${i + 1} :you withdreaw ${Math.abs(move)}`);
//   }
// });

//0.function(200)
//1.function(450)
//2.function(400)

//Map
const currencies = new Map([
  ['USA', 'united states dollar'],
  ['FRANCE', 'france dollar'],
  ['INDIA', 'rupee'],
]);
// currencies.forEach(function (value, key, map) {
//   console.log(`${key} :${value}`);
// });

// //set
// const currenciesUnique = new Set(['USD', 'GSC', 'USD', 'INDIA', 'GSC']);
// currenciesUnique.forEach(function (value, _, map) {
//   console.log(`${value} :${value}`);
// });

//challenge 1
// const checkdogs = function (dogjulia, dogsketan) {
//   const dogjuliaCorrected = dogjulia.slice();
//   dogjuliaCorrected.splice(0, 1);
//   dogjuliaCorrected.splice(-2);
//   console.log(dogjuliaCorrected);
//   const dogs = dogjuliaCorrected.concat(dogsketan);
//   console.log(dogs);

//   dogs.forEach(function (dog, i) {
//     if (dog >= 3) {
//       console.log(`Dog number ${i + 1} is an adult, and is ${dog} years old`);
//     } else {
//       console.log(`"Dog number ${i + 1} is still a puppy`);
//     }
//   });
// };
// checkdogs([3, 5, 2, 12, 7], [4, 1, 15, 8, 3]);

// const euroToUsd = 1.1;
// const movementsUsd = movements.map(function (mov) {
//   return mov * euroToUsd;
//   // return 23;
// });

//array function
// const movementsUsd = movements.map(mov => mov * euroToUsd);

// console.log(movements);

// console.log(movementsUsd);

// const movementsUsdFor = [];

// for (const mov of movements) movementsUsdFor.push(mov * euroToUsd);
// console.log(movementsUsdFor);

// const movementsDescription = movements.map(
//   (mov, i) =>
//     ` Movement ${i + 1} :You ${mov > 0 ? 'deposited' : 'withdraw'} ${Math.abs(
//       mov
//     )}`
// );
// console.log(movementsDescription);

// const deposit = movements.filter(function (mov) {
//   return mov > 0;
// });
// console.log(movements);
// console.log(deposit);

// const depositFor = [];
// for (const mov of movements) if (mov > 0) depositFor.push(mov);
// console.log(depositFor);

// const withdrawals = movements.filter(function (mov) {
//   return mov < 0;
// });

// console.log(withdrawals);

// const withdrawalsFor = [];
// for (const mov of movements) if (mov < 0) withdrawalsFor.push(mov);
// console.log(withdrawalsFor);

//reduce method

// console.log(movements);

// const balance = movements.reduce(function (acc, curr, i, arr) {
//   console.log(`Iteration ${i} : ${acc} `);

//   return acc + curr;
// }, 0);

//using arrow function

// const balance = movements.reduce((acc, curr) => acc + curr, 0);
// console.log(balance);

// console.log(balance);

// //using for of loop
// let balance2 = 0;

// for (const mov of movements) balance2 += mov;
// console.log(balance2);

//maximum value

// const max = movements.reduce((acc, mov) => {
//   if (acc > mov) return acc;
//   else return mov;
// }, movements[0]);
// console.log(max);

// const min = movements.reduce((acc, mov) => {
//   if (acc < mov) return acc;
//   else return mov;
// }, movements[0]);
// console.log(min);

//challenge 2

// const calcAverageHumanAge = function (ages) {
//   const humanAges = ages.map(age => (age <= 2 ? 2 * age : 16 + age * 4));
//   const adults = humanAges.filter(age => age >= 18);
//   console.log(humanAges);
//   console.log(adults);

//   // const average = adults.reduce((acc, age) => acc + age, 0) / adults.length;

//   const average = adults.reduce(
//     (acc, age, i, arr) => acc + age / arr.length,
//     0
//   );

//   // 2,3 = (2+3)/2=2.5  === 2/2+3/2 = 2.5

//   return average;
// };

// const totalAverage = calcAverageHumanAge([5, 2, 4, 1, 15, 8, 3]);
// console.log(totalAverage);

//PIPELINE
// const euroToUsd = 1.1;
// const totalDepositedUsd = movements
//   .filter(mov => mov > 0)
//   .map(mov => mov + euroToUsd)
//   .reduce((acc, mov) => acc + mov, 0);

// console.log(totalDepositedUsd);

//challenge 3
// const calcAverageHumanAge = ages => {
//   ages
//     .map(age => (age <= 2 ? 2 * age : 16 + age * 4))
//     .filter(age >= 18)
//     .reduce((acc, age, i, arr) => acc + age / arr.length, 0);
// };

// const totalAverage = calcAverageHumanAge([5, 2, 4, 1, 15, 8, 3]);
// console.log(totalAverage);

// const firstWithdrawal = movements.find(mov => mov < 0);
// console.log(movements);
// console.log(firstWithdrawal);

// console.log(accounts);
// const account = accounts.find(acc => acc.owner === 'jessica davis');
// console.log(account);

// //using for of loop

// let balance2;
// for (const acc of accounts) {
//   if (acc.owner === 'jessica davis') {
//     balance2 = acc.balance;
//     break;
//   }
// }
// console.log(balance2);

//the new findLast and findLastIndex methods

// console.log(movements);

// const lastWithdrawal = movements.findLast(mov => mov < 0);
// console.log(lastWithdrawal);

// //your latest large movement was x movements ago

// const latestLargeMovementIndex = movements.findLastIndex(
//   mov => Math.abs(mov) > 1000
// );
// console.log(latestLargeMovementIndex);
// console.log(`your latest large movement was ${latestLargeMovementIndex} movements ago
// `);

// console.log(movements);

// const anyDeposits = movements.some(mov => mov > 1200);
// console.log(anyDeposits);

// // EVERY
// console.log(movements.every(mov => mov > 0));
// console.log(account4.movements.every(mov => mov > 0));

// //seperate callback
// const deposit = mov => mov > 0;
// console.log(movements.some(deposit));
// console.log(movements.every(deposit));

//challenge 4

// const breeds = [
//   {
//     breed: 'German Shepherd',
//     averageWeight: 32,
//     activities: ['fetch', 'swimming'],
//   },
//   {
//     breed: 'Dalmatian',
//     averageWeight: 24,
//     activities: ['running', 'fetch', 'agility'],
//   },
//   {
//     breed: 'Labrador',
//     averageWeight: 28,
//     activities: ['swimming', 'fetch'],
//   },
//   {
//     breed: 'Beagle',
//     averageWeight: 12,
//     activities: ['digging', 'fetch'],
//   },
//   {
//     breed: 'Husky',
//     averageWeight: 26,
//     activities: ['running', 'agility', 'swimming'],
//   },
//   {
//     breed: 'Bulldog',
//     averageWeight: 36,
//     activities: ['sleeping'],
//   },
//   {
//     breed: 'Poodle',
//     averageWeight: 18,
//     activities: ['agility', 'fetch'],
//   },
// ];

// //1.
// const HuskyWeight = breeds.find(breed => breed.breed === 'Husky').averageWeight;
// console.log(HuskyWeight);

// //2.
// const dogBothActivities = breeds.find(
//   breed =>
//     breed.activities.includes('fetch') && breed.activities.includes('running')
// ).breed;
// console.log(dogBothActivities);

// //3.
// // const allActivities = breeds.map(breed => breed.activities).flat();
// const allActivities = breeds.flatMap(breed => breed.activities);

// console.log(allActivities);

// //4.
// const uniqueActivities = [...new Set(allActivities)];
// console.log(uniqueActivities);

// //5.
// const swimmingAdjecent = [
//   ...new Set(
//     breeds
//       .filter(breed => breed.activities.includes('swimming'))
//       .flatMap(breed => breed.activities)
//       .filter(activity => activity !== 'swimming')
//   ),
// ];
// console.log(swimmingAdjecent);

// //6.
// console.log(breeds.every(breed => breed.averageWeight > 10));

// //7.
// console.log(breeds.some(breed => breed.activities.length > 3));

// //BONUS
// const fetchWeights = breeds
//   .filter(breed => breed.activities.includes('fetch'))
//   .map(breed => breed.averageWeight);

// const haviestFetch = Math.max(...fetchWeights);

// console.log(fetchWeights);
// console.log(haviestFetch);

//SORTING
//strings --make changes in original array

// const owners = ['shravani', 'piyu', 'neha', 'deepa', 'raj', 'madhuri'];
// console.log(owners.sort());
// console.log(owners);

//numbers

// const numbers = [20, 40, 69, 2, 4, 56, 7];
// console.log(numbers.sort());

// console.log(movements);

// //return <0,a,b (keep order)
// //return >0,b<a (switch order)

// //ASCENDING ORDER
// movements.sort((a, b) => {
//   if (a > b) return 1;
//   if (b > a) return -1;
// });
// console.log(movements);

// //DECENDING ORDER
// movements.sort((a, b) => {
//   if (a > b) return -1;
//   if (b > a) return 1;
// });
// console.log(movements);

// //ARRAY GROUPING

// console.log(movements);
// const groupedMovements = Object.groupBy(movements, movement =>
//   movement > 0 ? 'deposits' : 'withdrawals'
// );
// console.log(groupedMovements);

// const groupedByActivity = Object.groupBy(accounts, acc => {
//   const movementCount = acc.movements.length;
//   if (movementCount >= 8) return 'very active';
//   if (movementCount >= 4) return 'active';
//   if (movementCount >= 1) return ' moderate';
//   return 'inactive';
// });
// console.log(groupedByActivity);

//array methods practice
//1.
// const bankDepositSum = accounts
//   .flatMap(acc => acc.movements)
//   .filter(mov => mov > 0)
//   .reduce((sum, curr) => sum + curr, 0);
// console.log(bankDepositSum);

// //2.
// const numDeposit1000 = accounts
//   .flatMap(acc => acc.movements)
//   .filter(mov => mov >= 1000).length;
// console.log(numDeposit1000);

//coding challenge -5
//1.
const dogs = [
  { weight: 22, curFood: 250, owners: ['Alice', 'Bob'] },
  { weight: 8, curFood: 200, owners: ['Matilda'] },
  { weight: 13, curFood: 275, owners: ['Sarah', 'John'] },
  { weight: 32, curFood: 340, owners: ['Michael'] },
];

//1.
dogs.forEach(dog => (dog.recFood = Math.floor(dog.weight ** 0.75 * 28)));
console.log(dogs);

//2.
const dogSarah = dogs.find(dog => dog.owners.includes('Sarah'));
console.log(
  `sarah's dog eat too ${
    dogSarah.curFood > dogSarah.recFood ? 'much' : 'little'
  }`
);

//3.
const ownersTooMuch = dogs
  .filter(dog => dog.curFood > dog.recFood)
  .flatMap(dog => dog.owners);
console.log(ownersTooMuch);

//4.

console.log(dogs.some(dogs => dogs.curFood === dogs.recFood));
