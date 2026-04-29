# 📅 Mini Calendar UI

A clean and minimal **Mini Calendar Component** built using **HTML, CSS, and JavaScript**.
It dynamically displays the **current date, day, month, and year** in a stylish split-card layout.

---

## 📸 Preview

![Mini Calendar Preview](assets/images/preview.png)

---

## 🚀 Features

- 📆 Displays current date automatically
- 🗓 Full day name conversion (Mon → Monday)
- 🎨 Modern split-card UI design
- 📱 Responsive and centered layout
- ⚡ Lightweight and fast
- 🔄 Updates based on system date

---

## 📁 Project Structure

```text
mini-calendar/
│── index.html
│── style.css
│── script.js
│── assets/
│   └── images/
│       └── preview.png
```

---

## 🛠 Technologies Used

- **HTML5**
- **CSS3**
- **JavaScript (ES6)**
- **Google Fonts (Poppins)**

---

## ⚙️ How It Works

### 1. Select DOM Elements

```js
const date = document.querySelector(".date p");
const day = document.querySelector(".day p");
const month = document.querySelector(".month p");
const year = document.querySelector(".year p");
```

- Targets all elements where date info will be displayed

---

### 2. Get Current Date

```js
const [days, m, d, y] = new Date().toDateString().split(" ");
```

- Converts current date into readable parts
- Example output: `"Tue Jun 13 2023"`

---

### 3. Convert Day to Full Name

```js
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
```

- Converts short day format into full day name

---

### 4. Update UI

```js
date.innerText = d;
month.innerText = m;
year.innerText = y;
day.innerText = getDay(days);
```

- Dynamically injects date values into UI

---

## 🎨 UI Highlights

### Split Layout

- Left side → Date + Day
- Right side → Month + Year
- Clean card-style design

---

### Typography

- Large bold date display
- Subtle day and month styling
- Uses **Poppins** font for modern look

---

### Background

- Gradient background
- Centered layout using CSS Grid

---

### Rounded Card Design

- Smooth border radius
- Two-tone color contrast

---

## ▶️ How to Run

1. Download or clone the project

2. Make sure files are structured properly

3. Open `index.html` in your browser

4. Calendar will display current date automatically

---

## 📌 Notes

- Uses system date from browser
- No external APIs required
- Works in all modern browsers

---

## 🔮 Future Improvements

- Add real-time clock
- Add multiple themes (dark/light)
- Add calendar navigation (next/previous dates)
- Show full calendar grid
- Add animations

---

## 📄 License

Free to use for learning and personal projects.

---

## 🙌 Author

Github: [https://www.github.com/codezzoom](https://www.github.com/codezzoom)

---