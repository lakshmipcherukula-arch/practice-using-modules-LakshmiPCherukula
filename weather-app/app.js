//Imports the yargs library to parse command line arguments.
const yargs = require('yargs');
//Imports chalk to color output in the terminal.
const chalk = require('chalk');
//returns only the user-provided arguments
const {hideBin} = require('yargs/helpers');
// Parses command line arguments into an object named argv.
const argv = yargs(hideBin(process.argv)).parse();
const city = argv.city;// extracts the city value from the args
const weather = {
    "NewYork": "Cloudy 70F",
    "Philadelphia": "Sunny 75F"
};
// Checks if the requested city exists in the weather object.
if (weather[city]) {
    console.log(chalk.green(city));
    console.log(chalk.blue(weather[city]));
} else {
    console.log(chalk.red("Invalid city name."));
}
