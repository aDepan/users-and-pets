# Users With Pet API

A small Spring Boot backend that fetches random people from the [Random User API](https://randomuser.me/) and a random dog image from the [Dog API](https://dog.ceo/dog-api/), then combines both into a single JSON response.

This project was built as a simple aggregation service with a clean REST endpoint, basic error handling, and test coverage around the most important service behavior.

## What It Does

- Exposes `GET /api/users-with-pet`
- Fetches user data from `randomuser.me`
- Fetches one dog image per returned user from `dog.ceo`
- Combines both responses into one payload for the frontend
- Supports pagination-friendly requests with `page` and `results`
- Supports optional nationality filtering

## Tech Stack

- Java 21
- Spring Boot 3
- Maven
- JUnit 5
- Mockito

## Getting Started

### Prerequisites

- Java 21
- Maven 3.9+ or the included Maven Wrapper

### Run Locally

Using the Maven wrapper:

```bash
./mvnw spring-boot:run
```

On Windows:

```powershell
.\mvnw.cmd spring-boot:run
```

Or with Maven installed globally:

```bash
mvn spring-boot:run
```

By default the app starts on:

```text
http://localhost:8080
```

## API

### Endpoint

```http
GET /api/users-with-pet
```

### Query Parameters

- `page` optional, default `1`
- `results` optional, default `10`
- `nationality` optional, example: `SE`, `NO`, `DK`

### Notes

- `results` is capped at `50` per request
- `nationality` is sent to Random User as the `nat` parameter
- a stable seed is used so pagination behaves consistently

### Example Request

```http
GET /api/users-with-pet?page=1&results=5&nationality=SE
```

### Example Response

```json
{
  "users": [
    {
      "id": "4472103K",
      "gender": "female",
      "country": "SE",
      "name": "Elin Soderberg",
      "email": "elin.soderberg@example.com",
      "dob": {
        "date": "1994-08-15T11:12:45.000Z",
        "age": 31
      },
      "phone": "070-221 45 89",
      "petImage": "https://images.dog.ceo/..."
    }
  ],
  "page": 1,
  "results": 5,
  "nationality": "SE",
  "seed": "users-with-pet",
  "hasMore": true
}
```

## Running Tests

Run all tests with:

```bash
./mvnw test
```

On Windows:

```powershell
.\mvnw.cmd test
```

Or:

```bash
mvn test
```


