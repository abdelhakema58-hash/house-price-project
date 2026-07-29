# House Price Predictor

End-to-end machine learning web app that predicts house prices in India from property details. A self-contained notebook cleans the data and trains the model, a FastAPI backend serves it, and a React frontend lets a user get a live price estimate.

## Project Structure

```
house-price-project/
├── data/
│   ├── raw/            ← put house_prices.csv here (downloaded from Kaggle, not committed)
│   └── processed/       ← cleaned_house_prices.csv, produced by the notebook
├── model/
│   ├── house_price_model.ipynb   ← the only notebook: cleaning, EDA, training, export
│   ├── house_price.pkl           ← trained model (exported by the notebook)
│   ├── locations.json            ← known locations list, used by both backend and frontend
│   └── figures/                  ← EDA plots exported by the notebook
├── backend/
│   ├── app/             ← FastAPI application
│   ├── tests/
│   ├── requirements.txt
│   ├── .env.example
│   └── Dockerfile
└── frontend/             ← React + TypeScript + Vite app
```

Each folder does one job: `data/` only holds data, `model/` only holds the notebook and what it produces, `backend/` only serves the model, `frontend/` only talks to the backend.

## The Model

Two models were trained and compared on the same cleaned data:

| Model | MAE (₹) | RMSE (₹) | R² |
|---|---|---|---|
| LinearRegression | ~4,099,558 | ~20,288,973 | -2.06 |
| **HistGradientBoostingRegressor (chosen)** | **~1,211,478** | **~3,314,305** | **0.918** |

**Why `HistGradientBoostingRegressor`:** the target (price) is trained on a log scale to handle its heavy skew, then converted back with `expm1`. `LinearRegression`'s small errors on the log scale get blown up into huge, sometimes negative-R² errors on the real price scale for rare location/category combinations. `HistGradientBoostingRegressor` handles the non-linear interactions between area, location, and property type far more reliably, giving stable, accurate predictions — so it's the model actually used by the backend.

## 1. Get the Dataset

1. Create a free account at [kaggle.com](https://www.kaggle.com).
2. Download [kaggle.com/datasets/juhibhojani/house-price](https://www.kaggle.com/datasets/juhibhojani/house-price).
3. Unzip it and place `house_prices.csv` inside `data/raw/`.

## 2. Run the Notebook (trains the model)

```bash
cd model
python -m venv .venv && source .venv/bin/activate   # .venv\Scripts\activate on Windows
pip install jupyter pandas numpy scikit-learn matplotlib seaborn joblib
jupyter notebook house_price_model.ipynb
```

Running it top to bottom reads `../data/raw/house_prices.csv` and regenerates `house_price.pkl`, `locations.json`, `figures/*.png`, and `../data/processed/cleaned_house_prices.csv`.

## 3. Run the Backend

```bash
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload
```

API docs: `http://localhost:8000/docs`. Run tests with `pytest`.

### Backend environment variables

| Variable | Default | Points to |
|---|---|---|
| `MODEL_PATH` | `../model/house_price.pkl` | the trained pipeline |
| `LOCATIONS_PATH` | `../model/locations.json` | known locations list |

## 4. Run the Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:5173` (backend must already be running on port 8000).

### Frontend environment variables

| Variable | Default |
|---|---|
| `VITE_API_BASE_URL` | `http://localhost:8000` |

## API Reference

**`GET /health`** → `{ "status": "ok" }`

**`POST /predict`**

```bash
curl -X POST http://localhost:8000/predict \
  -H "Content-Type: application/json" \
  -d '{
    "location": "mumbai",
    "area_sqft": 1200,
    "floor_num": 5,
    "bathroom": 2,
    "balcony": 2,
    "furnishing": "Semi-Furnished",
    "transaction": "Resale",
    "ownership": "Freehold",
    "facing": "North - East"
  }'
```

→ `{ "predicted_price": 18820945.04 }`

## Notes

- The `Car Parking` field in the frontend form is collected for completeness but isn't part of the model's trained features, so it doesn't affect the prediction.
- `house_price.pkl` (~1.8 MB) is small enough to commit to git. The raw and processed CSVs are not committed — regenerate them from the steps above.
