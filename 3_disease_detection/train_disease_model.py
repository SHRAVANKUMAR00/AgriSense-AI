import tensorflow as tf
from tensorflow.keras.preprocessing.image import ImageDataGenerator
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Conv2D, MaxPooling2D, Flatten, Dense
import os
import json # Import json

print(f"TensorFlow Version: {tf.__version__}")

# --- 1. Define Paths and Parameters ---
# This path points to the folder you just created
train_dir = 'train_filtered'
IMG_WIDTH, IMG_HEIGHT = 128, 128
BATCH_SIZE = 32

# Check if the training directory exists
if not os.path.exists(train_dir):
    print(f"Error: Training directory '{train_dir}' not found.")
    print("Please make sure you have created 'train_filtered' and")
    print("copied the 11 disease folders into it.")
    exit()

# --- 2. Create an Image Data Generator ---
datagen = ImageDataGenerator(
    rescale=1./255,          # Rescale pixel values
    validation_split=0.2     # Use 20% of data for validation
)

# --- 3. Load Images from Directory ---
train_generator = datagen.flow_from_directory(
    train_dir,
    target_size=(IMG_WIDTH, IMG_HEIGHT),
    batch_size=BATCH_SIZE,
    class_mode='categorical',
    subset='training'
)

validation_generator = datagen.flow_from_directory(
    train_dir,
    target_size=(IMG_WIDTH, IMG_HEIGHT),
    batch_size=BATCH_SIZE,
    class_mode='categorical',
    subset='validation'
)

num_classes = len(train_generator.class_indices)
print(f"Found {train_generator.samples} training images belonging to {num_classes} classes.")
print(f"Found {validation_generator.samples} validation images.")
print("\n---------------------------------\n")

# --- 4. Build the CNN Model ---
print("Building the CNN model...")
model = Sequential([
    Conv2D(32, (3, 3), activation='relu', input_shape=(IMG_WIDTH, IMG_HEIGHT, 3)),
    MaxPooling2D(2, 2),
    Conv2D(64, (3, 3), activation='relu'),
    MaxPooling2D(2, 2),
    Conv2D(128, (3, 3), activation='relu'),
    MaxPooling2D(2, 2),
    Flatten(),
    Dense(512, activation='relu'),
    Dense(num_classes, activation='softmax')
])

# --- 5. Compile the Model ---
model.compile(
    optimizer='adam',
    loss='categorical_crossentropy',
    metrics=['accuracy']
)
model.summary()
print("\n---------------------------------\n")

# --- 6. Train the Model ---
print("Starting model training... This will take a while.")
# We'll use 5 epochs to make it faster for a first test
# You can increase this to 10 or 20 later for better accuracy
EPOCHS = 5

history = model.fit(
    train_generator,
    steps_per_epoch=train_generator.samples // BATCH_SIZE,
    epochs=EPOCHS,
    validation_data=validation_generator,
    validation_steps=validation_generator.samples // BATCH_SIZE
)

print("Model training complete.")
print("\n---------------------------------\n")

# --- 7. Save the Model and Labels ---
model.save('disease_model.h5')
print("SUCCESS: Model was saved as 'disease_model.h5'")

# Save the class labels (the "key" to the predictions)
# We use json.dump for a cleaner format
with open('disease_labels.txt', 'w') as f:
    json.dump(train_generator.class_indices, f)

print("SUCCESS: Model labels saved as 'disease_labels.txt'")