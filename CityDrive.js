console.log("Welcome to CityDrive Car Rental!");//wilcome the users
console.log();//put the blank line

const readline = require("readline");//const makes a value that will not change. require loads a ready-made tool called readline.
const rl = readline.createInterface({  //create an interface called rl.
  input: process.stdin,  //listen to what the user types.
  output: process.stdout  //show to the output.
});
const models = ["Small Cars","Sedans","SUVs","Luxury Cars","Vans"];//the five style of the cars
const wantedcars = {};//use wantedcars to save the quantities.
const wantedServices = {};//use wantedServices to save the services.
const services = ["GPS Navigation", "Child Seat", "Insurance"];//the three services
const carPrices = {//define the price of each style of car
  "Small Cars": 45,
  "Sedans": 60,
  "SUVs": 85,
  "Luxury Cars": 120,
  "Vans": 100,
};
const Names = {//define the names of the cars
  "Small Cars": "Small Car",
  "Sedans": "Sedan",
  "SUVs": "SUV",
  "Luxury Cars": "Luxury Car",
  "Vans": "Van",
};
const servicePrices = {//define the prices of the services
  "GPS Navigation": 10,
  "Child Seat": 8,
  "Insurance": 15,
};

let days = 0;//make it to 0
let additionalServicesCost = 0;//make it to 0
let discount = 0;//save the discount amount
let finalAmount = 0;//save the amount
let totalCost = 0;//save the totalcost
let totalPaid = 0;//save the total amount already paid

function askNextCar() {//difine the function askNextCar
  if (models.length === 0) {//weahter the style is finish
    console.log();//put the blank line
    askDays();//ask for the number of days
  } else {
    const Model = models[0];//get the car style
    rl.question(`How many ${Model} cars do you want? `, (answer) => {//ask the user how many car they want
      wantedcars[Model] = Number(answer);//save the number
      models.shift();//aviod to always ask the same car
      askNextCar();//ask for the next car
    });
  }
}
askNextCar();//begine to ask


function askDays() {//define the function that asks for the number of days
  rl.question(`How many days do you want to rent? `, (answer) => {//ask for the number of days
    days = Number(answer);//save to a number
    console.log();//put the blank line
    askServices();//ask for the next services
  });
}


function askServices() {//define the function that asks for the services
  if (services.length === 0) {//weahter the services is finish
    console.log();//put the blank line
    console.log("===== CITYDRIVE RENTAL RECEIPT =====");//print the receipt
    calculateCarCosts();//calculate the cost of each style of car
    calculateAdditionalServices();//calculate the cost of the services
    calculateSummary();//calculate the summary
    askPayment();//ask the customer to enter the payment 
  } else {
    const service = services[0];//get the service
    rl.question(`Do you want ${service}? (1 = yes, 0 = no) `, (answer) => {//ask the user if they want the service
      wantedServices[service] = Number(answer);//save the answer 
      services.shift();//avoid to always ask the same service
      askServices();//ask for the next service
    });
  }
}


function calculateCarCosts() {//define the function that calculates the cost of each style of car
  for (const Model in carPrices) {//loop through the carPrices 
    const quantity = wantedcars[Model];//get the quantity wanted
    const pricePerDay = carPrices[Model];//get the price per day
    const carCost = quantity * pricePerDay * days;//calculate the total cost
    totalCost += carCost;//add the cost to the total
    console.log( `${Names[Model]}: ${quantity} x $${pricePerDay} x ${days} days = $${carCost}`);//print the cost of each style of car
  }
}


function calculateAdditionalServices() {//calculate and print the service costs
  console.log();//output a blank line
  console.log("Additional Services:");//print the  additional services
  for (const service in servicePrices) {
    const selected = wantedServices[service];//get the quantity of the service
    const serviceCost = selected * servicePrices[service];//calculate the cost
    additionalServicesCost += serviceCost;//add the cost to the total
    console.log(`${service}: $${serviceCost}`);//print the cost of each service
  }
console.log();//put a blank line
console.log("----------------------------------------");//print the ---------------
}


function calculateSummary() {//calculate the discount and final amount
  if (totalCost > 300) {//if the total cost is more than 300, give a discount of 30
    discount = 30;
  } else {//if the total cost is less than 300, give a discount of 0
    discount = 0;
  }
  finalAmount = totalCost + additionalServicesCost - discount;//calculate the final amount
  console.log(`Vehicle rental total: $${totalCost}`);//print the total cost of the cars
  console.log(`Additional services: $${additionalServicesCost}`);// print the total cost of the services
  console.log(`Discount: $${discount}`);//print the discount
  console.log(`Final amount: $${finalAmount}`);//print the final amount
  console.log();//put a blank line
  console.log("----------------------------------------");//print the divider line
}


function askPayment() {//ask for payment and calculate the change
  console.log();//put a blank line before the payment prompt
  rl.question("Enter payment amount: $", (answer) => {//ask for the payment amount
    const payment = Number(answer);//convert the payment to a number
    totalPaid += payment;//add the payment to the total paid
    if (totalPaid < finalAmount) {// whether the payment is insufficient
      const remaining = finalAmount- totalPaid;//calculate the unpaid amount
      console.log(`Insufficient payment. You still owe $${remaining}.`);
      askPayment();//ask the customer to enter the payment again
    } else {
      const change = totalPaid - finalAmount;//calculate the change
      console.log(`Payment received: $${payment}`);//print the payment received
      console.log(`Change: $${change}`);//print the change
      console.log();//put a blank line
      console.log("Thank you for choosing CityDrive!");//print the Thank you for choosing CityDrive!
      rl.close();//close readline 
    }
  });
}

