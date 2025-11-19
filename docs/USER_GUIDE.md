# User Guide

## Table of Contents
1. [Getting Started](#getting-started)
2. [Dashboard](#dashboard)
3. [Creating a Case](#creating-a-case)
4. [Managing Cases](#managing-cases)
5. [AI Predictions](#ai-predictions)
6. [Analytics](#analytics)
7. [Settings](#settings)
8. [Export & Import](#export--import)
9. [Best Practices](#best-practices)

## Getting Started

### First Launch
When you first launch AI Legal Case Predictor, you'll see:
- An empty dashboard
- A sidebar with navigation options
- Quick action buttons to create your first case

### Navigation
The sidebar provides access to:
- **Dashboard**: Overview and statistics
- **New Case**: Create a new case
- **All Cases**: View and manage existing cases
- **Analytics**: Charts and insights
- **Settings**: Configure preferences

## Dashboard

The dashboard provides an at-a-glance view of your cases:

### Statistics Cards
- **Total Cases**: Number of cases in the system
- **Plaintiff Wins**: Cases predicted to favor plaintiff
- **Defendant Wins**: Cases predicted to favor defendant
- **Settlements**: Cases likely to settle

### Quick Actions
- **Create New Case**: Opens the case creation form
- **View All Cases**: Opens the case list

### Recent Cases
Shows the 5 most recently created or modified cases with their predicted outcomes.

## Creating a Case

### Step-by-Step Guide

1. **Click "New Case"** in the sidebar or dashboard

2. **Fill in Required Information**:
   - **Case Number**: Unique identifier (e.g., 2024-CV-001)
   - **Filing Date**: When the case was filed
   - **Case Title**: Name of the case (e.g., Smith vs. Johnson)
   - **Case Type**: Select from dropdown (Civil, Criminal, etc.)
   - **Jurisdiction**: Select court level
   - **Court**: Name of the court
   - **Plaintiff**: Name of the plaintiff party
   - **Defendant**: Name of the defendant party

3. **Add Optional Details**:
   - **Judge**: Presiding judge name
   - **Lawyer**: Attorney representing the case

4. **Provide Case Details**:
   - **Description**: Brief overview of the case
   - **Facts**: Detailed facts of the case
   - **Legal Issues**: Comma-separated list (e.g., "Breach of contract, Negligence")
   - **Precedents**: Relevant case law (comma-separated)

5. **Click "Create Case"**

### Tips for Better Predictions
- Provide detailed facts
- Include all relevant legal issues
- Reference applicable precedents
- Be specific and thorough

## Managing Cases

### Viewing Cases

#### Case List
- Shows all cases in a searchable table
- Click on any case to view details
- Use search box to filter by case number, title, or type

#### Case Detail Page
Shows comprehensive information:
- All case details
- Parties involved
- Legal issues and precedents
- Prediction results (if available)

### Editing Cases
1. Navigate to case detail page
2. Click "Edit" button (future feature)
3. Modify fields as needed
4. Save changes

### Deleting Cases
1. In the case list, click the delete icon
2. Confirm deletion
3. Case is permanently removed

## AI Predictions

### Running a Prediction

1. **Open a case** from the case list
2. **Click "Run AI Prediction"**
3. Wait for analysis (usually <1 second)
4. View results

### Understanding Results

#### Outcome
The most likely result:
- **Plaintiff Wins**: Court likely to rule in favor of plaintiff
- **Defendant Wins**: Court likely to rule in favor of defendant
- **Settlement**: Parties likely to settle out of court
- **Dismissed**: Case likely to be dismissed

#### Confidence Score
- Percentage indicating prediction certainty
- Higher percentage = more confident prediction
- 75%+ = High confidence
- 55-75% = Medium confidence
- <55% = Lower confidence

#### Risk Level
- **Low Risk**: High confidence in prediction
- **Medium Risk**: Moderate uncertainty
- **High Risk**: Significant uncertainty

#### Key Factors
Shows the top factors influencing the prediction:
- Factor name
- Impact level (visual bar)
- Description of how it affects the case

#### Recommendations
Actionable advice based on the prediction:
- Strategy suggestions
- Areas to strengthen
- Risk mitigation approaches

#### Similar Cases
Shows historical cases with similar characteristics:
- Case number
- Similarity percentage
- Outcome

## Analytics

### Overview Statistics
- Total cases across all categories
- Average prediction confidence
- Accuracy rate
- Win rate percentages

### Charts

#### Outcome Distribution (Pie Chart)
- Visual breakdown of predicted outcomes
- Percentage of each outcome type

#### Cases by Type (Bar Chart)
- Number of cases in each category
- Identifies most common case types

#### Cases by Jurisdiction (Bar Chart)
- Distribution across different court levels
- Shows where most cases are filed

### Using Analytics
- Identify trends in your case portfolio
- Understand outcome patterns
- Make data-driven decisions
- Track prediction accuracy over time

## Settings

### Prediction Settings
- **Auto-predict on case creation**: Automatically run prediction when saving new case
- **Show confidence intervals**: Display detailed confidence ranges

### Data Management
- **Auto-save drafts**: Save work in progress automatically
- **Enable case history**: Track changes and versions

### Notifications
- **Prediction complete**: Alert when analysis finishes

## Export & Import

### Exporting Cases

#### Export Single Case
1. Open case detail page
2. Click export button (PDF, CSV, or JSON)
3. Choose save location
4. File is saved to your computer

#### Export Formats
- **PDF**: Formatted document for sharing
- **CSV**: Spreadsheet format for analysis
- **JSON**: Complete data for backup/migration

### Importing Cases
(Future feature)
- Import from CSV
- Import from JSON
- Bulk import functionality

## Best Practices

### Data Entry
- Use consistent case numbering schemes
- Be thorough in describing facts
- Include all relevant precedents
- Keep information up to date

### Using Predictions
- Don't rely solely on AI predictions
- Use as one tool in your analysis
- Consider all factors, not just prediction
- Update cases as new information emerges

### Organization
- Create cases promptly
- Review predictions regularly
- Export important cases for backup
- Use analytics to identify patterns

### Security
- Backup your database regularly
- Don't share sensitive case information
- Use secure storage for exports
- Be mindful of confidentiality

### Performance
- Keep case descriptions concise but complete
- Delete outdated or test cases
- Export and archive old cases
- Restart application periodically

## Keyboard Shortcuts

(Future feature)
- `Ctrl+N`: New case
- `Ctrl+S`: Save
- `Ctrl+F`: Search
- `Ctrl+E`: Export

## Tips & Tricks

1. **Quick Creation**: Keep a template document with common case details
2. **Batch Analysis**: Create multiple cases then run predictions on all
3. **Compare Cases**: Use similar cases feature to find comparable situations
4. **Track Accuracy**: Note actual outcomes to validate predictions
5. **Use Analytics**: Regular review helps identify trends

## Troubleshooting

### Prediction Fails
- Check all required fields are filled
- Ensure backend is running
- Restart application

### Can't Find Case
- Use search functionality
- Check filters are cleared
- Verify case was saved

### Export Issues
- Check file permissions
- Ensure destination folder exists
- Try different export format

## Getting Help

For additional assistance:
- Review the README.md file
- Check the troubleshooting section
- Review application logs
- Contact support

## Updates

The application will notify you of updates. Always update to the latest version for:
- New features
- Bug fixes
- Performance improvements
- Security patches
