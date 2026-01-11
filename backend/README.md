# DineOnBackend 🍽️

A full-stack food delivery platform backend built with Bun, TypeScript, Express.js, and Prisma ORM. This API powers a restaurant ordering system with user authentication, restaurant management, order processing, and payment integration.

## 🚀 Features

- **User Management**: Registration, authentication, and profile management
- **Restaurant Management**: Add restaurants, manage addresses, and restaurant profiles
- **Menu System**: Add and manage dishes for restaurants
- **Order Processing**: Complete order lifecycle from creation to delivery
- **Payment Integration**: Stripe payment processing
- **Search Functionality**: Search for dishes across restaurants
- **Email Notifications**: Order confirmations and updates via NodeMailer
- **Address Management**: User and restaurant address handling

## 🛠️ Tech Stack

- **Runtime**: [Bun](https://bun.sh) - Fast JavaScript runtime
- **Framework**: Express.js with TypeScript
- **Database**: MongoDB with Prisma ORM
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcrypt
- **Payment Processing**: Stripe
- **Email Service**: NodeMailer
- **CORS**: Cross-origin resource sharing enabled
- **Session Management**: Express sessions with cookies

## 📁 Project Structure

```
DineOnBackend/
├── src/
│   ├── controllers/          # Business logic controllers
│   │   ├── User.Controller.ts
│   │   ├── Restaurant.controller.ts
│   │   ├── Order.controller.ts
│   │   ├── Dish.controller.ts
│   │   ├── Adress.controller.ts
│   │   ├── payment.controller.ts
│   │   ├── mail.controller.ts
│   │   └── Search.controller.ts
│   ├── routes/               # API route definitions
│   │   ├── user.routes.ts
│   │   ├── restaurant.routes.ts
│   │   ├── order.routes.ts
│   │   ├── dish.routes.ts
│   │   ├── payments.routes.ts
│   │   ├── mail.routes.ts
│   │   └── search.routes.ts
│   ├── util/                 # Utility functions
│   │   ├── ApiError.ts
│   │   ├── ApiResponse.ts
│   │   ├── AsyncHandler.ts
│   │   ├── DataType.ts
│   │   └── OtpWork.ts
│   ├── app.ts               # Express app configuration
│   └── index.ts             # Server entry point
├── prisma/
│   ├── schema.prisma        # Database schema
│   └── index.ts             # Prisma client
├── .env                     # Environment variables
├── package.json
├── tsconfig.json
└── README.md
```

## 🗄️ Database Schema

The application uses MongoDB with the following main entities:

### User
- Email, name, password (hashed)
- Address relationship
- Order history

### Restaurant
- Name, background image
- Address relationship
- Menu items
- Order management

### MenuItem
- Name, price
- Restaurant association
- Order item relationships

### Order
- User and restaurant associations
- Order time tracking
- Order items with quantities

### Address
- Street, city, zip code
- Shared between users and restaurants

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd DineOnBackend
   ```

2. **Install dependencies**
   ```bash
   bun install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   PORT=8000
   MONGODB=your_mongodb_connection_string
   JWT_SECRET_KEY=your_jwt_secret
   CORS_ORIGIN=your_frontend_url
   STRIPE_SERVICE_KEY=your_stripe_secret_key
   NODE_MAILER_EMAIL=your_email
   NODE_MAILER_PASS=your_email_password
   ```

4. **Generate Prisma Client**
   ```bash
   bun run preinstall
   ```

5. **Push database schema**
   ```bash
   bun run push
   ```

## 🚀 Running the Application

### Development Mode
```bash
bun run dev
```

### Production Mode
```bash
bun src/index.ts
```

### Database Studio
```bash
bun run studio
```

## 📚 API Endpoints

### User Routes (`/users`)
- `POST /users/login` - User authentication/registration
- `GET /users/getUser/:id` - Get user by ID
- `PUT /users/:id/address` - Add/update user address

### Restaurant Routes (`/restaurants`)
- `POST /restaurants/add` - Add new restaurant
- `GET /restaurants/see` - Get all restaurants
- `PUT /restaurants/:id/address` - Add/update restaurant address

### Order Routes (`/orders`)
- `POST /orders/add` - Create new order
- `GET /orders/see` - Get all orders
- `GET /orders/user/:userId` - Get orders by user
- `GET /orders/restaurant/:restaurantId` - Get orders by restaurant
- `PATCH /orders/update/:orderId` - Update order status

### Dish Routes (`/dishes`)
- `POST /dishes/add-dish/:id/dishes` - Add dish to restaurant
- `GET /dishes/see/:id/dishes` - Get restaurant dishes

### Payment Routes (`/payments`)
- `POST /payments/intent` - Create payment intent

### Search Routes (`/searchDish`)
- Search functionality for dishes

### Mail Routes (`/send`)
- Email notification services

## 🔒 Authentication

The API uses JWT-based authentication. Users are automatically registered if they don't exist during login. Passwords are hashed using bcrypt before storage.

## 💳 Payment Processing

Integrated with Stripe for secure payment processing. Payment intents are created for order transactions.

## 📧 Email Notifications

NodeMailer integration for sending order confirmations and updates to users.

## 🛡️ Error Handling

Custom error handling with:
- `ApiError` class for structured error responses
- `ApiResponse` class for consistent API responses
- `AsyncHandler` for async route error handling

## 🔧 Development Tools

- **TypeScript** for type safety
- **Prisma Studio** for database visualization
- **Bun** for fast package management and runtime
- **Hot reload** in development mode

## 📝 Environment Variables

| Variable | Description |
|----------|-------------|
| `PORT` | Server port (default: 8000) |
| `MONGODB` | MongoDB connection string |
| `JWT_SECRET_KEY` | Secret key for JWT tokens |
| `CORS_ORIGIN` | Allowed CORS origin |
| `STRIPE_SERVICE_KEY` | Stripe secret key |
| `NODE_MAILER_EMAIL` | Email for NodeMailer |
| `NODE_MAILER_PASS` | Password for NodeMailer |

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-feature`)
3. Commit your changes (`git commit -am 'Add new feature'`)
4. Push to the branch (`git push origin feature/new-feature`)
5. Create a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🚀 Deployment

The application is ready for deployment with:
- MongoDB Atlas for database hosting
- Stripe for payment processing
- Any Node.js hosting service that supports Bun runtime

---

**Built with ❤️ using Bun and TypeScript**
