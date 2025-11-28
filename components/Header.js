function Header() {
  try {
    return (
      <header className="bg-white border-b border-[var(--border-color)] sticky top-0 z-50" data-name="header" data-file="components/Header.js">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[var(--secondary-color)] flex items-center justify-center">
                <div className="icon-chart-bar text-xl text-[var(--primary-color)]"></div>
              </div>
              <div>
                <h1 className="text-xl font-bold text-[var(--text-primary)]">Campaign Tracker</h1>
                <p className="text-sm text-[var(--text-secondary)]">Social Media Performance Analytics</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <button className="btn-secondary">
                <div className="flex items-center gap-2">
                  <div className="icon-download text-base"></div>
                  <span className="hidden sm:inline">Export</span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </header>
    );
  } catch (error) {
    console.error('Header component error:', error);
    return null;
  }
}