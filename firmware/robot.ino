#include <ESP8266WiFi.h>
#include <ESP8266HTTPClient.h>

const char* ssid = "SEU_WIFI";
const char* password = "SENHA";

void setup() {
  Serial.begin(115200);
  WiFi.begin(ssid, password);

  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }

  Serial.println("Conectado!");
}

void loop() {
  enviarTelemetria();
  delay(2000);
}

void enviarTelemetria() {
  if (WiFi.status() == WL_CONNECTED) {
    HTTPClient http;

    http.begin("http://IP_DO_SEU_PC:3000/telemetria");
    http.addHeader("Content-Type", "application/json");

    String json = "{\"sensor\": 42}";
    http.POST(json);

    http.end();
  }
}