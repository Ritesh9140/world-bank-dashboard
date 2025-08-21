# World Bank Dashboard

A full-stack web application for visualizing World Bank economic and demographic data with interactive charts and filters.

![World Bank Dashboard](https://img.shields.io/badge/React-18.2.0-blue) ![Django](https://img.shields.io/badge/Django-4.2-green) ![Python](https://img.shields.io/badge/Python-3.10-blue) ![License](https://img.shields.io/badge/License-MIT-yellow)

## 🚀 Features

- **Interactive Data Visualization**: Line charts and bar charts for economic indicators
- **Country Filtering**: Select specific countries or regions for analysis
- **Year Range Selection**: Filter data by custom date ranges
- **Real-time Data**: Fetches latest data from World Bank API
- **Responsive Design**: Mobile-friendly interface built with Tailwind CSS
- **Authentication**: Secure login system with JWT tokens
- **REST API**: Django REST framework backend for data processing

## 🏗️ Architecture

```
┌─────────────────┐    HTTP/REST    ┌──────────────────┐    API Calls    ┌─────────────────┐
│   React Frontend │ ──────────────► │  Django Backend  │ ──────────────► │ World Bank API  │
│                 │                 │                  │                 │                 │
│ • Components    │                 │ • REST Views     │                 │ • Economic Data │
│ • Charts        │                 │ • Data Processing│                 │ • Country Info  │
│ • Authentication│                 │ • JWT Auth       │                 │ • Indicators    │
│ • Axios HTTP    │                 │ • SQLite DB      │                 │                 │
└─────────────────┘                 └──────────────────┘                 └─────────────────┘
```

### Tech Stack

**Frontend:**
- React 18.2.0
- Tailwind CSS
- Chart.js with react-chartjs-2
- Axios for HTTP requests
- React Router for navigation

**Backend:**
- Django 4.2
- Django REST Framework
- SQLite Database
- JWT Authentication
- Requests library for external API calls

**External APIs:**
- World Bank Open Data API

## 📋 Prerequisites

Before running this application, make sure you have:

- **Node.js** (v16 or higher)
- **Python** (v3.8 or higher)
- **npm** or **yarn**
- **pip** (Python package manager)
- **Git**

## 🛠️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/world-bank-dashboard.git
cd world-bank-dashboard
```

### 2. Backend Setup (Django)

```bash
# Navigate to backend directory
cd dashboard_project

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run migrations
python manage.py migrate

# Create superuser (optional)
python manage.py createsuperuser

# Start Django development server
python manage.py runserver
```

The backend will be available at `http://127.0.0.1:8000/`

### 3. Frontend Setup (React)

```bash
# Navigate to frontend directory (from project root)
cd frontend

# Install dependencies
npm install

# Start React development server
npm start
```

The frontend will be available at `http://localhost:3000/`

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the frontend directory:

```env
REACT_APP_API_BASE_URL=http://127.0.0.1:8000
REACT_APP_API_TIMEOUT=30000
```

### Django Settings

Key settings in `dashboard_project/settings.py`:

```python
# CORS settings for frontend communication
CORS_ALLOWED_ORIGINS = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]

# World Bank API configuration
WORLD_BANK_API_BASE_URL = "https://api.worldbank.org/v2"
```

## 📡 API Endpoints

### Authentication
- `POST /api/auth/login/` - User login
- `POST /api/auth/logout/` - User logout
- `POST /api/auth/register/` - User registration

### Data Endpoints
- `GET /api/countries/` - Get list of countries
- `GET /api/indicators/` - Get available indicators
- `GET /api/data/` - Get filtered data

#### Example API Request

```javascript
// Get GDP data for specific countries and years
GET /api/data/?countries=USA,CHN&indicator=NY.GDP.MKTP.CD&start_year=2010&end_year=2020
```

### Response Format

```json
{
  "status": "success",
  "data": [
    {
      "country": "United States",
      "country_code": "USA",
      "indicator": "NY.GDP.MKTP.CD",
      "year": 2020,
      "value": 20950000000000
    }
  ],
  "meta": {
    "total_records": 1,
    "countries_found": ["USA"],
    "years_available": [2020]
  }
}
```

## 🐳 Docker Deployment

### Backend (Django)

```bash
cd dashboard_project
docker build -t world-bank-backend .
docker run -p 8000:8000 world-bank-backend
```

### Frontend (React)

```bash
cd frontend
docker build -t world-bank-frontend .
docker run -p 3000:3000 world-bank-frontend
```

### Docker Compose

```bash
# From project root
docker-compose up --build
```

## 🧪 Testing

### Backend Tests

```bash
cd dashboard_project
python manage.py test
```

### Frontend Tests

```bash
cd frontend
npm test
```

### API Testing

Test files are provided:
- `test_worldbank_api.py` - Tests World Bank API integration
- `test_fixed_api.py` - Tests local API endpoints

## 🚨 Common Issues & Troubleshooting

### 1. CORS Errors
**Problem**: Frontend can't connect to backend
**Solution**: 
- Ensure `django-cors-headers` is installed
- Check CORS_ALLOWED_ORIGINS in Django settings
- Verify frontend is running on http://localhost:3000

### 2. World Bank API Rate Limiting
**Problem**: Too many requests to World Bank API
**Solution**:
- Implement caching in Django views
- Add request delays
- Use pagination for large datasets

### 3. Authentication Issues
**Problem**: JWT token not working
**Solution**:
- Check token expiration
- Verify token is included in Authorization header
- Ensure SECRET_KEY is properly set

### 4. Chart Not Rendering
**Problem**: Charts showing as blank
**Solution**:
- Check data format matches Chart.js requirements
- Verify chart dependencies are installed
- Check browser console for JavaScript errors

### 5. Dependencies Issues
**Problem**: Package installation failures
**Solution**:
```bash
# Clear npm cache
npm cache clean --force

# Clear pip cache
pip cache purge

# Reinstall packages
rm -rf node_modules package-lock.json
npm install
```

### 6. Database Issues
**Problem**: SQLite database errors
**Solution**:
```bash
# Reset database
rm db.sqlite3
python manage.py migrate
python manage.py createsuperuser
```

## 🔍 Performance Optimization

### Frontend
- Implement React.memo for chart components
- Use useCallback for event handlers
- Add loading states for better UX

### Backend
- Cache World Bank API responses
- Implement database indexing
- Use pagination for large datasets
- Add API rate limiting

## 📊 Available Indicators

The app supports various World Bank indicators:
- **NY.GDP.MKTP.CD** - GDP (current US$)
- **SP.POP.TOTL** - Population, total
- **NY.GDP.PCAP.CD** - GDP per capita (current US$)
- **SL.UEM.TOTL.ZS** - Unemployment, total (% of total labor force)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

If you encounter any issues:
1. Check the troubleshooting section above
2. Search existing GitHub issues
3. Create a new issue with detailed description
4. Include error logs and system information

## 🚀 Future Enhancements

- [ ] Add more chart types (pie charts, scatter plots)
- [ ] Implement data export functionality
- [ ] Add real-time data updates
- [ ] Mobile app development
- [ ] Advanced filtering options
- [ ] User dashboard customization
- [ ] Data comparison tools
- [ ] Historical data analysis

---

**Made with ❤️ for data visualization and economic analysis**
