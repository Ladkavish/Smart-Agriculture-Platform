# 🌱 Smart Agriculture Platform

**An AI-powered platform designed to support smarter farming through crop recommendations, plant disease detection, weather insights, and intelligent agricultural assistance.**

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?logo=node.js&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![Gemini AI](https://img.shields.io/badge/Google-Gemini%20AI-8E75B2?logo=googlegemini&logoColor=white)

---

## 📌 Overview

Smart Agriculture Platform is an AI-powered web application designed to make agricultural information more accessible and support informed farming decisions.

It combines a modern React frontend, a Node.js and Express backend, and Google's Gemini AI to provide intelligent agricultural assistance through an interactive interface.

## 📸 Application Screenshots

### Dashboard
![Smart Agriculture Dashboard](screenshots/dashboard.png)

### Crop Recommendation
![Crop Recommendation](screenshots/crop_advisory.png)

### Plant Disease Detection
![Disease Detection](screenshots/disease_detection_module.png)

### Weather Insights
![Weather Insights](screenshots/weather_forecast.png)

### AI Farming Assistant
![AI Farming Assistant](screenshots/ai-assistant.png)

## ✨ Key Features

- 🌾 **Crop Recommendations** – AI-assisted crop suggestions based on agricultural inputs.
- 🔬 **Plant Disease Detection** – AI-powered plant disease analysis.
- 🌤️ **Weather Insights** – Weather-related information for agricultural planning.
- 🤖 **AI Farming Assistant** – Interactive chatbot for agricultural questions.
- 🌐 **Interactive Dashboard** – Modern and responsive user interface.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React 19 | Frontend development |
| TypeScript | Type-safe development |
| Vite | Development server and build tooling |
| Node.js | Backend runtime |
| Express.js | Backend API |
| Google Gemini AI | AI integration |
| Tailwind CSS | Styling |
| Lucide React | Icons |
| Motion | UI animations |

## 🏗️ Application Architecture

```text
                  USER
                    |
                    v
             React Frontend
              (TypeScript)
                    |
                    v
             Express Backend
               (Node.js)
                    |
             +------+------+
             |             |
             v             v
        Application    Google Gemini
           APIs             AI
             |             |
             +------+------+
                    |
                    v
              Response to UI
```

## 🚀 Getting Started

Follow these steps to run the project locally.

### Prerequisites

- [Node.js](https://nodejs.org/)
- npm
- [Git](https://git-scm.com/)
- Google Gemini API key

### 1. Clone the Repository

```bash
git clone https://github.com/Ladkavish/Smart-Agriculture-Platform.git
```

### 2. Navigate to the Project

```bash
cd Smart-Agriculture-Platform
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file in the project root directory.

Add your Gemini API key:

```env
GEMINI_API_KEY=your_gemini_api_key
```

Get your API key from [Google AI Studio](https://aistudio.google.com/apikey).

**Security:** Never upload `.env.local` or expose your API key publicly.

### 5. Run the Application

```bash
npm run dev
```

Open your browser at:

```text
http://localhost:3000
```

Keep the terminal running while using the application.

## 📦 Production Build

Build the application:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

## 🔐 Environment Configuration

| Variable | Description |
|---|---|
| `GEMINI_API_KEY` | Google Gemini API key |

Keep credentials in local environment files. The `.env.local` file is excluded from Git tracking.

## 🔮 Future Enhancements

- Advanced crop analytics and recommendations.
- Improved plant disease identification.
- Additional agricultural data integrations.
- IoT-based real-time soil and crop monitoring.
- Expanded multilingual agricultural assistance.

## 🔗 Project Links

- **GitHub Repository:** [Smart Agriculture Platform](https://github.com/Ladkavish/Smart-Agriculture-Platform)
- **Google AI Studio:** [View AI Studio Project](https://ai.studio/apps/ad9bdc35-30e2-4472-84d3-4214591d8c69)

## 👨‍💻 Author

**Ladkavish**

GitHub: [@Ladkavish](https://github.com/Ladkavish)

---

⭐ If you find this project interesting, consider giving the repository a star!

*Building smarter agricultural solutions through AI and modern web technologies.*
