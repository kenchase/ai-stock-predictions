// API Keys (see .env file)
const POLYGON_API_KEY = import.meta.env.VITE_POLYGON_API_KEY;

// Test function: Old way using completions
async function mainCompletions() {
  const response = await client.chat.completions.create({
    model: 'gpt-4.1-nano',
    messages: [
      {
        // System is optional. Especially when asking general questions
        role: 'system',
        content: 'You are a helpful general knowledge expert.',
      },
      {
        role: 'user',
        content: 'Who invented the television?',
      },
    ],
  });
  console.log(response.choices[0].message);
}

// Test function: Suggested way using responses (as of Aug 2025)
async function mainResponses() {
  const response = await client.responses.create({
    model: 'gpt-4.1-nano',
    // Instructions are optional buy useful
    instructions: 'You are a trading guru. Given data on share prices over the past 3 days, write a report of no more than 150 words describing the stocks performance and recommending whether to buy, hold or sell. Use the examples provided between ### to set the style your response.',
    // Input from a user form, API, etc.
    input: '',
    store: false,
  });
  console.log(response.output_text);
}

/* MAIN APP Code */

// JS Helper Modules
import { dates } from './src/utils/dates';

const tickersArr = [];

// Get DOM elements
const generateReportBtn = document.querySelector('.generate-report-btn');
const ticketInputForm = document.getElementById('ticker-input-form');
const loadingArea = document.querySelector('.loading-panel');
const apiMessage = document.getElementById('api-message');

// Event Listeners
generateReportBtn.addEventListener('click', fetchStockData);

ticketInputForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const tickerInput = document.getElementById('ticker-input');
  if (tickerInput.value.length > 2) {
    generateReportBtn.disabled = false;
    const newTickerStr = tickerInput.value;
    tickersArr.push(newTickerStr.toUpperCase());
    tickerInput.value = '';
    renderTickers();
  } else {
    const label = document.getElementsByTagName('label')[0];
    label.style.color = 'red';
    label.textContent = 'You must add at least one ticker. A ticker is a 3 letter or more code for a stock. E.g NYSE.';
  }
});

function renderTickers() {
  const tickersDiv = document.querySelector('.ticker-choice-display');
  tickersDiv.innerHTML = '';
  tickersArr.forEach((ticker) => {
    const newTickerSpan = document.createElement('span');
    newTickerSpan.textContent = ticker;
    newTickerSpan.classList.add('ticker');
    tickersDiv.appendChild(newTickerSpan);
  });
}

async function fetchStockData() {
  document.querySelector('.action-panel').style.display = 'none';
  loadingArea.style.display = 'flex';
  try {
    const stockData = await Promise.all(
      tickersArr.map(async (ticker) => {
        const url = `https://scrimba-polygon-worker.kenchase.workers.dev/?ticker=${ticker}&startDate=${dates.startDate}&endDate=${dates.endDate}`;
        const response = await fetch(url);
        const data = await response.json();
        const status = await response.status;
        if (status === 200) {
          apiMessage.innerText = 'Creating report...';
          return data;
        } else {
          throw new Error('Worker error: ' + data);
        }
      })
    );
    fetchReport(stockData.join(''));
  } catch (err) {
    loadingArea.innerText = 'There was an error fetching stock data.';
    console.error('error: ', err);
  }
}

async function fetchReport(data) {
  const apiUrl = 'https://green-bar-a88b.kenchase.workers.dev/';
  const messages = {
    instructions: 'You are a trading guru. Given data on share prices over the past 3 days, write a report of no more than 150 words describing the stocks performance and recommending whether to buy, hold or sell. Use the examples provided between ### to set the style your response.',
    input: data,
  };

  try {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(messages),
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(`Response status: ${data.error}`);
    }
    renderReport(data.text);
  } catch (err) {
    console.log('Error:', err);
    loadingArea.innerText = 'Unable to access AI. Please refresh and try again';
  }
}

function renderReport(output) {
  loadingArea.style.display = 'none';
  const outputArea = document.querySelector('.output-panel');
  const report = document.createElement('p');
  outputArea.appendChild(report);
  report.textContent = output;
  outputArea.style.display = 'flex';
  apiMessage.innerText = 'Creating report...';
}
