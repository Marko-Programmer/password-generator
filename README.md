# 🔐 Password Generator (Angular)

A modern, responsive password generation application built with **Angular 21**. This project demonstrates a hybrid approach to password generation: utilizing an external API for standard entropy and a custom local engine for specific filtering requirements.



## 🚀 Features

* **Hybrid Generation Logic**:
    * **API Ninjas Integration**: Used for standard generation when all character types are enabled.
    * **Local Engine Fallback**: Automatically switches to a local algorithm when "Digits" or "Symbols" are excluded (to bypass Free Tier API limitations).
* **Real-time Configuration**: Adjust password length (8-32 chars) and toggle character types via a reactive interface.
* **Modern State Management**: Built using **Angular Signals** for granular reactivity and high performance.
* **Responsive Design**: Minimalist and clean UI that works on desktops, tablets, and mobile devices.
* **One-click Copy**: Integrated Clipboard API with visual feedback ("Copied!" state).



## 🛠️ Tech Stack

* **Framework**: Angular 21
* **State Management**: Angular Signals
* **Styling**: SCSS 
* **API**: [API Ninjas - Password Generator](https://api-ninjas.com/api/passwordgenerator)
* **Forms**: Reactive Forms with strict typing (`NonNullableFormBuilder`)



## ⚙️ Architecture & Decisions

### Why the Hybrid Approach?
The **API Ninjas** Free Tier does not support the `exclude_numbers` and `exclude_special_chars` parameters. To fulfill the task requirements and ensure the user gets exactly what they requested, I implemented a **Smart Dispatcher**:

1.  **Full Set**: If the user wants a full character set → The app calls the external API.
2.  **Filtered Set**: If the user applies filters (e.g., "No Digits") → The app uses a local cryptographic-random generator.
 



## 📦 Installation & Setup

1.  **Install dependencies**:
    ```bash
    npm install
    ```

2.  **Run the application**:
    ```bash
    ng serve
    ```
    Navigate to `http://localhost:4200/`.



## 📝 License
This project is open-source and available under the MIT License.
