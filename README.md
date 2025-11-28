# Social Media Campaign Performance Tracker
    2 
    3 This project is an interactive dashboard for tracking and analyzing the performance of social media advertising
      campaigns (e.g., Facebook, Instagram). It provides key metrics, performance trends, and campaign details to help
      optimize marketing efforts.
    4 
    5 ## Features
    6 
    7 -   **Campaign Overview**: Displays key performance indicators (KPIs) such as Total Impressions, Total Clicks,
      Average Click-Through Rate (CTR), and Total Return on Investment (ROI).
    8 -   **Platform Filtering**: Filter campaign data by platform (all, Facebook, Instagram) to analyze performance
      across different channels.
    9 -   **Date Range Selection**: Adjust the displayed data using various date range options.
   10 -   **Performance Charts**: Visualizes campaign engagement (impressions, clicks) and ROI trends over time.
   11 -   **Campaign Table**: Detailed table listing individual campaigns with their respective metrics.
   12 
   13 ## Technologies Used
   14 
   15 -   **React**: For building the user interface.
   16 -   **Tailwind CSS**: For styling the application.
   17 -   **Chart.js**: For creating the interactive charts.
   18 -   **Lucide Icons**: For the icons used in the dashboard.
   19 
   20 ## How to Run
   21 
   22 To run this project, you need a local web server. You can use any simple server, like Python's built-in HTTP
      server.
   23 
   24 1.  **Navigate to the project directory**:
      cd FUTURE_DS_02

   1 
   2 2.  **Start a local web server**:
   3     If you have Python 3, you can run:
      python -m http.server
   1     If you have Python 2, you can run:
      python -m SimpleHTTPServer

   1 
   2 3.  **Open the dashboard in your browser**:
   3     Navigate to `http://localhost:8000` (or the address provided by your web server) in your web browser.
   4 
   5 ## File Structure
  .
  ├── app.js                  # Main React application component
  ├── components/             # Directory for React components
  │   ├── CampaignTable.js    # Table for displaying campaign data
  │   ├── Header.js           # Dashboard header
  │   ├── Icon.js             # Icon component
  │   ├── MetricCard.js       # Card for displaying a single metric
  │   ├── PerformanceChart.js # Chart for campaign performance
  │   └── PlatformFilter.js   # Component for filtering campaigns
  ├── index.html              # Main HTML file
  ├── trickle/                # Additional project files
  └── utils/                  # Directory for utility functions
      ├── calculations.js     # Functions for calculating metrics
      └── mockData.js         # Generates mock data for the dashboard

   
