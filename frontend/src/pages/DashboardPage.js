import React, { useState, useEffect } from 'react';
import axiosInstance from '../api/axios';
import LineChart from '../components/charts/LineChart';
import BarChart from '../components/charts/BarChart';
import CountrySelect from '../components/ui/CountrySelect';
import YearRangeSelect from '../components/ui/YearRangeSelect';
import ChartTypeSelector from '../components/ui/ChartTypeSelector';

const DashboardPage = () => {
  const [selectedCountries, setSelectedCountries] = useState(['USA', 'CHN']);
  const [startYear, setStartYear] = useState('2010');
  const [endYear, setEndYear] = useState('2020');
  const [gdpData, setGdpData] = useState(null);
  const [populationData, setPopulationData] = useState(null);
  const [gdpChartType, setGdpChartType] = useState('line');
  const [populationChartType, setPopulationChartType] = useState('line');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const params = {
        countries: selectedCountries.join(','),
        start_year: startYear,
        end_year: endYear,
      };

      const [gdpResponse, populationResponse] = await Promise.all([
        axiosInstance.get('/data/gdp/', { params }),
        axiosInstance.get('/data/population/', { params })
      ]);

      setGdpData(gdpResponse.data);
      setPopulationData(populationResponse.data);
    } catch (error) {
      console.error('Error fetching data:', error);
      setError('Failed to fetch data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCountriesChange = (countries) => {
    setSelectedCountries(countries);
  };

  const handleStartYearChange = (year) => {
    setStartYear(year);
  };

  const handleEndYearChange = (year) => {
    setEndYear(year);
  };

  const handleUpdateCharts = () => {
    fetchData();
  };

  const renderChart = (data, title, yAxisLabel, chartType) => {
    if (!data) {
      return (
        <div className="flex items-center justify-center h-64 glass rounded-xl">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-purple-400 to-blue-400 flex items-center justify-center">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <p className="text-dark-muted">No data loaded. Click "Update Charts" to load data.</p>
          </div>
        </div>
      );
    }

    if (chartType === 'bar') {
      return <BarChart data={data} title={title} yAxisLabel={yAxisLabel} />;
    } else {
      return <LineChart data={data} title={title} yAxisLabel={yAxisLabel} />;
    }
  };

  if (loading && !gdpData && !populationData) {
    return (
      <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
        {/* Background elements */}
        <div className="absolute top-10 left-10 w-72 h-72 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-30 floating"></div>
        <div className="absolute bottom-10 right-10 w-72 h-72 bg-gradient-to-r from-pink-400 to-yellow-400 rounded-full mix-blend-multiply filter blur-xl opacity-30 floating" style={{animationDelay: '2s'}}></div>
        
        <div className="text-center glass-card p-12">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full gradient-spin p-1">
            <div className="w-full h-full bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <svg className="w-8 h-8 text-dark-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
          </div>
          <h2 className="text-2xl font-bold text-dark-primary mb-2">Loading Dashboard</h2>
          <p className="text-dark-muted">Preparing your data visualization...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 floating"></div>
      <div className="absolute top-60 right-10 w-96 h-96 bg-gradient-to-r from-yellow-400 to-red-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 floating" style={{animationDelay: '3s'}}></div>
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-r from-green-400 to-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 floating" style={{animationDelay: '6s'}}></div>

      <div className="pt-32 pb-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="mb-12 text-center">
          <h1 className="text-5xl font-bold text-dark-primary mb-4 tracking-tight">
            Economic Data Hub
          </h1>
          <p className="text-xl text-dark-secondary max-w-2xl mx-auto">
            Visualize economic and demographic data from the World Bank API with beautiful, interactive charts
          </p>
        </div>

        {error && (
          <div className="mb-8 glass-card p-6 error-card">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-6 w-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-lg font-semibold text-red-800">Something went wrong</h3>
                <p className="mt-1 text-red-700">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Controls */}
        <div className="glass-card p-8 mb-12 smooth-bounce">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div>
              <label className="block text-dark-primary text-sm font-semibold mb-3">
                📍 Select Countries
              </label>
              <div className="glass rounded-xl p-1">
                <CountrySelect
                  selectedCountries={selectedCountries}
                  onCountriesChange={handleCountriesChange}
                />
              </div>
            </div>
            
            <div>
              <label className="block text-dark-primary text-sm font-semibold mb-3">
                📅 Year Range
              </label>
              <div className="glass rounded-xl p-1">
                <YearRangeSelect
                  startYear={startYear}
                  endYear={endYear}
                  onStartYearChange={handleStartYearChange}
                  onEndYearChange={handleEndYearChange}
                />
              </div>
            </div>

            <div className="flex items-end">
              <button
                onClick={handleUpdateCharts}
                disabled={loading || selectedCountries.length === 0}
                className={`w-full px-8 py-4 rounded-xl text-white font-semibold relative overflow-hidden group transition-all duration-300 ${
                  loading || selectedCountries.length === 0
                    ? 'opacity-50 cursor-not-allowed'
                    : 'hover:shadow-2xl hover:-translate-y-2'
                }`}
                style={{
                  background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-cyan-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative flex items-center justify-center">
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-3"></div>
                      Updating Charts...
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                      </svg>
                      Update Charts
                    </>
                  )}
                </div>
              </button>
            </div>
          </div>

          {selectedCountries.length === 0 && (
            <div className="mt-6 glass p-4 warning-card rounded-lg">
              <div className="flex">
                <svg className="w-5 h-5 text-yellow-600 mr-3 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L4.232 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
                <p className="text-yellow-800 font-medium">
                  Please select at least one country to display data.
                </p>
              </div>
            </div>
          )}

          <div className="mt-6 glass p-4 rounded-lg">
            <p className="text-dark-muted text-sm flex items-start">
              <svg className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Select your countries and year range, then click "Update Charts" to load data. 
              Charts will not reload automatically when you change selections.
            </p>
          </div>
        </div>

        {/* GDP Chart */}
        <div className="glass-card p-8 mb-12 smooth-bounce">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-dark-primary mb-3 flex items-center">
                💰 GDP per Capita
                <span className="ml-3 text-sm font-normal text-dark-muted bg-white/20 px-3 py-1 rounded-full">
                  Current US$
                </span>
              </h2>
              <p className="text-dark-secondary">
                Compare GDP per capita across selected countries over time
              </p>
            </div>
            <div className="mt-4 sm:mt-0">
              <ChartTypeSelector
                selectedType={gdpChartType}
                onTypeChange={setGdpChartType}
              />
            </div>
          </div>
          
          <div className="relative">
            {loading && (
              <div className="absolute inset-0 glass flex items-center justify-center z-10 rounded-xl">
                <div className="flex items-center text-dark-primary">
                  <div className="w-8 h-8 border-2 border-blue-500/30 border-t-blue-500 rounded-full animate-spin mr-4"></div>
                  <span className="font-medium">Loading GDP data...</span>
                </div>
              </div>
            )}
            {renderChart(
              gdpData,
              'GDP per Capita Over Time',
              'GDP per Capita (USD)',
              gdpChartType
            )}
          </div>
        </div>

        {/* Population Chart */}
        <div className="glass-card p-8 smooth-bounce">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-dark-primary mb-3 flex items-center">
                👥 Total Population
                <span className="ml-3 text-sm font-normal text-dark-muted bg-white/20 px-3 py-1 rounded-full">
                  People
                </span>
              </h2>
              <p className="text-dark-secondary">
                Compare population trends across selected countries over time
              </p>
            </div>
            <div className="mt-4 sm:mt-0">
              <ChartTypeSelector
                selectedType={populationChartType}
                onTypeChange={setPopulationChartType}
              />
            </div>
          </div>
          
          <div className="relative">
            {loading && (
              <div className="absolute inset-0 glass flex items-center justify-center z-10 rounded-xl">
                <div className="flex items-center text-dark-primary">
                  <div className="w-8 h-8 border-2 border-blue-500/30 border-t-blue-500 rounded-full animate-spin mr-4"></div>
                  <span className="font-medium">Loading population data...</span>
                </div>
              </div>
            )}
            {renderChart(
              populationData,
              'Population Over Time',
              'Total Population',
              populationChartType
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;