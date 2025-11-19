# AI Legal Case Predictor

A production-ready Windows 11 application that uses AI/ML to predict legal case outcomes with high accuracy.

## Features

- **AI-Powered Predictions**: Advanced machine learning model that analyzes case data to predict outcomes
- **Case Management**: Create, view, update, and delete legal cases with comprehensive details
- **Analytics Dashboard**: Visualize case statistics, outcome distributions, and trends
- **Modern UI**: Built with Fluent Design for a native Windows 11 experience
- **Export Functionality**: Export cases to PDF, CSV, and JSON formats
- **Real-time Analysis**: Instant predictions with detailed confidence scores and recommendations
- **Data Insights**: Track key factors influencing case outcomes

## Technology Stack

### Frontend
- **Electron**: Cross-platform desktop application framework
- **React**: Modern UI library with TypeScript
- **Fluent UI**: Microsoft's official React component library for Windows 11 design
- **Vite**: Fast build tool and development server
- **Zustand**: Lightweight state management
- **Chart.js**: Data visualization

### Backend
- **FastAPI**: High-performance Python web framework
- **SQLite**: Embedded database for local data storage
- **SQLAlchemy**: SQL toolkit and ORM
- **scikit-learn**: Machine learning library
- **Pydantic**: Data validation

## Installation

### Prerequisites
- Node.js 18+ and npm
- Python 3.9+
- Windows 11

### Setup

1. **Install Frontend Dependencies**
   ```bash
   npm install
   ```

2. **Install Backend Dependencies**
   ```bash
   cd backend
   python -m venv venv
   venv\Scripts\activate
   pip install -r requirements.txt
   cd ..
   ```

## Development

### Run in Development Mode
```bash
npm start
```

This will start:
- React development server (port 5173)
- Python backend API (port 8000)
- Electron window

### Build for Production
```bash
npm run build
```

### Package for Windows
```bash
npm run package
```

This creates a Windows installer in the `release` folder.

## Usage

### Creating a Case
1. Click "New Case" in the sidebar
2. Fill in case details (case number, parties, facts, legal issues, etc.)
3. Click "Create Case"

### Running Predictions
1. Open a case from the case list
2. Click "Run AI Prediction"
3. View prediction results, confidence scores, and recommendations

### Viewing Analytics
1. Click "Analytics" in the sidebar
2. View charts showing:
   - Outcome distributions
   - Cases by type
   - Cases by jurisdiction
   - Overall statistics

### Exporting Data
1. Open a case
2. Click "Export PDF", "Export CSV", or similar
3. Choose save location

## AI Prediction Model

The predictor analyzes multiple factors:
- **Case Type**: Historical patterns for different case categories
- **Jurisdiction**: Impact of court level and location
- **Legal Issues**: Complexity and number of issues
- **Precedents**: Relevant case law and citations
- **Documentation**: Quality and comprehensiveness of case details
- **Legal Representation**: Presence of counsel

### Prediction Outputs
- **Outcome**: Most likely result (plaintiff wins, defendant wins, settlement, dismissed)
- **Confidence**: Probability score for the predicted outcome
- **Key Factors**: Top factors influencing the prediction
- **Risk Level**: Low, medium, or high risk assessment
- **Recommendations**: Actionable advice based on the analysis
- **Similar Cases**: Historical cases with similar characteristics

## Architecture

```
ai-legal-case-predictor/
├── electron/           # Electron main process
│   ├── main.ts        # Main process entry point
│   └── preload.ts     # Preload script for IPC
├── src/               # React frontend
│   ├── components/    # Reusable UI components
│   ├── pages/         # Application pages
│   ├── store/         # State management
│   └── types/         # TypeScript type definitions
├── backend/           # Python backend
│   ├── main.py        # FastAPI application
│   ├── models.py      # Pydantic models
│   ├── database.py    # Database configuration
│   ├── crud.py        # Database operations
│   └── predictor.py   # ML prediction engine
└── package.json       # Node.js dependencies
```

## API Endpoints

- `GET /api/cases` - Get all cases
- `POST /api/cases` - Create a new case
- `GET /api/cases/:id` - Get a specific case
- `PUT /api/cases/:id` - Update a case
- `DELETE /api/cases/:id` - Delete a case
- `POST /api/predict` - Predict case outcome
- `GET /api/stats` - Get case statistics

## Database Schema

### Cases Table
- id (Primary Key)
- case_number (Unique)
- title
- case_type
- jurisdiction
- court
- filing_date
- description
- plaintiff
- defendant
- judge
- lawyer
- facts
- legal_issues (JSON)
- precedents (JSON)
- prediction (JSON)
- created_at
- updated_at

## Security

- Input validation using Pydantic
- SQL injection protection via SQLAlchemy ORM
- Context isolation in Electron
- CORS configuration for API security

## Performance

- Lazy loading of components
- Optimized database queries
- Efficient state management
- Fast ML inference (<1 second per prediction)

## Testing

```bash
npm test
```

## Contributing

This is a production application. For modifications:
1. Follow the existing code structure
2. Maintain TypeScript strict mode
3. Write tests for new features
4. Update documentation

## License

MIT License

## Support

For issues or questions, please refer to the documentation or contact support.

## Version History

### v1.0.0 (2024)
- Initial production release
- AI prediction engine
- Case management system
- Analytics dashboard
- Export functionality
- Windows 11 native design
