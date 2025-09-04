# 📈 Dodgy Dave's Stock Predictions

A modern web application that provides AI-powered stock market analysis and predictions. Users can input up to 3 stock tickers and receive intelligent reports recommending whether to buy, hold, or sell based on recent market performance.

![Stock Predictions App](https://img.shields.io/badge/JavaScript-ES6+-yellow.svg)
![Vite](https://img.shields.io/badge/Vite-7.x-646CFF.svg)
![OpenAI](https://img.shields.io/badge/OpenAI-API-412991.svg)

## ✨ Features

- **Multi-Stock Analysis**: Add up to 3 stock tickers for comprehensive market analysis
- **AI-Powered Insights**: Leverages OpenAI's GPT models to generate trading recommendations
- **Real-Time Data**: Fetches recent stock market data using Polygon API
- **Clean UI**: Modern, responsive interface with loading states and error handling
- **Mobile-Friendly**: Optimized for both desktop and mobile viewing

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager
- Polygon API key (for stock data)
- OpenAI API access (via Cloudflare Workers)

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd stock-predictions
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory:

   ```env
   VITE_POLYGON_API_KEY=your_polygon_api_key_here
   ```

4. **Start the development server**

   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173` to view the application.

## 🛠️ Technologies Used

- **Frontend**: Vanilla JavaScript (ES6+), HTML5, CSS3
- **Build Tool**: Vite
- **APIs**:
  - Polygon API for stock market data
  - OpenAI API (via Cloudflare Workers) for AI analysis
- **Fonts**: Google Fonts (Comic Neue, Poppins)

## 📁 Project Structure

```
stock-predictions/
├── index.html              # Main HTML file
├── index.js                # Main JavaScript application logic
├── package.json            # Project dependencies and scripts
├── public/
│   └── vite.svg            # Vite favicon
├── src/
│   ├── style.css           # Application styles
│   ├── images/             # Image assets
│   │   ├── add.svg
│   │   ├── loader.svg
│   │   └── logo-dave-text.png
│   └── utils/
│       └── dates.js        # Date utility functions
└── .gitignore              # Git ignore rules
```

## 🎯 How It Works

1. **Input Stock Tickers**: Users can add up to 3 stock ticker symbols (e.g., MSFT, AAPL, GOOGL)
2. **Data Fetching**: The app retrieves recent stock price data from the past 3 days via Polygon API
3. **AI Analysis**: Stock data is sent to an AI service that analyzes performance trends
4. **Report Generation**: Users receive a concise report (≤150 words) with trading recommendations

## 🔧 API Integration

### Stock Data API

The application uses a Cloudflare Worker proxy to fetch stock data:

```javascript
const url = `https://scrimba-polygon-worker.kenchase.workers.dev/?ticker=${ticker}&startDate=${dates.startDate}&endDate=${dates.endDate}`;
```

### AI Report API

AI-generated reports are created through another Cloudflare Worker:

```javascript
const apiUrl = 'https://green-bar-a88b.kenchase.workers.dev/';
```

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 🎨 Key Features

### Date Management

The app automatically calculates date ranges for stock data analysis:

- **Start Date**: 3 days ago (configurable)
- **End Date**: 1 day ago (yesterday's data)

### Error Handling

- Network error management
- Invalid ticker validation
- User-friendly error messages
- Loading states during API calls

### Responsive Design

- Mobile-optimized interface
- Clean, professional styling
- Interactive elements with hover states

## 🚧 Development Notes

This project was built as part of the Scrimba AI Engineer Path course, demonstrating:

- Modern JavaScript development practices
- API integration patterns
- AI service consumption
- User experience design

## 📄 License

This project is part of a learning curriculum and is intended for educational purposes.

## 🤝 Contributing

This is an educational project, but feel free to fork and experiment with enhancements such as:

- Additional stock market indicators
- Extended historical data analysis
- Portfolio tracking features
- More detailed charting capabilities

---

**Disclaimer**: This application is for educational purposes only. The stock predictions and recommendations provided should not be considered as financial advice. Always consult with qualified financial professionals before making investment decisions.
