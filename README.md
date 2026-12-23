
# Project 9: Parcel Shipment and Tracking API

## 1. Project Overview

The Parcel Shipment and Tracking API is a RESTful backend application developed using Node.js and Express.js for managing courier and parcel delivery operations.

The system allows customers to create shipment requests, maintain parcel information, assign delivery agents, update shipment statuses, and track parcels through their tracking numbers.

It also maintains a complete history of tracking events so that users can monitor the progress of their shipments.

## 2. Problem Statement

Develop a Parcel Shipment and Tracking REST API for a courier company.

The system should allow customers to create shipment requests, maintain parcel details, assign shipments to delivery agents, and record tracking events.

Users should be able to retrieve the current shipment status and view the sequence of tracking updates.

## 3. Technologies Used

- Node.js
- Express.js
- JavaScript
- REST API
- JSON File System (for data storage)
- Postman (for API testing)

## 4. Entities

The system contains a maximum of five entities.

### 4.1 Customer
- customerId
- name
- phone
- email

### 4.2 Parcel
- parcelId
- customerId
- senderAddress
- receiverAddress
- weight
- shipmentStatus

### 4.3 DeliveryAgent
- agentId
- name
- phone
- serviceArea
- availabilityStatus

### 4.4 Shipment
- shipmentId
- parcelId
- agentId
- trackingNumber
- dispatchDate
- expectedDeliveryDate
- status

### 4.5 TrackingEvent
- eventId
- shipmentId
- location
- status
- remarks
- eventTime

## 5. Functional Requirements

1. Register new customers.
2. Create parcel shipment requests.
3. Maintain delivery agent information.
4. Assign available delivery agents to eligible shipments.
5. Update shipment status at different delivery stages.
6. Retrieve shipment details using a tracking number.
7. Maintain complete shipment tracking history.
8. Filter shipments by status, delivery agent, or date.
9. Identify delayed shipments based on expected delivery dates.

## 6. Business Rules and Validations

1. Every parcel must belong to an existing customer.
2. Tracking numbers must be unique.
3. Every shipment must reference a valid parcel.
4. Only available delivery agents can be assigned to shipments.
5. Delivered shipments cannot return to an earlier status without an explicit correction policy.
6. Every tracking event must reference an existing shipment.
7. The latest tracking event must reflect the current shipment status.
8. Required fields must be validated before creating records.
9. An agent's availability must be updated appropriately when assigned to a shipment.

## 7. REST API Endpoints

### 7.1 Customer APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/customers | Register a customer |
| GET | /api/customers/:id | Get customer details |

### 7.2 Parcel APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/parcels | Create a parcel |
| GET | /api/parcels | Get all parcels |
| GET | /api/parcels/:id | Get parcel details |

### 7.3 Delivery Agent APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/delivery-agents | Register a delivery agent |
| GET | /api/delivery-agents | Get all delivery agents |
| GET | /api/delivery-agents?status=Available | Filter available agents |

### 7.4 Shipment APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/shipments | Create a shipment |
| GET | /api/shipments | Get all shipments |
| GET | /api/shipments/:id | Get shipment details |
| GET | /api/shipments/track/:trackingNumber | Track shipment |
| PATCH | /api/shipments/:id/assign-agent | Assign a delivery agent |
| PATCH | /api/shipments/:id/status | Update shipment status |
| GET | /api/shipments?status=Delayed | Get delayed shipments |

Additional filters can be implemented using query parameters such as agentId and date.

### 7.5 Tracking Event APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/tracking-events | Add a tracking event |
| GET | /api/tracking-events/shipment/:shipmentId | Get shipment tracking history |

## 8. Shipment Status Flow

A shipment can move through the following stages:

1. Created
2. Assigned
3. Dispatched
4. In Transit
5. Out for Delivery
6. Delivered

Other possible status:

- Delayed
- Cancelled
- Returned

Invalid status transitions must be rejected by the system.

## 9. Node.js Concepts Used

### 9.1 EventEmitter
Used to generate events when important shipment operations occur.

Events:
- shipmentCreated
- agentAssigned
- shipmentDispatched
- shipmentDelivered

### 9.2 File System and JSON Storage
Used to store and retrieve customer, parcel, delivery agent, shipment, and tracking event data using JSON files.

### 9.3 Custom Modules
Separate modules are created for:
- Tracking number generation.
- Shipment status validation.
- Data management.
- Business logic.

### 9.4 Express Router
Used to organize API endpoints into separate route files for better code structure and maintainability.

### 9.5 Query Parameters
Used to filter shipments based on:
- Shipment status.
- Delivery agent.
- Shipment date.
- Delayed delivery status.

### 9.6 Middleware
Used for:
- Request validation.
- Error handling.
- Logging.
- Processing JSON request bodies.

### 9.7 Centralized Error Handling
A centralized error-handling middleware manages API errors and returns appropriate HTTP status codes and error messages.



## 10. Installation and Execution

### Step 1: Clone the Repository

```bash
git clone <repository-url>
```

### Step 2: Navigate to the Project Directory

```bash
cd parcel-shipment-tracking-api
```

### Step 3: Initialize the Project

```bash
npm init -y
```

### Step 4: Install Dependencies

```bash
npm install express
```

### Step 5: Install Nodemon (Development Dependency)

```bash
npm install nodemon --save-dev
```

### Step 6: Start the Server

```bash
npm start
```

For development mode:

```bash
npx nodemon app.js
```

## 11. Postman Acceptance Tests

The following test cases are used to verify the functionality of the API.

| Test Case | Expected Result |
|---|---|
| Create a customer | Customer created successfully |
| Create a parcel | Parcel created successfully |
| Create a shipment | Shipment created with a unique tracking number |
| Assign an available agent | Agent assigned successfully |
| Add dispatch tracking event | Tracking history updated |
| Add delivery tracking event | Shipment marked as Delivered |
| Retrieve shipment using tracking number | Correct shipment details returned |
| Assign an unavailable agent | Assignment rejected |
| Update delivered shipment to an earlier status | Invalid transition rejected |
| Retrieve tracking history | Complete tracking event sequence returned |
| Filter delayed shipments | Delayed shipments returned |

## 12. Expected Outcome

The project provides a structured REST API for managing parcel shipments and courier delivery operations.

It enables:
- Efficient customer and parcel management.
- Delivery agent assignment.
- Real-time shipment status updates through API requests.
- Unique tracking number generation.
- Complete tracking history.
- Delayed shipment identification.
- Proper validation and error handling.


