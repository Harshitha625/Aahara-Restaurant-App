<<<<<<< HEAD
# Aahara-Restaurant-App
Full-stack restaurant website built with React and Django REST Framework. Includes authentication, OTP email verification, menu ordering, cart and checkout, table reservations, delivery address maps, order tracking, and a responsive admin operations dashboard.
=======
# Aahara Restaurant Application

A full-stack restaurant web application for menu browsing, food ordering, table reservations, customer account management, delivery address selection, and restaurant operations.

## Features

- Responsive restaurant homepage and menu
- Menu category filtering and dish search
- Persistent shopping cart
- Cash on delivery and UPI/QR checkout options
- Interactive OpenStreetMap delivery location selection
- Distance-based delivery fees and estimated delivery time
- Customer registration and login
- Email OTP verification
- Password visibility and confirmation controls
- Customer order tracking and cancellation
- Table reservation requests and cancellation
- Staff operations dashboard
- Django Admin management
- Order and reservation status updates

## Technology Stack

### Frontend

- React
- Vite
- Tailwind CSS
- Leaflet and React Leaflet
- OpenStreetMap

### Backend

- Python
- Django
- Django REST Framework
- Simple JWT
- Django CORS Headers
- SQLite for local development

## Project Structure

```text
Aahara/
├── frontend/
│   ├── src/components/
│   ├── src/data/
│   └── src/assets/
└── backend/
    ├── accounts/
    ├── restaurant/
    ├── config/
    ├── venv/
    └── manage.py
```

## Local Setup

### 1. Start the backend

```bash
cd backend
source venv/bin/activate
python manage.py migrate
python manage.py runserver 0.0.0.0:8000
```

Create a Django administrator:

```bash
python manage.py createsuperuser
```

Django Admin:

```text
http://localhost:8000/admin/
```

### 2. Start the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev -- --host 0.0.0.0
```

Frontend:

```text
http://localhost:5173/
```

## LAN Access

Both servers can be opened by another device on the same Wi-Fi network:

```text
http://<your-computer-ip>:5173/
http://<your-computer-ip>:8000/admin/
```

## Email Verification

For local development, Django prints verification emails in the backend terminal.

For real email delivery, configure SMTP environment variables:

```text
EMAIL_HOST=smtp.example.com
EMAIL_PORT=587
EMAIL_USE_TLS=True
EMAIL_HOST_USER=your-email@example.com
EMAIL_HOST_PASSWORD=your-email-password
DEFAULT_FROM_EMAIL=Aahara <noreply@example.com>
```

## API Areas

- Authentication: `/api/auth/`
- Menu: `/api/menu/`
- Reservations: `/api/reservations/`
- Orders: `/api/orders/`
- Customer activity: `/api/my-orders/` and `/api/my-reservations/`
- Staff operations: `/api/admin/orders/` and `/api/admin/reservations/`

## Notes

- SQLite is intended for local development.
- Replace it with PostgreSQL before production deployment.
- Real card or UPI payments require a payment gateway such as Razorpay or Stripe.
- Use HTTPS for browser geolocation and production authentication.
- Keep Django secret keys, SMTP credentials, JWT settings, and database credentials outside source control.
>>>>>>> 528c15c (Add Aahara restaurant application)
