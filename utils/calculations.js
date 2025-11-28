function calculateOverallMetrics(campaigns) {
  const totalImpressions = campaigns.reduce((sum, c) => sum + c.impressions, 0);
  const totalClicks = campaigns.reduce((sum, c) => sum + c.clicks, 0);
  const totalSpend = campaigns.reduce((sum, c) => sum + c.spend, 0);
  const totalRevenue = campaigns.reduce((sum, c) => sum + c.revenue, 0);
  
  const avgCTR = totalImpressions > 0 ? (totalClicks / totalImpressions) * 100 : 0;
  const totalROI = totalSpend > 0 ? totalRevenue / totalSpend : 0;

  return {
    totalImpressions,
    totalClicks,
    avgCTR,
    totalROI,
    impressionsChange: 12.5,
    clicksChange: 8.3,
    ctrChange: 5.2,
    roiChange: 15.7
  };
}