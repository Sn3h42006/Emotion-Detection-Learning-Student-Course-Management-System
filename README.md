# Facial Recognition Emotion Detection Assistant

A modern web application that uses AI-powered facial recognition to detect and analyze emotions in real-time. This app leverages face-api.js for facial recognition and emotion detection.

## Features

- **Live Emotion Detection**: Real-time facial emotion recognition using your webcam
- **Emotion Analytics**: Track detected emotions over time with detailed statistics
- **Demo Mode**: Test the app without camera access using simulated emotion data
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Modern UI**: Clean, intuitive interface built with React and Tailwind CSS

## Supported Emotions

- Angry
- Disgusted
- Fearful
- Happy
- Neutral
- Sad
- Surprised

## Prerequisites

- Node.js 18+ and npm/pnpm/yarn
- A modern browser with webcam support
- Camera permissions granted by the user

## Usage

### Live Detection
- Click "Start Camera" to enable the webcam
- The app will display detected emotions in real-time
- Your emotions will be tracked and displayed in the analytics section

### Demo Mode
- If you don't want to use your camera, click "Enable Demo Mode"
- The app will simulate realistic emotion data
- Perfect for testing and exploring features without hardware

### Viewing Analytics
- The analytics dashboard shows emotion statistics over time
- View emotion frequency, duration, and trends
- Real-time charts update as emotions are detected

## Environment Variables

No environment variables are required for basic functionality. The app uses the browser's native camera and local emotion detection models.

## Browser Compatibility

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers with camera support

## How It Works

1. **Model Loading**: The app loads pre-trained face-api.js models (face detection, age/gender/emotion prediction)
2. **Webcam Access**: Requests permission to access your device's camera
3. **Real-time Detection**: Continuously analyzes video frames for face detection and emotion classification
4. **Analytics**: Aggregates detected emotions over time for statistics and visualization

## Performance Tips

- Use a good lighting environment for better detection accuracy
- Ensure your camera lens is clean
- Position your face clearly in the camera frame
- Close unnecessary browser tabs to improve performance

## Troubleshooting

### Camera shows as "Unavailable"
- Check browser camera permissions in your browser settings
- Make sure you've granted access when prompted
- Try refreshing the page
- Use Demo Mode to continue testing

### Models failing to load
- Check your internet connection (models are downloaded from CDN)
- Clear your browser cache
- Try using a different browser
- Use Demo Mode as an alternative

### Low accuracy on emotion detection
- Improve lighting conditions
- Ensure your face is clearly visible and well-lit
- Position face straight toward the camera
- Check that camera is functioning properly

## Technologies Used

- **Frontend**: React 19, Next.js 16, TypeScript
- **Styling**: Tailwind CSS, shadcn/ui
- **ML/AI**: face-api.js (TensorFlow.js)
- **Charts**: Recharts
- **Deployment**: Vercel

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Login page
│   └── dashboard/
│       └── page.tsx        # Main dashboard
├── components/
│   ├── emotion-detector.tsx # Emotion detection component
│   ├── analytics.tsx        # Analytics dashboard
│   └── ui/                  # shadcn/ui components
├── public/                  # Static assets
└── package.json            # Dependencies
```

## License

This project is open source and available under the MIT License.

## Support

For issues or questions:
1. Check the troubleshooting section above
2. Review the browser console for error messages
3. Ensure you're using a compatible browser
4. Test with Demo Mode to isolate camera-related issues

## Future Enhancements

- Historical data storage
- Multiple user profiles
- Emotion detection confidence levels
- Export analytics reports
- Mobile app version
