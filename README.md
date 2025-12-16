<div aligh=center style="padding-bottom: 80px;">
<img align="right" alt="logo imd" height="60" src=".repo_assets/IMD_logo_01-01.svg">

<img align="left" alt="logo ufrn" height="60" src=".repo_assets/ufrn-logo.png">
</div>

</br>
</br>

<div align=center>

# ESP32 IoT Monitor & WhatsApp Alert System

</div>

IoT monitoring system that tracks ESP32 telemetry (Internal Temperature, Wi-Fi Signal, Uptime) using Home Assistant and Grafana, with a custom Node.js bridge to send critical alerts and on-demand reports via WhatsApp.


## Technologies used

- ESP32 DevKit V1
- ESPHome firmware
- Home Assistant
- Virtual Box
- InfluxDB
- Grafana
- Mosquitto (MQTT Broker)
- Node Js
- Express
- whatsapp-web.js API

## Project architecture

![architecture](.repo_assets/mermaid-drawing.png) 

## Configuration

### Home assistant:

Install HA follow the [official tutorial](https://www.home-assistant.io/installation/alternative/). Then, install the following add-ons:
- InfluxDB
- ESPHome
- Mosquitto Broker
- Grafana

So, edit the `configuration.yaml` of the Home Assistant, add the code present in [this
file](configuration.yaml).

### Setup ESPHome

Copy the content of [this file](esp-project.yaml), and paste inside the configuration file of ESPHome.

### Scripts

For the button activation, and communication with the API, you will have to paste the content of
[this file](url) inside the `scripts.yaml` file in HA files tree. You will need to create a button that communicates with this script.

### API configuration

Setup the following node dependencies:

```bash
npm init -y

npm install whatsapp-web.js qrcode-terminal express body-parser
 ```

### InfluxDB and Grafana:

- Create a database called `esp-project`
- Create a user called `admin` with password `admin` 
- Add the data source of Influx DB
- Then setup the Grafana dashboard with the desired visualization

### Running

- Turn on the ESP32 and verify the MQTT logs.
- Run the API:
```bash
node index.js
```
- Read the QR code that will be showing in the terminal.
- Go in the HA dashboard and click in the configured button.
- Verify if the message in WhatsApp is consistent with Grafana data.

## Grafana Visualization

![grafana visualization](.repo_assets/2025-12-08-175655_hyprshot.png)

