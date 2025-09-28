import warnings

warnings.filterwarnings("ignore", category=UserWarning)  # Ignore UserWarnings
warnings.filterwarnings("ignore", category=FutureWarning)  # Ignore FutureWarnings
warnings.filterwarnings("ignore", category=DeprecationWarning)  # Ignore DeprecationWarnings

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware  # Import CORS middleware
from pydantic import BaseModel
import numpy as np
from app import load_model
from utils_ import get_top_n_class_names

# Initialize FastAPI
app = FastAPI()

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins (change this in production)
    allow_credentials=True,
    allow_methods=["*"],  # Allow all HTTP methods (GET, POST, etc.)
    allow_headers=["*"],  # Allow all headers
)

# Define input schema using Pydantic
class ModelInput(BaseModel):
    features: list  # A list of numerical features (expecting a 1D array)

# Load the model when FastAPI starts
model = load_model()

# Define the main prediction route
@app.post("/predict/")
async def predict(input_data: ModelInput):
    try:
        # Convert the input list of features into a 2D NumPy array
        X_new = np.array([input_data.features])

        # Ensure the input has the correct shape and size
        if X_new.shape[1] != 10:
            raise ValueError("Input must contain exactly 10 feature values.")

        # Get the top N class names (Top 10 in this case)
        top_n_class_names = get_top_n_class_names(model, X_new, N=10)

        # Return the top class names to the front-end
        return {"top_class_names": top_n_class_names}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
