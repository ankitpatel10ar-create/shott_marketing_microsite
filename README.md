# Shott Marketing Campaign - Get 1000 Free

A beautiful, mobile-first marketing landing page for Shott Gaming Zone's promotional campaign. Users can register at different locations, verify via OTP, and receive a downloadable coupon code.

## 🎯 Features

- **Location-Based Routes**: 4 separate routes for different Shott locations
  - Mumbai - Andheri (`/andheri-mumbai`)
  - Mumbai - Nesco (`/nesco`)
  - Pune (`/pune`)
  - Hyderabad (`/hyderabad`)

- **OTP Flow**: Secure registration with mobile OTP verification
  1. User enters name and mobile number
  2. OTP is sent (displayed in dev mode)
  3. User verifies OTP
  4. Success page with downloadable coupon

- **Ticket-Style Coupon**: Beautiful congratulations page with
  - Perforated ticket design (inspired by Shott's website)
  - Downloadable coupon image
  - Auto-redirect to main site after 2 minutes
  - SMS notification mention

- **Admin Dashboard**: View-only admin panel
  - Location-wise user filtering
  - Search by name, mobile, or coupon code
  - Export to CSV
  - Statistics by location

- **Mobile-First Design**: Fully responsive, optimized for mobile devices
- **Shott Branding**: Uses official Shott color scheme
  - Primary: Yellow (#FFD700) & Dark Blue (#0A1E3C)
  - Accents: Orange, Teal, Pink

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### Access Points

- **Home Page**: http://localhost:3000
- **Location Pages**: 
  - http://localhost:3000/andheri-mumbai
  - http://localhost:3000/pune
  - http://localhost:3000/hyderabad
  - http://localhost:3000/nesco
- **Admin Panel**: http://localhost:3000/admin

## 📱 Development Notes

### OTP Display (Development Mode)

In development, the OTP is displayed in:
- Console log
- Toast notification (stays for 10 seconds)

**For production**: Remove the OTP from API responses and integrate with a real SMS gateway.

### Data Storage

Currently using **in-memory storage** (resets on server restart).

**For production**: Replace with a real database:
- MongoDB
- PostgreSQL
- Firebase
- Supabase

Update `/lib/storage.ts` to connect to your database.

### SMS Integration

Update `/app/api/send-otp/route.ts` to integrate with SMS providers:
- Twilio
- AWS SNS
- MSG91
- Gupshup

## 🎨 Design System

### Colors

```css
--shott-yellow: #FFD700
--shott-dark-blue: #0A1E3C
--shott-navy: #1A2C4A
--shott-orange: #FF6B35
--shott-teal: #00B4D8
--shott-pink: #FF006E
```

### Components

- `ShottLogo`: Shott branding logo
- `Button`: Primary/secondary button styles
- `Input`: Form input with focus states
- `OTPInput`: 6-digit OTP entry component
- `LocationLanding`: Main landing page with OTP flow
- `SuccessPage`: Congratulations page with ticket design

## 📂 Project Structure

```
app/
├── admin/              # Admin dashboard
├── andheri-mumbai/     # Mumbai Andheri location
│   └── success/        # Success page for this location
├── pune/               # Pune location
│   └── success/
├── hyderabad/          # Hyderabad location
│   └── success/
├── nesco/              # Mumbai Nesco location
│   └── success/
├── api/
│   ├── send-otp/       # Send OTP endpoint
│   ├── verify-otp/     # Verify OTP endpoint
│   └── users/          # Get users endpoint
├── components/         # Reusable components
└── globals.css         # Global styles with Shott theme

lib/
├── types.ts            # TypeScript types
└── storage.ts          # Data storage utilities
```

## 🔒 Security Notes

1. **OTP Verification**: Max 3 attempts, 10-minute expiry
2. **Mobile Validation**: 10-digit Indian mobile format
3. **Duplicate Check**: Prevents re-registration with same number
4. **Admin Access**: Add authentication before production

## 📊 Admin Features

The admin dashboard provides:
- Total user count
- Location-wise breakdown
- Search and filter capabilities
- CSV export for data analysis
- Real-time statistics

## 🌐 Production Deployment

Before deploying to production:

1. **Remove OTP from responses** in `/app/api/send-otp/route.ts`
2. **Add database** connection in `/lib/storage.ts`
3. **Add SMS gateway** integration
4. **Add admin authentication**
5. **Set environment variables**:
   ```env
   DATABASE_URL=your_database_url
   SMS_API_KEY=your_sms_api_key
   ADMIN_PASSWORD=secure_password
   ```
6. **Update redirects** in success pages
7. **Add analytics** (Google Analytics, etc.)

## 📝 API Endpoints

### POST `/api/send-otp`
Send OTP to mobile number
```json
{
  "mobile": "9876543210",
  "location": "andheri-mumbai"
}
```

### POST `/api/verify-otp`
Verify OTP and create user
```json
{
  "name": "John Doe",
  "mobile": "9876543210",
  "otp": "123456",
  "location": "andheri-mumbai"
}
```

### GET `/api/users?location=pune`
Get all users (optionally filtered by location)

## 🎯 User Flow

1. User visits location-specific URL (e.g., `/andheri-mumbai`)
2. Enters name and mobile number
3. Clicks "Generate OTP"
4. Receives OTP (via SMS in production)
5. Enters 6-digit OTP
6. Clicks "Verify & Submit"
7. Redirected to success page with coupon
8. Can download coupon ticket
9. Auto-redirected to shott.in after 2 minutes

## 🛠️ Technologies Used

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **HTTP Client**: Axios
- **Notifications**: React Hot Toast
- **Image Generation**: html2canvas
- **Font**: Geist Sans & Mono

## 📄 License

This is a proprietary project for Shott Gaming Zone.

## 🤝 Support

For issues or questions, contact the development team.

---

Built with ❤️ for Shott Gaming Zone
