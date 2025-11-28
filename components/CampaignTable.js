function CampaignTable({ campaigns }) {
  try {
    const getPlatformBadge = (platform) => {
      const badges = {
        Facebook: 'bg-blue-100 text-blue-700',
        Instagram: 'bg-pink-100 text-pink-700'
      };
      return badges[platform] || 'bg-gray-100 text-gray-700';
    };

    return (
      <div className="chart-container" data-name="campaign-table" data-file="components/CampaignTable.js">
        <h3 className="text-lg font-bold text-[var(--text-primary)] mb-4">Campaign Details</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[var(--border-color)]">
                <th className="text-left py-3 px-4 text-sm font-semibold text-[var(--text-secondary)]">Campaign</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-[var(--text-secondary)]">Platform</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-[var(--text-secondary)]">Impressions</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-[var(--text-secondary)]">Clicks</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-[var(--text-secondary)]">CTR</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-[var(--text-secondary)]">Spend</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-[var(--text-secondary)]">Revenue</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-[var(--text-secondary)]">ROI</th>
              </tr>
            </thead>
            <tbody>
              {campaigns.map((campaign, index) => (
                <tr key={index} className="border-b border-[var(--border-color)] hover:bg-gray-50 transition-colors">
                  <td className="py-3 px-4 font-medium text-[var(--text-primary)]">{campaign.name}</td>
                  <td className="py-3 px-4">
                    <span className={`platform-badge ${getPlatformBadge(campaign.platform)}`}>
                      {campaign.platform}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right text-[var(--text-primary)]">{campaign.impressions.toLocaleString()}</td>
                  <td className="py-3 px-4 text-right text-[var(--text-primary)]">{campaign.clicks.toLocaleString()}</td>
                  <td className="py-3 px-4 text-right text-[var(--text-primary)]">{campaign.ctr.toFixed(2)}%</td>
                  <td className="py-3 px-4 text-right text-[var(--text-primary)]">${campaign.spend.toLocaleString()}</td>
                  <td className="py-3 px-4 text-right text-[var(--text-primary)]">${campaign.revenue.toLocaleString()}</td>
                  <td className="py-3 px-4 text-right">
                    <span className={`font-semibold ${campaign.roi > 2 ? 'text-[var(--success-color)]' : campaign.roi > 1 ? 'text-[var(--warning-color)]' : 'text-[var(--danger-color)]'}`}>
                      {campaign.roi.toFixed(2)}x
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  } catch (error) {
    console.error('CampaignTable component error:', error);
    return null;
  }
}