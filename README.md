# Microservices E-commerce System

A polyglot microservices architecture using Node.js, Go, and React.

## Architecture

This system consists of 7 services:

1. **Frontend (React + Vite)** - User interface
2. **API Gateway (Node.js/Express)** - Unified entry point, routes to backend services
3. **Auth Service (Node.js)** - User registration and login with JWT
4. **Product Service (Go)** - Product catalog management
5. **Inventory Service (Go)** - Stock level management
6. **Order Service (Node.js)** - Order placement and processing
7. **Notification Service (Node.js)** - Notification handling

## Technology Stack

- **Frontend**: React 18, Vite, Axios
- **Backend**: Node.js (Express), Go (Gin Framework)
- **Containerization**: Docker, Docker Compose
- **Communication**: REST APIs, Service-to-service HTTP calls

## Service Communication Flow

```
User → Frontend (React) → API Gateway → Backend Services
                              ↓
                    ┌─────────┴─────────┐
                    ↓                   ↓
              Auth Service        Product Service
                    ↓                   ↓
              Order Service ←→ Inventory Service
                    ↓
            Notification Service
```

## Getting Started

### Prerequisites

- Docker and Docker Compose
- Node.js 18+ (for local development)
- Go 1.21+ (for local development)

### Running with Docker Compose

Start all services:

```bash
docker-compose up --build
```

Access the application:
- **Frontend**: http://localhost:5173
- **API Gateway**: http://localhost:8080
- **Auth Service**: http://localhost:3001
- **Product Service**: http://localhost:3002
- **Inventory Service**: http://localhost:3003
- **Order Service**: http://localhost:3004
- **Notification Service**: http://localhost:3005

### Running Locally (Development)

#### 1. Start Backend Services

**Auth Service:**
```bash
cd auth-service
npm install
npm start
```

**Product Service:**
```bash
cd product-service
go mod download
go run main.go
```

**Inventory Service:**
```bash
cd inventory-service
go mod download
go run main.go
```

**Order Service:**
```bash
cd order-service
npm install
npm start
```

**Notification Service:**
```bash
cd notification-service
npm install
npm start
```

**API Gateway:**
```bash
cd api-gateway
npm install
npm start
```

#### 2. Start Frontend

```bash
cd client
npm install
npm run dev
```

## API Endpoints

### Auth Service (via `/api/auth`)
- `POST /register` - Register a new user
- `POST /login` - Login and get JWT token
- `POST /validate` - Validate JWT token

### Product Service (via `/api/products`)
- `GET /products` - List all products
- `GET /products/:id` - Get product by ID
- `POST /products` - Create a new product

### Inventory Service (via `/api/inventory`)
- `GET /inventory/:productId` - Get stock for a product
- `POST /inventory/deduct` - Deduct stock

### Order Service (via `/api/orders`)
- `POST /orders` - Place an order
- `GET /orders` - List all orders

### Notification Service (via `/api/notifications`)
- `POST /notifications` - Send a notification

## Testing the System

1. Open the frontend at http://localhost:5173
2. Use the login form to register/login (any username/password)
3. View products from the Product Service
4. Click "Buy" to place an order
   - This triggers: Order Service → Inventory Service (deduct stock) → Notification Service
5. Check the logs panel to see the transaction flow

## Project Structure

```
microservices/
├── api-gateway/          # Node.js API Gateway
├── auth-service/         # Node.js Auth Service
├── product-service/      # Go Product Service
├── inventory-service/    # Go Inventory Service
├── order-service/        # Node.js Order Service
├── notification-service/ # Node.js Notification Service
├── client/              # React Frontend
└── docker-compose.yml   # Orchestration
```

## Features

- **Service Discovery**: Services communicate via fixed hostnames in Docker network
- **API Gateway Pattern**: All client requests go through a single entry point
- **Microservices Communication**: Order service calls Inventory and Notification services
- **JWT Authentication**: Token-based auth implemented in Auth service
- **Polyglot Architecture**: Demonstrates Node.js and Go working together
- **Containerization**: All services are Dockerized
- **In-Memory Storage**: Simple demo uses in-memory data (easily swappable with real DBs)

## Future Enhancements

- Database integration (PostgreSQL/MongoDB)
- Service discovery with Consul/Eureka
- Message queues (RabbitMQ/Kafka) for async communication
- API Gateway authentication middleware
- Health checks and monitoring
- Kubernetes deployment configs
- Circuit breakers and retry logic
- Distributed tracing (Jaeger/Zipkin)

## License

MIT
