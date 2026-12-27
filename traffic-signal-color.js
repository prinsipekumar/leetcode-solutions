var trafficSignal = function(timer) {
    if (timer === 0) return "Green";
    if (timer === 30) return "Orange";
    if (timer > 30 && timer <= 90) return "Red";
    return "Invalid";
};

console.log(trafficSignal(60));  //Red
console.log(trafficSignal(30));  //Orange
console.log(trafficSignal(0));  //Green
console.log(trafficSignal(5));  //Invalid
