# API Reference & Integration Guide

## 1. Overview
This reference outlines API conventions, standard status codes, authentication mechanisms, and available endpoints.

## 2. Base URL
- Development: `http://localhost:3000/api`
- Production: `https://api.yourdomain.com/api`

## 3. Authentication
API endpoints use Bearer Token authentication via the `Authorization` header:
```http
Authorization: Bearer <your_access_token>
```

## 4. Standard Response Formats
### Success Response (200 OK)
```json
{
  "success": true,
  "data": {},
  "message": "Operation completed successfully"
}
```

### Error Response (4xx / 5xx)
```json
{
  "success": false,
  "error": {
    "code": "BAD_REQUEST",
    "message": "Invalid parameter provided"
  }
}
```

## 5. Endpoints Reference

### Health Check
- **Endpoint**: `GET /health`
- **Description**: Returns the operational status of the service.
- **Response**:
```json
{
  "status": "healthy",
  "timestamp": "2026-10-24T12:00:00Z"
}
```
