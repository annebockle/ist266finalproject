window.onload = function() {
   document.forms[0].onsubmit = function() {
      if (this.checkValidity()) alert("No invalid data detected. No data is being kept! Thank you for your submission!");
      return false;
   };
};

/* keeps clock running to update */
runClock();
setInterval("runClock()", 1000);

/* function to keep time since initialization updated */
function runClock() {
    var currentDay = new Date();
    var initDay = new Date("Nov 17, 2026 12:34:47");
    var daysSince = (currentDay - initDay) / (1000 * 60 * 60 * 24);
    var hoursSince = (daysSince - Math.floor(daysSince)) * 24;
    var minutesSince = (hoursSince - Math.floor(hoursSince)) * 60;

    var days = Math.floor(daysSince);
    var hours = Math.floor(hoursSince);
    var minutes = Math.floor(minutesSince);

    document.getElementById("time").innerHTML = `Time Since Initial Commit: <br> ${days} ${days === 1 ? "day" : "days"}, ${hours} ${hours === 1 ? "hour" : "hours"}, ${minutes} ${minutes === 1 ? "minute" : "minutes"}`;;
}

