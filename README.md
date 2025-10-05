# SafetyTracker - Location Tracking Service

A comprehensive location tracking service designed specifically for women, handicapped, and elderly people to ensure their safety and provide emergency assistance when needed.

## 🛡️ Features

### Core Features
- **Real-time Location Tracking**: Track user location with high accuracy
- **Emergency Alerts**: Instant emergency notifications with SMS integration
- **Emergency Contacts Management**: Add and manage emergency contacts
- **Interactive Map View**: Visualize location history and current position
- **Auto-tracking**: Automatic location updates at configurable intervals
- **SMS Notifications**: Twilio integration for emergency alerts
- **User Types**: Support for women, handicapped, elderly, and guardian users

### Safety Features
- **Emergency Button**: One-tap emergency alert system
- **Safe Location Sharing**: Share safe location with contacts
- **Battery Monitoring**: Track device battery levels
- **Location History**: View and export location history
- **Guardian Dashboard**: Special interface for guardians to monitor users

### Technical Features
- **MERN Stack**: MongoDB, Express.js, React.js, Node.js
- **JWT Authentication**: Secure user authentication
- **Real-time Updates**: Live location and status updates
- **Responsive Design**: Mobile-first responsive interface
- **RESTful API**: Well-structured API endpoints
- **Error Handling**: Comprehensive error handling and validation

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- Twilio Account (for SMS functionality)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd location-tracking-service
   ```

2. **Install backend dependencies**
   ```bash
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd client
   npm install
   cd ..
   ```

4. **Environment Setup**
   Create a `.env` file in the root directory:
   ```env
   MONGODB_URI=mongodb://localhost:27017/location-tracker
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   TWILIO_ACCOUNT_SID=your-twilio-account-sid
   TWILIO_AUTH_TOKEN=your-twilio-auth-token
   TWILIO_PHONE_NUMBER=your-twilio-phone-number
   PORT=5000
   NODE_ENV=development
   ```

5. **Start the application**
   ```bash
   # Start both backend and frontend
   npm run dev
   
   # Or start them separately
   npm run server    # Backend only
   npm run client    # Frontend only
   ```

6. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## 📱 Usage Guide

### For Users (Women, Handicapped, Elderly)

1. **Registration**
   - Visit the application and click "Sign up"
   - Fill in your details and select your user type
   - Add emergency contacts during registration

2. **Location Tracking**
   - Enable location permissions in your browser
   - Use "Update Location" to manually share your location
   - Enable "Auto Track" for automatic location updates

3. **Emergency Features**
   - Use the "EMERGENCY ALERT" button for immediate help
   - Select specific emergency types (Medical, Safety, Fall)
   - Use "I'M SAFE" to notify contacts you're okay

4. **Profile Management**
   - Add/remove emergency contacts
   - Update personal information
   - View location history

### For Guardians

1. **Guardian Dashboard**
   - Access the guardian dashboard to monitor all users
   - View real-time locations of all monitored users
   - Receive notifications for emergency alerts

2. **User Management**
   - View user statistics and location history
   - Monitor user activity and status
   - Manage user accounts

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile

### Location
- `POST /api/locations/update` - Update location
- `GET /api/locations/current` - Get current location
- `GET /api/locations/history` - Get location history
- `GET /api/locations/guardian/all` - Get all users' locations (guardian)

### Emergency
- `POST /api/emergency/alert` - Trigger emergency alert
- `POST /api/emergency/safe` - Send safe location
- `POST /api/emergency/test-sms` - Test SMS functionality
- `GET /api/emergency/history` - Get emergency history

### Users
- `GET /api/users` - Get all users (guardian)
- `POST /api/users/emergency-contacts` - Add emergency contact
- `PUT /api/users/emergency-contacts/:id` - Update emergency contact
- `DELETE /api/users/emergency-contacts/:id` - Remove emergency contact

## 🗄️ Database Schema

### User Model
```javascript
{
  name: String,
  email: String,
  password: String,
  phone: String,
  userType: ['woman', 'handicapped', 'elderly', 'guardian'],
  emergencyContacts: [{
    name: String,
    phone: String,
    relationship: String
  }],
  lastLocation: {
    latitude: Number,
    longitude: Number,
    timestamp: Date
  }
}
```

### Location Model
```javascript
{
  userId: ObjectId,
  latitude: Number,
  longitude: Number,
  accuracy: Number,
  timestamp: Date,
  isEmergency: Boolean,
  emergencyType: String,
  address: String,
  batteryLevel: Number,
  deviceInfo: String
}
```

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: Bcrypt password encryption
- **Input Validation**: Comprehensive input validation
- **Rate Limiting**: API rate limiting to prevent abuse
- **CORS Protection**: Cross-origin resource sharing protection
- **Helmet Security**: Security headers middleware

## 📱 SMS Integration

The application uses Twilio for SMS notifications:

1. **Emergency Alerts**: Immediate SMS to all emergency contacts
2. **Safe Location**: Notification when user marks themselves safe
3. **Test Messages**: Verify SMS functionality

### Twilio Setup
1. Create a Twilio account
2. Get your Account SID and Auth Token
3. Purchase a phone number
4. Add credentials to environment variables

## 🎨 UI/UX Features

- **Modern Design**: Clean, intuitive interface
- **Responsive Layout**: Works on all device sizes
- **Interactive Maps**: Leaflet.js integration
- **Real-time Updates**: Live status and location updates
- **Accessibility**: Designed for users with disabilities
- **Emergency-First**: Quick access to emergency features

## 🚀 Deployment

### Backend Deployment
1. Set up MongoDB Atlas or local MongoDB
2. Configure environment variables
3. Deploy to Heroku, Vercel, or AWS

### Frontend Deployment
1. Build the React application
2. Deploy to Netlify, Vercel, or AWS S3

### Environment Variables for Production
```env
MONGODB_URI=your-production-mongodb-uri
JWT_SECRET=your-production-jwt-secret
TWILIO_ACCOUNT_SID=your-twilio-sid
TWILIO_AUTH_TOKEN=your-twilio-token
TWILIO_PHONE_NUMBER=your-twilio-number
NODE_ENV=production
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

## 🔮 Future Enhancements

- **Push Notifications**: Real-time push notifications
- **Geofencing**: Location-based alerts
- **Voice Commands**: Voice-activated emergency alerts
- **Integration APIs**: Connect with emergency services
- **Analytics Dashboard**: Advanced user analytics
- **Multi-language Support**: Internationalization
- **Offline Support**: PWA capabilities

---

**SafetyTracker** - Empowering safety through technology 🛡️
