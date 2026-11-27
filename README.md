# 🏎️ Car Knowledge Quiz – Porsche 911 GT3 RS



https://github.com/user-attachments/assets/0b94c030-0fe4-4d93-8faa-8b53ec9e69de



A mobile quiz app built with **React Native** and **Expo** that tests how well you know Porsche's track-focused sports car, the **911 GT3 RS**.

Each question shows an image and a dropdown of possible answers. After answering all six questions, tap **Submit Answers** to see your score.

> Built as a React Native exercise (Lesson 6) for the C346 mobile app development module at Republic Polytechnic.

---

## 📱 Features

- **6 picture-based questions** covering the car's identity, engine, power, torque and acceleration
- **Dropdown answers** using `react-native-picker-select`, with a placeholder prompt for each question
- **Instant scoring**: tapping *Submit Answers* checks every answer and shows the result in an alert (e.g. *"You've got 5 correct!"*)
- **Porsche-inspired dark theme**: deep burgundy background, dark cards and Porsche red accents
- **Scrollable layout**, so all questions fit on any phone screen

---

## 🛠️ Built With

| Technology | Purpose |
|---|---|
| [React Native](https://reactnative.dev/) | Building the mobile UI |
| [Expo](https://expo.dev/) (SDK 57) | Development server, running on device via Expo Go |
| [React](https://react.dev/) `useState` | Storing each selected answer |
| [react-native-picker-select](https://github.com/lawnstarter/react-native-picker-select) | Dropdown answer pickers |
| `StyleSheet` | Component styling |

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (LTS version)
- The **Expo Go** app on your phone ([Android](https://play.google.com/store/apps/details?id=host.exp.exponent) / [iOS](https://apps.apple.com/app/expo-go/id982107779)), **or** an Android emulator / iOS simulator

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/WeiXiangWee/car-knowledge-quiz.git
   cd car-knowledge-quiz
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the Expo development server**
   ```bash
   npx expo start
   ```

4. **Open the app**
   - **On your phone:** scan the QR code with Expo Go (Android) or the Camera app (iOS)
   - **Android emulator:** press `a` in the terminal
   - **iOS simulator (macOS only):** press `i` in the terminal
   - **Web browser:** press `w` in the terminal

> 💡 Your phone and computer must be on the **same Wi-Fi network**. If the QR code doesn't connect (e.g. on school Wi-Fi), try `npx expo start --tunnel`.

---

## 🧩 How It Works

1. Each question's selected answer is stored in its own state variable (`quest1` to `quest6`) using `useState`.
2. Choosing an option in a dropdown calls `onValueChange`, which updates that question's state.
3. Tapping **Submit Answers** runs `checkAnswer()`, which:
   - starts the score at `0`
   - compares each selected answer with the correct one
   - adds 1 point for every match
   - shows the final score with `Alert.alert()`

---

## ❓ Quiz Questions

| # | Question |
|---|---|
| 1 | What car is this? |
| 2 | What is the engine capacity? |
| 3 | What is the maximum power output? |
| 4 | What is the car's maximum torque? |
| 5 | What is the 0–100 km/h acceleration time? |
| 6 | What engine does the car use? |

<details>
<summary>🔑 Answer key (spoilers!)</summary>

1. Porsche 911 GT3 RS
2. 3,996 cc
3. 525 PS
4. 465 Nm
5. 3.2 seconds
6. 4.0L Naturally Aspirated Flat-six

</details>

---

## 📂 Project Structure

```
car-knowledge-quiz/
├── App.js          # Main quiz screen: questions, answer state and scoring
├── Animal.js       # Earlier practice version of the quiz (animal identification)
├── index.js        # App entry point (registers the App component)
├── app.json        # Expo app configuration (name, icons, orientation)
├── package.json    # Dependencies and npm scripts
├── img/            # Question images (car, engine, wing, acceleration, …)
└── assets/         # App icons and splash screen
```

---

## 📸 Screenshots

<!-- Add your screenshots to a /screenshots folder and update the paths below -->
| Quiz screen | Results |
|---|---|
| ![Quiz screen](screenshots/quiz.png) | ![Results alert](screenshots/results.png) |

---

## 🔮 Possible Improvements

- Show which answers were right or wrong after submitting
- Prevent submitting until every question is answered
- Add a **Reset** button to retake the quiz
- Store questions in an array of objects and render them with `.map()` to remove repeated code
- Add more cars or a choice of quiz topics

---

## 👤 Author

**Wee Wei Xiang**: Year 2 student, Republic Polytechnic
GitHub: [@WeiXiangWee](https://github.com/WeiXiangWee)

