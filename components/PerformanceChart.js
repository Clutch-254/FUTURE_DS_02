const ChartJS = window.Chart;

function PerformanceChart({ campaigns, type }) {
  const chartRef = React.useRef(null);
  const chartInstance = React.useRef(null);

  React.useEffect(() => {
    if (!chartRef.current) return;

    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    const ctx = chartRef.current.getContext('2d');
    
    const chartConfig = type === 'engagement' ? {
      labels: campaigns.map(c => c.name),
      datasets: [{
        label: 'Clicks',
        data: campaigns.map(c => c.clicks),
        backgroundColor: 'rgba(24, 119, 242, 0.8)',
        borderRadius: 8
      }]
    } : {
      labels: campaigns.map(c => c.name),
      datasets: [{
        label: 'ROI',
        data: campaigns.map(c => c.roi),
        backgroundColor: 'rgba(225, 48, 108, 0.8)',
        borderRadius: 8
      }]
    };

    chartInstance.current = new ChartJS(ctx, {
      type: 'bar',
      data: chartConfig,
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false }
        },
        scales: {
          y: { beginAtZero: true }
        }
      }
    });

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [campaigns, type]);

  try {
    return (
      <div className="chart-container" data-name="performance-chart" data-file="components/PerformanceChart.js">
        <h3 className="text-lg font-bold text-[var(--text-primary)] mb-4">
          {type === 'engagement' ? 'Campaign Engagement' : 'Campaign ROI'}
        </h3>
        <div style={{ height: '300px' }}>
          <canvas ref={chartRef}></canvas>
        </div>
      </div>
    );
  } catch (error) {
    console.error('PerformanceChart component error:', error);
    return null;
  }
}