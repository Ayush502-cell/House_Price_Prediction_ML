# House Price Prediction Frontend

A modern, clean React frontend for the House Price Prediction ML project.

## Features

- 🎨 Modern and clean UI design
- 📱 Responsive layout for all devices
- ⚡ Fast and interactive user experience
- 🔄 Real-time price predictions
- 📊 Input validation and error handling

## Setup Instructions

### Backend Setup

1. Install Python dependencies:
```bash
cd Frontend
pip install -r requirements.txt
```

2. Make sure you have trained the model and saved it as `house_price_model.joblib` and `house_price_scaler.joblib` in the project root directory.

3. Start the Flask backend server:
```bash
python app.py
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Install Node.js dependencies:
```bash
cd Frontend
npm install
```

2. Start the React development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## Usage

1. Fill in all the required fields in the form:
   - Location (Longitude, Latitude, Ocean Proximity)
   - Property Details (Age, Rooms, Bedrooms, Households)
   - Area Information (Population, Median Income)

2. Click "Predict Price" to get the predicted house price

3. The result will be displayed below the form

## Project Structure

```
Frontend/
├── app.py                 # Flask backend API
├── requirements.txt       # Python dependencies
├── package.json          # Node.js dependencies
├── public/
│   └── index.html        # HTML template
└── src/
    ├── App.js            # Main React component
    ├── App.css           # Styles
    ├── index.js          # React entry point
    └── index.css         # Global styles
```

## API Endpoints

- `GET /api/health` - Health check endpoint
- `POST /api/predict` - Predict house price based on input features

## Notes

- Make sure the backend is running before using the frontend
- The model files (`house_price_model.joblib` and `house_price_scaler.joblib`) should be in the project root directory
- If the model files are not found, the backend will return an error
