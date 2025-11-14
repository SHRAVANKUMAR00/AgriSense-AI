import serial
import requests
import time

# --- ⚠️ 1. CHANGE THIS! ---
# Check your Arduino IDE > Tools > Port to find the correct COM port.
ARDUINO_COM_PORT = 'COM3'  # This might be COM4, COM5, etc.
# ---

NODE_API_URL = "http://localhost:3001/api/iot/data"

# --- 2. SENSOR CALIBRATION (Same as before) ---
# You need to tune these!
DRY_VALUE = 1023  # Raw value from Arduino when sensor is in the air
WET_VALUE = 300   # Raw value from Arduino when sensor is in water
# ---

print("Starting IoT Bridge...")

try:
    # Connect to the Arduino over the USB (Serial) port
    ser = serial.Serial(ARDUINO_COM_PORT, 9600, timeout=2)
    print(f"Connected to Arduino on {ARDUINO_COM_PORT}.")
    # Wait for the Arduino to reset
    time.sleep(2)
except serial.SerialException as e:
    print(f"Error: Could not connect to {ARDUINO_COM_PORT}.")
    print("Is the Arduino plugged in? Is the port correct?")
    print("Is the Arduino Serial Monitor closed?")
    exit()

while True:
    try:
        # 1. Read a line of data from the Arduino
        line = ser.readline()
        
        if line:
            # 2. Convert the data (e.g., b'750\r\n') to a clean number
            raw_value_str = line.decode('utf-8').strip()
            raw_value = int(raw_value_str)
            
            # 3. Map the raw value to a 0-100% scale
            # (raw_value - DRY_VALUE) / (WET_VALUE - DRY_VALUE)
            percentage = (raw_value - DRY_VALUE) * 100.0 / (WET_VALUE - DRY_VALUE)
            moisture_percent = max(0, min(100, percentage)) # Clamp between 0-100

            print(f"Read from Arduino: {raw_value} -> Mapped: {moisture_percent:.1f}%")

            # 4. Prepare data for the Node.js server
            payload = {
                'moisture': moisture_percent,
                'temperature': 25.0  # Sending a dummy value
            }

            # 5. Send data to your Node.js server
            try:
                response = requests.post(NODE_API_URL, json=payload)
                if response.status_code == 200:
                    print(f"Data sent to Node.js server successfully.")
                else:
                    print(f"Failed to send data. Server responded with {response.status_code}")
            except requests.exceptions.ConnectionError:
                print("Error: Could not connect to Node.js server at {NODE_API_URL}.")
                print("Is the Node.js server (Terminal 2) running?")

        # This delay matches the Arduino's delay
        # We don't need a separate sleep here, as ser.readline() waits for data.

    except Exception as e:
        print(f"An error occurred: {e}")
        time.sleep(5)