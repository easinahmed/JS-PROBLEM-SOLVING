// Celsius to Fahrenheit
const celsiusToFahrenheit = (celsius) => {
  return (celsius * 9/5) + 32;
};

// console.log(celsiusToFahrenheit(0)); 

// Counting Repeated numbers 
const arr = [5,6,11,12,98, 5]
const countRepeatedNumbers = (numbers, find) => {
  let count = 0;
  for (const num of numbers) {
    if (num === find) {
        count++
    }
  }
  return count
}
  
// console.log(countRepeatedNumbers(arr, 5));
// console.log(countRepeatedNumbers(arr, 25));

// Cpunting Vowels in a String
const countVowels = (str) => {
    let count = 0
    const vowels = "aeiouAEIOU"
    for (const char of str) {
        if (vowels.includes(char)) {
            count++
        }
        
    }
    return count
}

// console.log(countVowels("Hello Developer"))

// Find Longest word(s) in a String
const findLongestWord = (str) => {
    let words = str.split(" ")
    let maxLength = 0
    for (const word of words) {
        if (word.length > maxLength) {
            maxLength = word.length
        }
    }
    
    let longestWords = words.filter(word => word.length === maxLength)
    
    return longestWords
}


// console.log(findLongestWord("hello i am learning programming and i will be a programmer soon"));

// a random number generator between 10 and 20
const randomNum = Math.floor(Math.random() * (20 - 10 + 1)) + 10;
// console.log(randomNum);

// Find min num in an array
const findMinNum = (arr) => {
    // if (arr.length === 0) return null; 
    // let minNum = arr[0]
    // for (const num of arr) {
    //     if (num < minNum) {
    //         minNum = num;
    //     }
    // }
    // return minNum;
    if (arr.length === 0) return null; 
    return Math.min(...arr);
}

// console.log(findMinNum([]));


// find small words in array
const friends = ["Solayman", "Sami", "Ali", "Omar", "Hassan", "Hussein", "Yousef", "Ahmad", "Abdullah", "Mohammed", "Ak"]

const findSmallWords = (arr) => {
    let smallWords = arr[0]
    for (const names of arr) {
        if (names.length <smallWords.length) {
            smallWords = names
        }
    }
    return smallWords
}

// console.log(findSmallWords(friends));


// Total Budget Of devices
const devices = [
    { name: "Laptop", price: 1000 },
    { name: "Smartphone", price: 500 },
    { name: "Tablet", price: 300 }
];

const totalBudget = (devices) => {
    let total = 0;
    for (const device of devices) {
        total += device.price;
    }
    return total;
}

// console.log(totalBudget(devices));

// average price of devices


const averagePrice = (phones) => {
    let totalPrice = 0;
    for (const phone of phones) {
        totalPrice += phone.price;
    }
    return totalPrice / phones.length;
}

const phones = [
{ model: "PhoneA", brand: "Iphone", price: 95000 },
{ model: "PhoneB", brand: "Samsung", price: 40000 },
{ model: "PhoneC", brand: "Oppo", price: 26000 },
{ model: "PhoneD", brand: "Nokia", price: 35000 },
{ model: "PhoneE", brand: "Iphone", price: 105000 },
{ model: "PhoneF", brand: "HTC", price: 48000 },
];

// console.log(Math.floor(averagePrice(phones)));

// Salary increase by experience
// 

const totalSalary = (employees) => {
    let total = 0;
    for (const employee of employees) {
         total += employee.starting + (employee.experience * employee.increment)
    }
    return total;
}

    const employees = [

{ name: "shahin", experience: 5, starting: 20000, increment: 5000 },
{ name: "shihab", experience: 3, starting: 15000, increment: 7000 },
{ name: "shikot", experience: 9, starting: 30000, increment: 1000 },
{ name: "shohel", experience: 0, starting: 29000, increment: 4000 },
];

console.log(totalSalary(employees));