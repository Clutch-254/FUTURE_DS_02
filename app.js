class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Something went wrong</h1>
            <p className="text-gray-600 mb-4">We're sorry, but something unexpected happened.</p>
            <button onClick={() => window.location.reload()} className="btn-primary">
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  try {
    const [campaigns, setCampaigns] = React.useState(mockCampaigns);
    const [selectedPlatform, setSelectedPlatform] = React.useState('all');
    const [dateRange, setDateRange] = React.useState('7days');

    const filteredCampaigns = React.useMemo(() => {
      if (selectedPlatform === 'all') return campaigns;
      return campaigns.filter(c => c.platform.toLowerCase() === selectedPlatform);
    }, [campaigns, selectedPlatform]);

    const metrics = React.useMemo(() => 
      calculateOverallMetrics(filteredCampaigns), [filteredCampaigns]
    );

    return (
      <div className="min-h-screen bg-[#F0F2F5]" data-name="app" data-file="app.js">
        <Header />
        
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <PlatformFilter 
            selected={selectedPlatform} 
            onChange={setSelectedPlatform}
            dateRange={dateRange}
            onDateRangeChange={setDateRange}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <MetricCard
              icon="eye"
              label="Total Impressions"
              value={metrics.totalImpressions.toLocaleString()}
              change={metrics.impressionsChange}
              color="blue"
            />
            <MetricCard
              icon="mouse-pointer-click"
              label="Total Clicks"
              value={metrics.totalClicks.toLocaleString()}
              change={metrics.clicksChange}
              color="purple"
            />
            <MetricCard
              icon="percent"
              label="Avg CTR"
              value={`${metrics.avgCTR.toFixed(2)}%`}
              change={metrics.ctrChange}
              color="green"
            />
            <MetricCard
              icon="trending-up"
              label="Total ROI"
              value={`${metrics.totalROI.toFixed(1)}x`}
              change={metrics.roiChange}
              color="orange"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <PerformanceChart campaigns={filteredCampaigns} type="engagement" />
            <PerformanceChart campaigns={filteredCampaigns} type="roi" />
          </div>

          <CampaignTable campaigns={filteredCampaigns} />
        </main>
      </div>
    );
  } catch (error) {
    console.error('App component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);