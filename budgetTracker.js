// Global variable
let totalBudget = 0; 

function addExpense(expense){

    let newTotalBudget = totalBudget + expense; // totalBudget variable as a global variable can be accessed inside the addExpense function
    totalBudget = newTotalBudget; // updating of the global variable 

    console.log(`The new total budget is ${totalBudget}`);// Print out the updated global variable
    //return totalBudget;

}



function getExpenseDetails(description, cost){

    //Local variables
    let expenseDescription = description;
    let expenseCost = cost;

    console.log(`The expense description is ${expenseDescription} whose cost is ${expenseCost}`); //Variables can only be accessed inside the function

}


//Test case
addExpense(50); 
addExpense(100);
getExpenseDetails("Groceries", 30);
console.log(totalBudget); // Expected result: 150 =. totalBudget can be accessed since it is a global variable

/* Ensure that the variables used inside getExpenseDetails are not accessible outside the function
//console.log(`The expense description is ${expenseDescription} whose cost is ${expenseCost}`); */