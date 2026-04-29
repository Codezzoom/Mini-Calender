const date = document.querySelector(".date p");
const day = document.querySelector(".day p");
const month = document.querySelector(".month p");
const year = document.querySelector(".year p");

const [days, m, d, y] = new Date().toDateString().split(" ");

const getDay = (day) => {
  switch (true) {
    case day === "Mon":
      return "Monday";
    case day === "Tue":
      return "Tuesday";
    case day === "Wed":
      return "Wednesday";
    case day === "Thur":
      return "Thursday";
    case day === "Fri":
      return "Friday";
    case day === "Sat":
      return "Saturday";
    case day === "Sun":
      return "Sunday";
    default:
      return "Invalid";
  }
};

date.innerText = d;
month.innerText = m;
year.innerText = y;
day.innerText = getDay(days);