function calculateSleepTime(times) {
  let sum = 0;
  for (let time of times) {
    if (typeof time !== "number") {
      return "Invalid";
    }
    sum += time;
  }
  return sum;
}

let result = calculateSleepTime([100, 3800]);

if (result === "Invalid") {
  console.log(result);
} else {
  let hourSleep = Math.floor(result / 3600);
  let remaining = result % 3600;
  let minuteSleep = Math.floor(remaining / 60);
  let secondSleep = remaining % 60;
  let finalResult = {
    hour: hourSleep,
    minute: minuteSleep,
    second: secondSleep,
  };
  console.log(finalResult);
}
