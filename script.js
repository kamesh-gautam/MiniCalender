// const monthName = document.getElementById("month-name");
// const dayName = document.getElementById("day-name");
// const dayNumber = document.getElementById("day-number");
// const year = document.getElementById("year");

// const date = new Date();

// const months = [
//   "January","February","March","April","May","June",
//   "July","August","September","October","November","December"
// ];

// const days = [
//   "Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"
// ];

// monthName.innerText = months[date.getMonth()];
// dayName.innerText = days[date.getDay()];
// dayNumber.innerText = date.getDate();
// year.innerText = date.getFullYear();
const monthYear = document.getElementById("month-year");
const daysContainer = document.getElementById("days");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

let date = new Date();

function renderCalendar() {
  const year = date.getFullYear();
  const month = date.getMonth();

  const months = [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December"
  ];

  monthYear.innerText = `${months[month]} ${year}`;

  const firstDay = new Date(year, month, 1).getDay();
  const lastDate = new Date(year, month + 1, 0).getDate();

  daysContainer.innerHTML = "";

  for (let i = 0; i < firstDay; i++) {
    daysContainer.innerHTML += `<div></div>`;
  }

  for (let day = 1; day <= lastDate; day++) {
    const currentDate = new Date();
    let isToday =
      day === currentDate.getDate() &&
      month === currentDate.getMonth() &&
      year === currentDate.getFullYear();

    daysContainer.innerHTML += `<div class="${isToday ? "today" : ""}">${day}</div>`;
  }
}

prevBtn.onclick = () => {
  date.setMonth(date.getMonth() - 1);
  renderCalendar();
};

nextBtn.onclick = () => {
  date.setMonth(date.getMonth() + 1);
  renderCalendar();
};

renderCalendar();

