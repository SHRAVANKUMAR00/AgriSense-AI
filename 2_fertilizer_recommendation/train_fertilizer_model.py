import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score
import pickle

# --- 1. Load the Data ---
try:
    df = pd.read_csv('Fertilizer Prediction.csv')
    print("Data loaded successfully.")
    # Note: The dataset has some column name typos. Let's fix them.
    df = df.rename(columns={
        'Temparature': 'Temperature',
        'Humidity ': 'Humidity' # Note the trailing space
    })
    print("Column names fixed.")
except FileNotFoundError:
    print("Error: 'Fertilizer Prediction.csv' not found.")
    print("Please make sure the file is in the '2_fertilizer_recommendation' folder.")
    exit()

print("\nFirst 5 rows of data:")
print(df.head())
print("\n---------------------------------\n")


# --- 2. Preprocessing - Handle Categorical Data ---
# The model can't understand text like 'Loamy' or 'Maize'.
# We need to convert these to numbers using LabelEncoder.

# We create an encoder for 'Soil Type'
soil_encoder = LabelEncoder()
df['Soil Type'] = soil_encoder.fit_transform(df['Soil Type'])

# We create another encoder for 'Crop Type'
crop_encoder = LabelEncoder()
df['Crop Type'] = crop_encoder.fit_transform(df['Crop Type'])

# The target 'Fertilizer Name' also needs to be encoded
# (We don't need to save this encoder, as we'll just predict the encoded label)
fertilizer_encoder = LabelEncoder()
df['Fertilizer Name'] = fertilizer_encoder.fit_transform(df['Fertilizer Name'])

print("Data after encoding text columns:")
print(df.head())
print("\n---------------------------------\n")

# --- 3. Prepare Data for Training ---
# 'X' (features) is all columns EXCEPT 'Fertilizer Name'
X = df.drop('Fertilizer Name', axis=1)
# 'y' (target) is ONLY the 'Fertilizer Name' column
y = df['Fertilizer Name']

# --- 4. Split the Data ---
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

print(f"Data split into {len(X_train)} training samples and {len(X_test)} testing samples.")
print("\n---------------------------------\n")

# --- 5. Create and Train the Model ---
print("Training the Random Forest model for fertilizer...")
model = RandomForestClassifier(n_estimators=100, random_state=42)
model.fit(X_train, y_train)
print("Model training complete.")
print("\n---------------------------------\n")

# --- 6. Test the Model's Accuracy ---
y_pred = model.predict(X_test)
accuracy = accuracy_score(y_test, y_pred)
print(f"Model Accuracy on Test Data: {accuracy * 100:.2f}%")
print("\n---------------------------------\n")


# --- 7. Save the Model AND the Encoders ---
# This is very important! We need to save the encoders
# so our API can turn new user input (like 'Rice')
# into the correct number (like '8') that the model expects.

# Save the model
with open('fertilizer_model.pkl', 'wb') as f:
    pickle.dump(model, f)
print("SUCCESS: Model saved as 'fertilizer_model.pkl'")

# Save the soil type encoder
with open('soil_encoder.pkl', 'wb') as f:
    pickle.dump(soil_encoder, f)
print("SUCCESS: Encoder saved as 'soil_encoder.pkl'")

# Save the crop type encoder
with open('crop_encoder.pkl', 'wb') as f:
    pickle.dump(crop_encoder, f)
print("SUCCESS: Encoder saved as 'crop_encoder.pkl'")