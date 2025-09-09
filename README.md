# Chronic Care Analytics Dashboard

A modern, responsive analytics dashboard for visualizing patient chronic care data and monitoring deterioration risks.

## Features

- **Overview Metrics**: Total patients, visits, deterioration rates, and average risk scores
- **Time Series Analysis**: Daily trends of deteriorations and patient counts with interactive charts
- **Distribution Analysis**: Age, sex, and smoking status distributions with visual charts
- **Risk Factor Analysis**: Top 10 risk factors affecting patient outcomes
- **Patient Data Table**: Sortable, paginated table with CSV export functionality
- **Model Diagnostics**: Confusion matrix, precision, recall, and accuracy metrics
- **Advanced Filtering**: Multi-dimensional filters including date range, demographics, and risk factors
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices

## Technology Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Recharts library
- **Data Processing**: PapaParse for CSV handling
- **Build Tool**: Vite
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 16+ 
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Place your CSV data file in the `public` directory as `chronic_care_with_predictions.csv`

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser to `http://localhost:5173`

### Environment Variables

No environment variables are required for this application. All data is loaded from the CSV file in the public directory.

## Data Schema

The application expects a CSV file with the following columns:

- `patient_id`: Unique patient identifier
- `day`: Day number in the study
- `age`: Patient age
- `sex`: Patient sex (M/F)
- `cholesterol`: Cholesterol level
- `ldl`: LDL cholesterol level
- `hdl`: HDL cholesterol level
- `bp_systolic`: Systolic blood pressure
- `glucose_level`: Glucose level
- `diabetes`: Diabetes status (0/1)
- `hypertension`: Hypertension status (0/1)
- `adherence_pct`: Medication adherence percentage
- `smoking_status`: Smoking status (Never/Former/Current)
- `deterioration_within_90_days`: Actual deterioration outcome (0/1)
- `risk_score_model`: Model-generated risk score
- `deterioration_prediction`: Model prediction (0/1)
- `top_risk_factor`: Primary risk factor identified

## Key Metrics and Calculations

### Overview Metrics
```sql
-- Total Patients
SELECT COUNT(DISTINCT patient_id) FROM patient_data;

-- Total Visits
SELECT COUNT(*) FROM patient_data;

-- Deterioration Rate
SELECT 
  (COUNT(CASE WHEN deterioration_within_90_days = 1 THEN 1 END) * 100.0 / COUNT(*)) as deterioration_rate
FROM patient_data;

-- Average Risk Score
SELECT AVG(risk_score_model) FROM patient_data;
```

### Time Series Analysis
```sql
-- Daily deterioration trends
SELECT 
  day,
  COUNT(DISTINCT patient_id) as total_patients,
  SUM(deterioration_within_90_days) as deteriorations,
  (SUM(deterioration_within_90_days) * 100.0 / COUNT(*)) as deterioration_rate
FROM patient_data 
GROUP BY day 
ORDER BY day;
```

### Distribution Analysis
```sql
-- Age distribution
SELECT 
  FLOOR(age/10)*10 as age_group,
  COUNT(*) as count
FROM patient_data 
GROUP BY age_group 
ORDER BY age_group;

-- Sex distribution
SELECT sex, COUNT(*) as count FROM patient_data GROUP BY sex;

-- Smoking status distribution
SELECT smoking_status, COUNT(*) as count FROM patient_data GROUP BY smoking_status;
```

### Risk Factor Analysis
```sql
-- Top risk factors
SELECT 
  top_risk_factor,
  COUNT(*) as count
FROM patient_data 
WHERE top_risk_factor IS NOT NULL
GROUP BY top_risk_factor 
ORDER BY count DESC 
LIMIT 10;
```

### Model Performance
```sql
-- Confusion matrix components
SELECT 
  SUM(CASE WHEN deterioration_within_90_days = 1 AND deterioration_prediction = 1 THEN 1 ELSE 0 END) as true_positives,
  SUM(CASE WHEN deterioration_within_90_days = 0 AND deterioration_prediction = 1 THEN 1 ELSE 0 END) as false_positives,
  SUM(CASE WHEN deterioration_within_90_days = 0 AND deterioration_prediction = 0 THEN 1 ELSE 0 END) as true_negatives,
  SUM(CASE WHEN deterioration_within_90_days = 1 AND deterioration_prediction = 0 THEN 1 ELSE 0 END) as false_negatives
FROM patient_data;
```

## Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Features in Detail

### Filtering System
- **Date Range**: Filter by study day range
- **Age Range**: Filter by patient age
- **Demographics**: Filter by sex and smoking status
- **Risk Score**: Filter by model risk score range
- **Risk Factors**: Multi-select filter for top risk factors

### Data Export
- Export filtered patient data as CSV
- Maintains current sort order and applied filters

### Responsive Design
- Mobile-first approach
- Collapsible filter panel on mobile
- Optimized chart layouts for different screen sizes

### Accessibility
- ARIA labels for screen readers
- Keyboard navigation support
- High contrast color schemes
- Focus indicators

## Performance Considerations

- Data is loaded once and filtered client-side for responsive interactions
- Charts use virtualization for large datasets
- Table pagination to handle large record sets
- Memoized calculations to prevent unnecessary re-renders

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+# Devfolio
