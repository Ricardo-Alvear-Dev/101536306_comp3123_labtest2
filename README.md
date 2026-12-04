# Weather Dashboard

## Project Description

A responsive React weather application developed for
COMP3123 Lab Test 2.

The application allows users to search for cities and
retrieve current weather information using the
OpenWeatherMap API.

## Student Information

- Student ID: 101536306
- Course: COMP3123
- Assignment: Lab Test 2

## Technologies Used

- React
- TypeScript
- Vite
- Tailwind CSS
- Axios
- RxJS
- Lucide React
- OpenWeatherMap API
- Vercel Serverless Functions

## Features

- Search weather by city
- Current temperature
- Weather conditions and icons
- Feels-like temperature
- Minimum and maximum temperatures
- Humidity and atmospheric pressure
- Wind speed and direction
- Visibility and cloud coverage
- Sunrise and sunset
- Geographical coordinates
- Sea-level and ground-level pressure
- Rain and snow information
- Loading indicators
- Error handling
- Responsive design
- Server-side API key protection

## React Concepts

- useState for state management
- useEffect for API integration
- Custom React hooks
- Props for component communication
- Reusable function components
- RxJS observables and subscriptions

## API

This application uses the OpenWeatherMap Current Weather API.

https://openweathermap.org/current

The frontend communicates with a server-side endpoint:

GET /api/weather?q=Toronto

The server communicates with OpenWeatherMap and
keeps the API key private.

## Installation

Install dependencies:

```bash
npm install
```

Create a .env file using .env.example as a template.

```env
WEATHER_API_KEY=your_api_key_here
WEATHER_API_URL=https://api.openweathermap.org/data/2.5/weather
```

Link the Vercel project:

```bash
npx vercel login
npx vercel link
```

Start the development server:

```bash
npx vercel dev
```

Open the local URL displayed in the terminal.

## Production Build

```bash
npm run build
```

## Application Screenshots

### Toronto Weather

Displays the default weather dashboard.

![Toronto](screenshots/10-final-toronto-dashboard.png)

### London Weather

Demonstrates dynamic city search.

![London](screenshots/11-final-london-dashboard.png)

### Error Handling

Displays an error when an invalid city is entered.

![Error](screenshots/09-error-handling.png)

### Responsive Design

Demonstrates the mobile layout.

![Mobile](screenshots/12-responsive-design.png)

## Postman Testing

### Successful Weather Request

![Success](screenshots/13-server-api-success.png)

### Invalid City

![Invalid City](screenshots/14-server-api-invalid-city.png)

### Missing City

![Validation](screenshots/15-server-api-validation.png)

## Deployment

Hosting platform: Vercel

Live application URL: To be added after deployment.

## Notes and Assumptions

- Toronto is the default city.
- Temperatures are displayed in Celsius.
- Wind speed is displayed in kilometres per hour.
- Weather information depends on API availability.
- Missing pressure measurements are marked unavailable.
- Missing rain and snow measurements are displayed as zero.
- The API key is stored on the server.
