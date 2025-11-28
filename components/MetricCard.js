function MetricCard({ icon, label, value, change, color }) {
  try {
    const isPositive = change > 0;
    const colorMap = {
      blue: 'bg-blue-50 text-blue-600',
      purple: 'bg-purple-50 text-purple-600',
      green: 'bg-green-50 text-green-600',
      orange: 'bg-orange-50 text-orange-600'
    };

    return (
      <div className="metric-card" data-name="metric-card" data-file="components/MetricCard.js">
        <div className="flex items-start justify-between mb-4">
          <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${colorMap[color]}`}>
            <div className={`icon-${icon} text-xl`}></div>
          </div>
          <div className={`flex items-center gap-1 text-sm font-medium ${isPositive ? 'text-[var(--success-color)]' : 'text-[var(--danger-color)]'}`}>
            <div className={`icon-${isPositive ? 'trending-up' : 'trending-down'} text-base`}></div>
            <span>{Math.abs(change)}%</span>
          </div>
        </div>
        <p className="text-sm text-[var(--text-secondary)] mb-1">{label}</p>
        <p className="text-2xl font-bold text-[var(--text-primary)]">{value}</p>
      </div>
    );
  } catch (error) {
    console.error('MetricCard component error:', error);
    return null;
  }
}