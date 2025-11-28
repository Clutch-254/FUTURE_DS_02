function PlatformFilter({ selected, onChange, dateRange, onDateRangeChange }) {
  try {
    const platforms = [
      { id: 'all', label: 'All Platforms', icon: 'layout-grid' },
      { id: 'facebook', label: 'Facebook', icon: 'facebook' },
      { id: 'instagram', label: 'instagram' }
    ];

    const dateRanges = [
      { id: '7days', label: 'Last 7 Days' },
      { id: '30days', label: 'Last 30 Days' },
      { id: '90days', label: 'Last 90 Days' }
    ];

    return (
      <div className="bg-white rounded-xl p-4 mb-6 border border-[var(--border-color)]" data-name="platform-filter" data-file="components/PlatformFilter.js">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {platforms.map(platform => (
              <button
                key={platform.id}
                onClick={() => onChange(platform.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                  selected === platform.id
                    ? 'bg-[var(--primary-color)] text-white'
                    : 'bg-gray-50 text-[var(--text-primary)] hover:bg-gray-100'
                }`}
              >
                <div className={`icon-${platform.icon} text-base`}></div>
                <span>{platform.label}</span>
              </button>
            ))}
          </div>
          
          <select 
            value={dateRange}
            onChange={(e) => onDateRangeChange(e.target.value)}
            className="px-4 py-2 rounded-lg border border-[var(--border-color)] bg-white text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
          >
            {dateRanges.map(range => (
              <option key={range.id} value={range.id}>{range.label}</option>
            ))}
          </select>
        </div>
      </div>
    );
  } catch (error) {
    console.error('PlatformFilter component error:', error);
    return null;
  }
}