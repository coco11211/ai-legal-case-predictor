# Installation Guide

## System Requirements

### Minimum Requirements
- **OS**: Windows 11 (64-bit)
- **Processor**: Intel Core i3 or AMD equivalent
- **RAM**: 4 GB
- **Storage**: 500 MB available space
- **Display**: 1280x720 resolution

### Recommended Requirements
- **OS**: Windows 11 (64-bit)
- **Processor**: Intel Core i5 or AMD equivalent
- **RAM**: 8 GB or more
- **Storage**: 1 GB available space
- **Display**: 1920x1080 resolution or higher

## Installation Methods

### Method 1: Install from Installer (Recommended)

1. Download the latest installer:
   - File: `AI-Legal-Case-Predictor-1.0.0-Setup.exe`

2. Run the installer:
   - Double-click the downloaded file
   - Follow the installation wizard
   - Choose installation directory (default: `C:\Program Files\AI Legal Case Predictor`)
   - Select whether to create desktop shortcut
   - Click "Install"

3. Launch the application:
   - Use the desktop shortcut, or
   - Find it in Start Menu under "AI Legal Case Predictor"

### Method 2: Build from Source

#### Prerequisites
- Node.js 18 or higher ([Download](https://nodejs.org/))
- Python 3.9 or higher ([Download](https://www.python.org/))
- Git ([Download](https://git-scm.com/))

#### Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai-legal-case-predictor
   ```

2. **Install frontend dependencies**
   ```bash
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd backend
   python -m venv venv
   venv\Scripts\activate
   pip install -r requirements.txt
   cd ..
   ```

4. **Build the application**
   ```bash
   npm run build
   ```

5. **Package for Windows**
   ```bash
   npm run package
   ```

6. **Install the generated package**
   - Find the installer in the `release` folder
   - Run the installer

## First Launch

1. **Launch the application**
   - The app will initialize the database on first launch
   - The backend server will start automatically
   - The main window will open after a few seconds

2. **Verify installation**
   - You should see the Dashboard page
   - Check that all menu items are accessible
   - Try creating a test case

## Troubleshooting

### Application won't start
- Check if port 8000 is available (backend port)
- Check antivirus settings - add exception if needed
- Run as Administrator if you see permission errors

### Backend connection errors
- Ensure Python is installed and in PATH
- Check if backend dependencies are installed
- Look at logs in `%APPDATA%\ai-legal-case-predictor\logs`

### Database errors
- Delete `legal_cases.db` to reset database
- Ensure write permissions in application directory

### Performance issues
- Close other applications to free up RAM
- Check if running on integrated graphics
- Update graphics drivers

## Uninstallation

### Using Windows Settings
1. Open Windows Settings
2. Go to Apps > Installed apps
3. Find "AI Legal Case Predictor"
4. Click the three dots and select "Uninstall"

### Using Control Panel
1. Open Control Panel
2. Go to Programs > Uninstall a program
3. Select "AI Legal Case Predictor"
4. Click "Uninstall"

## Data Backup

Before uninstalling, you may want to backup your data:

1. **Database backup**
   - Location: Application directory or `%APPDATA%\ai-legal-case-predictor`
   - File: `legal_cases.db`
   - Copy this file to a safe location

2. **Export all cases**
   - Use the export functionality in the app
   - Export to JSON for complete data preservation

## Updates

The application will notify you when updates are available. To update:

1. Download the latest installer
2. Run the installer (it will update the existing installation)
3. Your data will be preserved

## Support

For installation issues:
- Check the troubleshooting section above
- Review logs in the application directory
- Contact support with error details
