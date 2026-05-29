# 📊 Docker Native Monitoring Stack

A production-ready, zero-touch telemetry and monitoring stack leveraging **Prometheus** for data gathering and alerting, and **Grafana** for rich data visualization. It actively monitors underlying OS hardware variables, individual Docker container performance, and custom application metrics emitting from a natively wired Node.js Express microservice.

---

## 🏗 Architecture 

```mermaid
graph TD
    subgraph "Data Generation (Targets)"
        NE[prom/node-exporter<br>Host Hardware Stats]
        CA[gcr.io/cadvisor<br>Docker Container Metrics]
        DA[Node.js Express App<br>Custom Application Metrics]
    end

    subgraph "Storage & Processing"
        PR[(Prometheus)]
        AL[Alerting Engine<br>Threshold Evaluator]
    end

    subgraph "Visualization"
        GR[Grafana]
    end

    NE -- "Scraped via :9100" --> PR
    CA -- "Scraped via :8080" --> PR
    DA -- "Scraped via :5000" --> PR
    
    PR -- "Evaluates Rules" --> AL
    PR -- "Queried via PromQL" --> GR
```

## 🛠 Tools Used
* **[Docker & Docker Compose](https://www.docker.com/)**: Fast environment orchestration.
* **[Prometheus](https://prometheus.io/)**: Open-source systems monitoring and alerting toolkit.
* **[Grafana](https://grafana.com/)**: Analytics platform for creating dynamic topology dashboards.
* **[Node Exporter](https://github.com/prometheus/node_exporter)**: Exporter for machine system hardware metrics.
* **[cAdvisor](https://github.com/google/cadvisor)**: Exporter for resource usage footprint of running containers.
* **[Node.js / Express.js](https://expressjs.com/)**: Custom API environment for emitting bespoke baseline application metrics.
* **[prom-client](https://github.com/siimon/prom-client)**: Node.js library for creating custom PromQL telemetry (Histograms, Counters).

---

## 📸 Dashboards Overview
*A visual breakdown of the metrics collected dynamically when the stack runs.*

### 🖥️ Node / Hardware Metrics
![Node Exporter Dashboard Placeholder](/path/to/screenshot/node-exporter.png)
*Tracking physical system usage, disk I/O, and CPU core allocation.*

### 🐳 Container Metrics
![cAdvisor Dashboard Placeholder](/path/to/screenshot/cadvisor.png)
*Granular insight into Docker memory footprint and networking bandwidth.*

### ⚡ Express Application Telemetry
![Express App Dashboard Placeholder](/path/to/screenshot/app-telemetry.png)
*Live HTTP tracking, measuring 90th percentile latency drops, and route-specific hit tallies.*

---

## 🚀 How to Run

Because this project utilizes robust **Grafana Auto-Provisioning**, you do not need to manually configure data sources or import dashboards.

1. **Clone the repository** (if applicable) and navigate to the root directory.
   ```bash
   cd monitoring-stack
   ```

2. **Start the environment and build the local express app.**
   ```bash
   docker-compose up -d --build
   ```

3. **Access the respective web GUI endpoints:**
   * **Grafana:** `http://localhost:3000` *(Default Login: username `admin`, password `admin`)*
   * **Prometheus Targets:** `http://localhost:9090`
   * **Express App API:** `http://localhost:5000`
   * **Container stats:** `http://localhost:8080`

4. To safely unmount the services without losing localized database data:
   ```bash
   docker-compose down
   ```

---

## 🌟 Key Features
- **Zero-Touch Provisioning:** Dashboards and Datasource connections are instantly generated off pre-loaded templates via `provisioning/`.
- **Custom App Instrumentation:** Utilizing custom Histograms directly inside an Express.js middleware function to track user response thresholds. 
- **Predictive System Alerts:** Configured with robust `alert.rules.yml` tracking when a container fails, total memory degrades, or API latency spikes dramatically.
- **Fail-Safe Health Checks:** Built-in dependent health monitors prevent Grafana from spawning before Prometheus accepts connections.

---

## 💼 Resume Highlights
*(For portfolio inclusion, feel free to use the following structure)*

* **Designed and orchestrated an end-to-end Containerized Monitoring Stack**, utilizing Prometheus and Grafana to harvest robust telemetry across underlying OS hardware and internal Docker networking.
* **Engineered a custom Node.js / Express.js microservice** instrumented with the `prom-client` SDK to autonomously emit multi-dimensional HTTP request latency histograms and endpoint activity counters.
* **Achieved zero-touch environment replication** by building a streamlined, Windows-friendly Docker Compose network featuring automated Grafana dashboard provisioning and native PromQL container alerting structures.
