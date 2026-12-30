# Last Minute

A full-stack web platform built to reduce food waste by connecting local restaurants and grocery stores with customers through end-of-day discounted offers.

## How It Works

- **For Businesses:** Restaurants and grocery stores create a profile, manage their product catalog (including Excel import, product statistics, and menu generation), and launch daily time-limited offers by selecting products, quantities, and discount percentages. Shop operators receive reservation requests and can accept or decline them, while also tracking their reservation history.
- **For Customers:** Users explore nearby shops on an interactive map, view active daily offers with live countdown timers, and reserve discounted products for in-store pickup before the offer expires.

## Screenshots

| Interactive Map | Daily Offer & Reservations |
| :---: | :---: |
| ![Interactive Map](docs/screenshots/map.png) | ![Daily Offer](docs/screenshots/daily-offer.png) |

| Product Catalog | Create Daily Offer |
| :---: | :---: |
| ![Product Catalog](docs/screenshots/products.png) | ![Create Offer](docs/screenshots/create-offer.png) |

| Select Offer Items | Reservation History |
| :---: | :---: |
| ![Select Offer Items](docs/screenshots/select-offer-items.png) | ![Reservation History](docs/screenshots/reservation-history.png) |

## Tech Stack

- **Frontend:** Angular 20, Leaflet, D3.js, jsPDF, Nginx
- **Backend:** Node.js (Koa), MSSQL, JWT, Sharp, ExcelJS
- **Database:** Microsoft SQL Server 2022
- **Infrastructure:** Docker & Docker Compose

## Getting Started (Docker)

### Prerequisites
- [Docker](https://docs.docker.com/get-docker/) and Docker Compose installed
- Docker engine running

### Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/OulGabrielAlin/Last-Minute.git
   cd last-minute

2. **Copy .env.example to .env and update the values if needed:**
    ```bash
    # Linux / macOS / Git Bash
    cp .env.example .env

    # Windows (PowerShell)
    Copy-Item .env.example .env

3. **Build and start the application:**
    ```bash
    docker compose up --build -d

4. **Access the application:**
    go to "http://localhost" in browser.

---

- **Useful commands:**
    ```bash
    # View container status
    docker compose ps

    # Follow logs
    docker compose logs -f

    # Stop the application
    docker compose down

## Contributors & Development

This project was originally developed by a team of 5. The Docker containerization, environment configuration, and deployment setup were implemented individually afterwards to make the application easy to run locally.


## Disclaimer:

This project is created strictly for educational and portfolio purposes. Any brand names, logos, product descriptions, and images displayed in the mock data or screenshots belong to their respective copyright holders and are used solely for demonstration.