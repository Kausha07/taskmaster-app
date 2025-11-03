# 📱 TaskMaster Setup Guide

## Step-by-Step Instructions

### Prerequisites (10 minutes)

1. **Install Node.js 18+**
   ```bash
   # Download from nodejs.org or use nvm
   nvm install 18
   nvm use 18
   ```

2. **Install React Native CLI**
   ```bash
   npm install -g react-native-cli
   ```

3. **Install MongoDB**
   ```bash
   # macOS with Homebrew
   brew install mongodb-community
   brew services start mongodb-community
   
   # Or use MongoDB Atlas (cloud)
   # Sign up at mongodb.com/atlas
   ```

4. **Install Android Studio** (for Android development)
   - Download from developer.android.com
   - Install Android SDK and emulator

5. **Install Xcode** (for iOS development - macOS only)
   - Download from Mac App Store
   - Install iOS Simulator

### Backend Setup (5 minutes)

1. **Navigate to backend directory**
   ```bash
   cd taskmaster-app/backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create environment file**
   ```bash
   # Create .env file
   touch .env
   ```

4. **Add environment variables**
   ```env
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/taskmaster
   JWT_SECRET=your_super_secret_jwt_key_here
   NODE_ENV=development
   ```

5. **Start backend server**
   ```bash
   npm run dev
   ```

   You should see:
   ```
   ✅ Connected to MongoDB
   🚀 TaskMaster API running on port 3000
   📱 Ready for mobile app connections
   ```

### Mobile App Setup (10 minutes)

1. **Navigate to mobile directory**
   ```bash
   cd taskmaster-app/mobile
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install iOS dependencies** (macOS only)
   ```bash
   cd ios && pod install && cd ..
   ```

4. **Start Metro bundler**
   ```bash
   npm start
   ```

5. **Run on Android**
   ```bash
   # In a new terminal
   npm run android
   ```

6. **Run on iOS** (macOS only)
   ```bash
   # In a new terminal
   npm run ios
   ```

### Verification (2 minutes)

1. **Check backend health**
   ```bash
   curl http://localhost:3000/health
   ```

2. **Test mobile app**
   - App should open on emulator/simulator
   - Try registering a new account
   - Create a test task
   - Verify real-time updates

## 🎯 What You'll Have

### ✅ Complete Mobile App
- **Authentication**: Register, login, logout
- **Task Management**: Create, edit, delete, complete tasks
- **Real-time Updates**: Socket.IO integration
- **Beautiful UI**: Material Design components
- **Offline Support**: Redux Persist
- **Push Notifications**: Firebase integration ready

### ✅ Robust Backend API
- **RESTful API**: All CRUD operations
- **Authentication**: JWT-based security
- **Real-time**: Socket.IO for live updates
- **Database**: MongoDB with Mongoose
- **Validation**: Input validation and sanitization
- **Error Handling**: Comprehensive error responses

### ✅ Production Features
- **Security**: Password hashing, JWT tokens
- **Performance**: Optimized queries, pagination
- **Scalability**: Modular architecture
- **Monitoring**: Logging and error tracking
- **Testing**: Unit tests included

## 📱 App Features

### 🏠 Home Screen
- Task list with search and filters
- Statistics overview
- Quick actions (add, complete tasks)
- Pull-to-refresh functionality

### ➕ Add/Edit Tasks
- Rich task creation form
- Due date picker
- Priority selection
- Category assignment
- Tag management

### 👤 Profile Management
- User profile editing
- Theme preferences
- Notification settings
- Account management

### 🔔 Notifications
- Task reminders
- Due date alerts
- Real-time updates
- Push notification support

## 🛠️ Customization

### Adding New Features
1. **Backend**: Add routes in `/routes`
2. **Mobile**: Add screens in `/src/screens`
3. **State**: Add Redux slices in `/src/store/slices`

### Styling
- Edit `/src/constants/theme.js`
- Customize colors, typography, spacing
- Support for light/dark themes

### API Integration
- All API calls in `/src/services/api.js`
- Automatic token management
- Error handling included

## 🚨 Troubleshooting

### Backend Issues
```bash
# MongoDB not running
brew services start mongodb-community

# Port already in use
lsof -ti:3000 | xargs kill -9

# Dependencies issues
rm -rf node_modules && npm install
```

### Mobile App Issues
```bash
# Metro bundler issues
npx react-native start --reset-cache

# Android build issues
cd android && ./gradlew clean && cd ..

# iOS build issues
cd ios && rm -rf build && pod install && cd ..
```

### Common Errors
- **Network Error**: Check if backend is running on correct port
- **Build Errors**: Clear cache and reinstall dependencies
- **Simulator Issues**: Restart emulator/simulator

## 📊 Database Schema

### Users Collection
```javascript
{
  name: "John Doe",
  email: "john@example.com",
  password: "hashed_password",
  avatar: "avatar_url",
  preferences: {
    theme: "light",
    notifications: true
  }
}
```

### Tasks Collection
```javascript
{
  title: "Complete project",
  description: "Finish the mobile app",
  userId: "user_id",
  category: "work",
  priority: "high",
  status: "pending",
  dueDate: "2024-01-15T10:00:00Z",
  tags: ["urgent", "project"]
}
```

## 🎉 Success Criteria

You've successfully set up TaskMaster when:
- ✅ Backend API responds at http://localhost:3000
- ✅ Mobile app runs on emulator/simulator
- ✅ User registration/login works
- ✅ Tasks can be created and managed
- ✅ Real-time updates work between devices
- ✅ Database stores data correctly

## 🚀 Next Steps

1. **Deploy Backend**: Use Heroku, Railway, or AWS
2. **Build Mobile App**: Generate APK/IPA files
3. **Add Features**: Implement additional functionality
4. **Publish**: Submit to App Store/Play Store
5. **Monitor**: Add analytics and crash reporting

## 🆘 Need Help?

- **Backend Issues**: Check server logs in terminal
- **Mobile Issues**: Check Metro bundler logs
- **Database Issues**: Verify MongoDB connection
- **Build Issues**: Clear cache and restart

---

**Total Setup Time: ~25 minutes**
**Learning Time: 2-3 hours**
**Development Time: Unlimited possibilities!**

**Happy coding! 📱✨**