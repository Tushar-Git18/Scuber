# Backend API Documentation:
# `/users/register` Endpoint Documentation

## Endpoint

`POST /users/register`

## Description

Registers a new user in the Scuber platform. This endpoint validates the provided user data, checks for existing users, hashes the password, and creates a new user account. On success, it returns an authentication token and the user object.

## Request Body

Send a JSON object with the following structure:

```
{
  "fullname": {
    "firstname": "string (min 3 chars, required)"
  },
  "lastname": "string (min 3 chars, optional)",
  "email": "string (valid email, min 5 chars, required)",
  "password": "string (min 8 chars, required)"
}
```

### Example

```
{
  "fullname": { "firstname": "John" },
  "lastname": "Doe",
  "email": "john.doe@example.com",
  "password": "strongpassword123"
}
```

## Responses

- **201 Created**
  - User registered successfully.
  - Response body:
    ```
    {
      "token": "<jwt_token>",
      "user": { ...userObject }
    }
    ```

- **400 Bad Request**
  - Validation failed or user already exists.
  - Response body (validation error):
    ```
    {
      "errors": [ { "msg": "Error message", ... } ]
    }
    ```
  - Response body (user exists):
    ```
    {
      "message": "User already exist"
    }
    ```

- **500 Internal Server Error**
  - Unexpected server error.

## Notes
- The `firstname` field is required and must be at least 3 characters long.
- The `lastname` field is optional but must be at least 3 characters if provided.
- The `email` must be valid and unique.
- The `password` must be at least 8 characters long.


# `/users/login` Endpoint Documentation

## Endpoint

`POST /users/login`

## Description

Authenticates a user with email and password. On success, returns a JWT token and the user object. Sets a cookie named `token`.

## Request Body

```
{
  "email": "string (valid email, required)",
  "password": "string (min 8 chars, required)"
}
```

### Example

```
{
  "email": "john.doe@example.com",
  "password": "strongpassword123"
}
```

## Responses

- **200 OK**
  - Login successful.
  - Response body:
    ```
    {
      "token": "<jwt_token>",
      "user": { ...userObject }
    }
    ```

- **400 Bad Request**
  - Validation failed.
  - Response body:
    ```
    {
      "errors": [ { "msg": "Error message", ... } ]
    }
    ```

- **401 Unauthorized**
  - Invalid email or password.
  - Response body:
    ```
    {
      "message": "Invalid email or password"
    }
    ```

- **500 Internal Server Error**
  - Unexpected server error.

# `/users/profile` Endpoint Documentation

## Endpoint

`GET /users/profile`

## Description

Returns the authenticated user's profile. Requires authentication (JWT token in cookie or Authorization header).

## Request Headers

- `Cookie: token=<jwt_token>` or `Authorization: Bearer <jwt_token>`

## Responses

- **200 OK**
  - Returns the user profile object.
  - Response body:
    ```
    { ...userObject }
    ```

- **401 Unauthorized**
  - If not authenticated.

- **500 Internal Server Error**
  - Unexpected server error.

# `/users/logout` Endpoint Documentation

## Endpoint

`GET /users/logout`

## Description

Logs out the authenticated user by blacklisting the JWT token and clearing the cookie.

## Request Headers

- `Cookie: token=<jwt_token>` or `Authorization: Bearer <jwt_token>`

## Responses

- **200 OK**
  - Logout successful.
  - Response body:
    ```
    {
      "message": "Logged out"
    }
    ```

- **401 Unauthorized**
  - If not authenticated.

- **500 Internal Server Error**
  - Unexpected server error.






# Captain Endpoints

> **Note:** Captain (driver) routes use `/captains/*` while user (rider) routes use `/users/*`. The request body, validation, and required fields for captains are different from users. Captains must provide vehicle details and have different password requirements. See below for details.

## `/captains/register` Endpoint Documentation

### Endpoint

`POST /captains/register`

### Description

Registers a new captain (driver) in the Scuber platform. Validates captain and vehicle data, checks for existing captains, hashes the password, and creates a new captain account. On success, returns an authentication token and the captain object.

### Request Body

```
{
  "fullname": {
    "firstname": "string (min 3 chars, required)",
    "lastname": "string (optional)"
  },
  "email": "string (valid email, required)",
  "password": "string (min 6 chars, required)",
  "vehicle": {
    "color": "string (min 3 chars, required)",
    "plate": "string (min 3 chars, required)",
    "capacity": "integer (min 1, required)",
    "vehicleType": "string (car|motorcycle|auto, required)"
  }
}
```

#### Example

```
{
  "fullname": { "firstname": "Alice", "lastname": "Smith" },
  "email": "alice.smith@example.com",
  "password": "securepass123",
  "vehicle": {
    "color": "Red",
    "plate": "XYZ1234",
    "capacity": 4,
    "vehicleType": "car"
  }
}
```

### Responses

- **201 Created**
  - Captain registered successfully.
  - Response body:
    ```
    {
      "token": "<jwt_token>",
      "captain": { ...captainObject }
    }
    ```

- **400 Bad Request**
  - Validation failed or captain already exists.
  - Response body (validation error):
    ```
    {
      "errors": [ { "msg": "Error message", ... } ]
    }
    ```
  - Response body (captain exists):
    ```
    {
      "message": "Captain already exist"
    }
    ```

- **500 Internal Server Error**
  - Unexpected server error.

---

## `/captains/login` Endpoint Documentation

### Endpoint

`POST /captains/login`

### Description

Authenticates a captain with email and password. On success, returns a JWT token and the captain object. Sets a cookie named `token`.

### Request Body

```
{
  "email": "string (valid email, required)",
  "password": "string (min 6 chars, required)"
}
```

#### Example

```
{
  "email": "alice.smith@example.com",
  "password": "securepass123"
}
```

### Responses

- **200 OK**
  - Login successful.
  - Response body:
    ```
    {
      "token": "<jwt_token>",
      "captain": { ...captainObject }
    }
    ```

- **400 Bad Request**
  - Validation failed.
  - Response body:
    ```
    {
      "errors": [ { "msg": "Error message", ... } ]
    }
    ```

- **401 Unauthorized**
  - Invalid email or password.
  - Response body:
    ```
    {
      "message": "Invalid email or password"
    }
    ```

- **500 Internal Server Error**
  - Unexpected server error.

---

## `/captains/profile` Endpoint Documentation

### Endpoint

`GET /captains/profile`

### Description

Returns the authenticated captain's profile. Requires authentication (JWT token in cookie or Authorization header).

### Request Headers

- `Cookie: token=<jwt_token>` or `Authorization: Bearer <jwt_token>`

### Responses

- **200 OK**
  - Returns the captain profile object.
  - Response body:
    ```
    { ...captainObject }
    ```

- **401 Unauthorized**
  - If not authenticated.

- **500 Internal Server Error**
  - Unexpected server error.

---

## `/captains/logout` Endpoint Documentation

### Endpoint

`GET /captains/logout`

### Description

Logs out the authenticated captain by blacklisting the JWT token and clearing the cookie.

### Request Headers

- `Cookie: token=<jwt_token>` or `Authorization: Bearer <jwt_token>`

### Responses

- **200 OK**
  - Logout successful.
  - Response body:
    ```
    {
      "message": "Logged out"
    }
    ```

- **401 Unauthorized**
  - If not authenticated.

- **500 Internal Server Error**
  - Unexpected server error.
