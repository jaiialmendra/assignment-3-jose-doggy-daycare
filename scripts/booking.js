/********* create variables *********/
// useful variables might be: the cost per day, the number of days selected, and elements on the screen that will be clicked or will need to be modified.
// Do any of these variables need to be initialized when the page is loaded?
// When do they need to be reset or updated?

var fullDayRate = 35;
var halfDayRate = 20;
var dailyRate = fullDayRate;
var dayCounter = 0;
var calculatedCost = document.getElementById("calculated-cost");
var clearButton = document.getElementById("clear-button");
var fullButton = document.getElementById("full");
var halfButton = document.getElementById("half");

/********* calculate *********/
// when a calculation is needed, set the innerHTML of the calculated-cost element to the appropriate value

function calculateCost() {
    calculatedCost.innerHTML = dayCounter * dailyRate;
}

/********* colour change days of week *********/
// when the day buttons are clicked, we will apply the "clicked" class to that element, and update any other relevant variables. Then, we can recalculate the total cost.
// added challenge: don't update the dayCounter if the same day is clicked more than once. hint: .classList.contains() might be helpful here!

function addDayListener(dayId) {
    var dayElement = document.getElementById(dayId);
    dayElement.addEventListener("click", function () {
        if (!dayElement.classList.contains("clicked")) {
            dayElement.classList.add("clicked");
            dayCounter = dayCounter + 1;
            calculateCost();
        }
    });
}

addDayListener("monday");
addDayListener("tuesday");
addDayListener("wednesday");
addDayListener("thursday");
addDayListener("friday");

/********* clear days *********/
// when the clear-button is clicked, the "clicked" class is removed from all days, any other relevant variables are reset, and the calculated cost is set to 0.

clearButton.addEventListener("click", function () {
    var days = ["monday", "tuesday", "wednesday", "thursday", "friday"];
    for (var i = 0; i < days.length; i++) {
        document.getElementById(days[i]).classList.remove("clicked");
    }
    dayCounter = 0;
    calculateCost();
});

/********* change rate *********/
// when the half-day button is clicked, set the daily rate to $20, add the "clicked" class to the "half" element, remove it from the "full" element, and recalculate the total cost.

halfButton.addEventListener("click", function () {
    dailyRate = halfDayRate;
    halfButton.classList.add("clicked");
    fullButton.classList.remove("clicked");
    calculateCost();
});

// when the full-day button is clicked, the daily rate is set back to $35, the clicked class is added to "full" and removed from "half", and the total cost is recalculated.

fullButton.addEventListener("click", function () {
    dailyRate = fullDayRate;
    fullButton.classList.add("clicked");
    halfButton.classList.remove("clicked");
    calculateCost();
});
