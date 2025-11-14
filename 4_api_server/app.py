from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle
import numpy as np
import tensorflow as tf
from tensorflow.keras.preprocessing import image
import json
import os
import pandas as pd
from sklearn.preprocessing import LabelEncoder

# --- Create the Flask App ---
app = Flask(__name__)
# Apply CORS to your app
CORS(app)

# --- Define Model Paths ---
# (We go up one directory '..' to get to the root, then down into the folder)
CROP_MODEL_PATH = os.path.join('..', '1_crop_recommendation', 'crop_model.pkl')
FERTILIZER_MODEL_PATH = os.path.join('..', '2_fertilizer_recommendation', 'fertilizer_model.pkl')
SOIL_ENCODER_PATH = os.path.join('..', '2_fertilizer_recommendation', 'soil_encoder.pkl')
CROP_ENCODER_PATH = os.path.join('..', '2_fertilizer_recommendation', 'crop_encoder.pkl')
DISEASE_MODEL_PATH = os.path.join('..', '3_disease_detection', 'disease_model.h5')
DISEASE_LABELS_PATH = os.path.join('..', '3_disease_detection', 'disease_labels.txt')
# Path to the fertilizer CSV to create the output label encoder
FERTILIZER_CSV_PATH = os.path.join('..', '2_fertilizer_recommendation', 'Fertilizer Prediction.csv')

# --- Load All Models and Encoders ---
print("Loading all models, please wait...")

# 1. Crop Model
try:
    with open(CROP_MODEL_PATH, 'rb') as f:
        crop_model = pickle.load(f)
    print("Crop model loaded.")
except Exception as e:
    print(f"Error loading crop model: {e}")
    crop_model = None

# 2. Fertilizer Model & Encoders
try:
    with open(FERTILIZER_MODEL_PATH, 'rb') as f:
        fertilizer_model = pickle.load(f)
    print("Fertilizer model loaded.")
    with open(SOIL_ENCODER_PATH, 'rb') as f:
        soil_encoder = pickle.load(f)
    print("Soil encoder loaded.")
    with open(CROP_ENCODER_PATH, 'rb') as f:
        crop_encoder = pickle.load(f)
    print("Crop encoder loaded.")
    
    # We need to create the encoder for the *output* (Fertilizer Name)
    # We load the original CSV to fit the encoder on the target column
    df_fert = pd.read_csv(FERTILIZER_CSV_PATH)
    fertilizer_name_encoder = LabelEncoder()
    fertilizer_name_encoder.fit(df_fert['Fertilizer Name'])
    print("Fertilizer *name* encoder created.")
    
except Exception as e:
    print(f"Error loading fertilizer model or encoders: {e}")
    fertilizer_model = soil_encoder = crop_encoder = fertilizer_name_encoder = None

# 3. Disease Model & Labels
try:
    disease_model = tf.keras.models.load_model(DISEASE_MODEL_PATH)
    print("Disease model loaded.")
    
    with open(DISEASE_LABELS_PATH, 'r') as f:
        # The file contains a JSON string of the dictionary
        labels_dict = json.load(f)
        # We need to flip the dict from {'Class_Name': 0} to {0: 'Class_Name'}
        disease_labels = {v: k for k, v in labels_dict.items()}
    print("Disease labels loaded and inverted.")
except Exception as e:
    print(f"Error loading disease model or labels: {e}")
    disease_model = disease_labels = None

print("\n--- All models loaded. API is ready! ---")

# --- Define API Endpoints ---

@app.route('/')
def home():
    return "Smart Agriculture ML API is running!"

# === ENDPOINT 1: Crop Recommendation ===
@app.route('/predict-crop', methods=['POST'])
def predict_crop():
    if crop_model is None:
        return jsonify({'error': 'Crop model is not loaded.'}), 500
        
    try:
        data = request.json
        features = [
            data['N'], data['P'], data['K'], data['temperature'],
            data['humidity'], data['ph'], data['rainfall']
        ]
        features_array = np.array(features).reshape(1, -1)
        prediction = crop_model.predict(features_array)
        return jsonify({'crop': prediction[0]})
        
    except Exception as e:
        return jsonify({'error': str(e)}), 400

# === ENDPOINT 2: Fertilizer Recommendation ===
@app.route('/predict-fertilizer', methods=['POST'])
def predict_fertilizer():
    if not all([fertilizer_model, soil_encoder, crop_encoder, fertilizer_name_encoder]):
        return jsonify({'error': 'Fertilizer model or encoders are not loaded.'}), 500

    try:
        data = request.json
        
        # Encode the text data from the user
        soil_num = soil_encoder.transform([data['soil_type']])
        crop_num = crop_encoder.transform([data['crop_type']])

        # Fix column name typos from the dataset
        features = [
            data['temperature'], data['humidity'], data['moisture'],
            soil_num[0], crop_num[0], data['N'], data['P'], data['K']
        ]
        
        features_array = np.array(features).reshape(1, -1)
        
        # Prediction will be a number (e.g., 0)
        prediction_num = fertilizer_model.predict(features_array)
        
        # Turn the number back into a name (e.g., 'Urea')
        predicted_name = fertilizer_name_encoder.inverse_transform(prediction_num)

        return jsonify({'fertilizer': predicted_name[0]})
        
    except Exception as e:
        return jsonify({'error': str(e)}), 400

# === ENDPOINT 3: Disease Detection ===
@app.route('/predict-disease', methods=['POST'])
def predict_disease():
    if not all([disease_model, disease_labels]):
        return jsonify({'error': 'Disease model or labels are not loaded.'}), 500
        
    try:
        if 'image' not in request.files:
            return jsonify({'error': 'No image file provided.'}), 400
            
        file = request.files['image']
        
        # Save the file temporarily
        file_path = "temp_image.jpg"
        file.save(file_path)
        
        # Process the image for the model
        img = image.load_img(file_path, target_size=(128, 128)) # Must be 128x128
        img_array = image.img_to_array(img)
        img_array = np.expand_dims(img_array, axis=0) # Create a batch
        img_array = img_array / 255.0 # Rescale

        # Make prediction
        prediction = disease_model.predict(img_array)
        predicted_class_index = np.argmax(prediction[0])
        predicted_class_name = disease_labels[predicted_class_index]
        
        # Clean up the temporary file
        os.remove(file_path)

        return jsonify({'disease': predicted_class_name})

    except Exception as e:
        # Clean up the file even if an error occurs
        if os.path.exists("temp_image.jpg"):
            os.remove("temp_image.jpg")
        return jsonify({'error': str(e)}), 400


# --- Run the App ---
if __name__ == '__main__':
    # Use 0.0.0.0 to make it accessible from your MERN app
    app.run(host='0.0.0.0', port=5000, debug=True)