import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score
import pickle

# --- 1. Load the Data ---
# This line looks for the CSV file in the same folder
try:
    df = pd.read_csv('Crop_recommendation.csv')
    print("Data loaded successfully. Here's the first 5 rows:")
    print(df.head())
    print("\n---------------------------------\n")
except FileNotFoundError:
    print("Error: 'Crop_recommendation.csv' not found.")
    print("Please make sure the file is in the same folder as your script.")
    exit() # Exit the script if the file isn't found

# --- 2. Prepare Data for Training ---
# 'X' (features) is all columns EXCEPT 'label'
X = df.drop('label', axis=1)
# 'y' (target) is ONLY the 'label' column
y = df['label']

# --- 3. Split the Data ---
# We split it so we can test the model on data it hasn't seen before
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

print(f"Data split into {len(X_train)} training samples and {len(X_test)} testing samples.")
print("\n---------------------------------\n")

# --- 4. Create and Train the Model ---
print("Training the Random Forest model...")
# We use RandomForest, a powerful and reliable model
model = RandomForestClassifier(n_estimators=100, random_state=42)

# This is where the model "learns"
model.fit(X_train, y_train)
print("Model training complete.")
print("\n---------------------------------\n")

# --- 5. Test the Model's Accuracy ---
y_pred = model.predict(X_test)
accuracy = accuracy_score(y_test, y_pred)
print(f"Model Accuracy on Test Data: {accuracy * 100:.2f}%")
print("\n---------------------------------\n")

# --- 6. Save Your Trained Model ---
# This is the most important part.
# We save the trained model to a file named 'crop_model.pkl'
# 'wb' means 'write binary', which is the format for pickle files
with open('crop_model.pkl', 'wb') as f:
    pickle.dump(model, f)

print("SUCCESS: Model was saved as 'crop_model.pkl'")
print("You can now find this file in your project folder.")