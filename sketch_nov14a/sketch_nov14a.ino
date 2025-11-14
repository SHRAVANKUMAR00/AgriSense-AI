/*
 * This code reads the raw analog value from pin A0
 * and prints it to the Serial Monitor (the USB port)
 * so our Python bridge script can read it.
 */

const int MOISTURE_PIN = A0;  // A0 is the Analog pin on the UNO

void setup() {
  // Start the Serial connection at 9600 baud
  Serial.begin(9600);
}

void loop() {
  // 1. Read the raw analog value
  int rawValue = analogRead(MOISTURE_PIN);

  // 2. Print the raw value (e.g., "750") followed by a new line
  Serial.println(rawValue);

  // Wait 5 seconds before sending the next reading
 delay(5000);
}