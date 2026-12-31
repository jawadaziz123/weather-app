# 🌤️ Weather App

A modern and responsive weather application built with **React.js**, **Tailwind CSS**, and the **OpenWeather API**. Search for cities, explore current weather conditions, check hourly and weekly forecasts, and customize weather units through a clean and intuitive interface.

Website Link: https://temporaweatherapp.vercel.app/

## 📸 Screenshots

<img width="1886" height="877" alt="image" src="https://github.com/user-attachments/assets/e0b48c7e-f0a5-4f99-94d1-b22a099a9215" />

## ✨ Features

- **Current Weather:** Displays current temperature, weather conditions, feels like temperature, and other weather details.
- **City Search:** Search for weather information by city name.
- **City Autocomplete:** Get city suggestions while typing.
- **Hourly Forecast:** View upcoming hourly weather conditions.
- **Weekly Forecast:** Explore weather predictions for upcoming days.
- **Air Conditions:** View wind speed, pressure, visibility, and precipitation.
- **Recent Cities:** Access recently searched cities quickly.
- **Customizable Units:** Switch temperature, wind speed, pressure, precipitation, and distance units.
- **Time Format:** Choose between 12 hour and 24 hour formats.
- **Responsive Interface:** Designed for different screen sizes.

## 🛠️ Tech Stack

| Technology        | Purpose                           |
| ----------------- | --------------------------------- |
| React.js          | User interface                    |
| JavaScript (ES6+) | Application logic                 |
| Tailwind CSS      | Styling and responsive design     |
| HTML5             | Application structure             |
| OpenWeather API   | Weather data                      |
| Vite              | Development server and build tool |
| Local Storage     | Saving recent cities              |

## 📂 Project Structure

```text
weather-app/
├── public/
├── src/
│   ├── components/
│   ├── Pages/
│   ├── services/
│   ├── App.jsx
│   └── main.jsx
├── .env
├── .gitignore
├── index.html
├── package.json
└── vite.config.js
```

## 🚀 Getting Started

Follow these instructions to run the project locally.

### Prerequisites

- Node.js
- npm
- An OpenWeather API key

### 1. Clone the repository

```bash
git clone https://github.com/jawadaziz123/weather-app.git
```

### 2. Open the project folder

```bash
cd weather-app
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure the environment variable

Create a `.env` file in the root directory:

```env
VITE_OPENWEATHER_API_KEY=YOUR_API_KEY
```

Get your API key from [OpenWeather](https://openweathermap.org/api).

Make sure the variable name matches the one used in your API service.

### 5. Start the development server

```bash
npm run dev
```

Open the local URL shown in your terminal.

### 6. Create a production build

```bash
npm run build
```

## 🌍 API Integration

This application uses the OpenWeather API to retrieve weather information and forecast data.

API provider: [OpenWeather](https://openweathermap.org/)

## 🧠 What I Learned

Through this project, I practiced:

- Building reusable React components.
- Managing application state with React Hooks.
- Fetching and handling API data.
- Working with asynchronous JavaScript.
- Implementing city search and autocomplete.
- Using Local Storage to persist data.
- Creating responsive layouts with Tailwind CSS.
- Organizing a React project into reusable modules.

## 🔮 Future Improvements

- [ ] Will make it responsive for every device.

## 👨‍💻 Author

**Jawad Aziz**

Software Engineering Student | Aspiring Software Developer

- GitHub: [@jawadaziz123](https://github.com/jawadaziz123)

- LinkedIn: [Jawad Aziz](https://www.linkedin.com/in/jawad-aziz-81ab38364)

This project is currently available for educational and portfolio purposes.

---

If you find this project useful, consider giving it a ⭐ on GitHub!
