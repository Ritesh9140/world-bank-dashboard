from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework import status
import requests
import logging
import json

# Set up logging
logger = logging.getLogger(__name__)

# World Bank API base URL
WORLD_BANK_API_BASE = "https://api.worldbank.org/v2/country"

class WorldBankDataView(APIView):
    """Base view for World Bank data endpoints"""
    permission_classes = [IsAuthenticated]
    
    # World Bank country code mapping (to 2-letter ISO codes)
    COUNTRY_CODE_MAPPING = {
        'USA': 'US',
        'CHN': 'CN', 
        'GBR': 'GB',
        'DEU': 'DE',
        'FRA': 'FR',
        'JPN': 'JP',
        'CAN': 'CA',
        'AUS': 'AU',
        'IND': 'IN',
        'BRA': 'BR',
        'RUS': 'RU',
        'MEX': 'MX',
        'ITA': 'IT',
        'ESP': 'ES',
        'KOR': 'KR',
        'IDN': 'ID',
        'TUR': 'TR',
        'SAU': 'SA',
        'NLD': 'NL',
        'CHE': 'CH'
    }
    
    # Reverse mapping for response processing
    WB_TO_ORIGINAL = {v: k for k, v in COUNTRY_CODE_MAPPING.items()}
    
    def get_world_bank_data(self, countries, indicator, start_year, end_year):
        """Fetch data from World Bank API"""
        try:
            # Convert to World Bank country codes (2-letter)
            wb_countries = []
            for country in countries:
                wb_code = self.COUNTRY_CODE_MAPPING.get(country.upper(), country.upper())
                wb_countries.append(wb_code)
            
            logger.info(f"Fetching data for countries: {countries} -> {wb_countries}, indicator: {indicator}, years: {start_year}-{end_year}")
            
            # Use semicolon separator for multiple countries
            country_codes = ";".join(wb_countries)
            url = f"{WORLD_BANK_API_BASE}/{country_codes}/indicator/{indicator}"
            
            params = {
                'date': f"{start_year}:{end_year}",
                'format': 'json',
                'per_page': 1000
            }
            
            response = requests.get(url, params=params, timeout=30)
            
            if response.status_code != 200:
                logger.error(f"World Bank API returned status code: {response.status_code}")
                return None
                
            try:
                data = response.json()
            except json.JSONDecodeError as e:
                return None
            
            # Check for error messages
            if isinstance(data, list) and len(data) > 0:
                first_item = data[0]
                if isinstance(first_item, dict) and 'message' in first_item:
                    logger.error(f"World Bank API error: {first_item['message']}")
                    return None
            
            # Handle successful response
            if isinstance(data, list) and len(data) >= 2:
                actual_data = data[1]
                return actual_data
            else:
                return []
            
        except requests.exceptions.Timeout:
            logger.error("Request to World Bank API timed out")
            return None
        except requests.exceptions.RequestException as e:
            logger.error(f"Request to World Bank API failed: {str(e)}")
            return None
        except Exception as e:
            logger.error(f"Unexpected error fetching World Bank data: {str(e)}")
            return None
    
    def transform_for_chart_js(self, raw_data, countries, indicator_name):
        """Transform World Bank data into Chart.js format"""
        try:
            if not raw_data or len(raw_data) == 0:
                return self.get_empty_chart_data(countries, indicator_name)
            
            # Group data by country
            country_data = {}
            years_set = set()
            
            for item in raw_data:
                if item and item.get('value') is not None:
                    try:
                        country_info = item.get('country', {})
                        if isinstance(country_info, dict):
                            wb_country_code = country_info.get('id')
                            original_country_code = self.WB_TO_ORIGINAL.get(wb_country_code, wb_country_code)
                        else:
                            continue
                            
                        year = int(item.get('date'))
                        value = float(item.get('value'))
                        
                        if original_country_code and year and value is not None:
                            if original_country_code not in country_data:
                                country_data[original_country_code] = {}
                            
                            country_data[original_country_code][year] = value
                            years_set.add(year)
                            
                    except (ValueError, TypeError):
                        continue
            
            # Sort years
            years = sorted(list(years_set))
            
            if not years:
                return self.get_empty_chart_data(countries, indicator_name)
            
            # Generate distinct colors for each country
            colors = [
                'rgba(255, 99, 132, 0.8)',
                'rgba(54, 162, 235, 0.8)',
                'rgba(255, 205, 86, 0.8)',
                'rgba(75, 192, 192, 0.8)',
                'rgba(153, 102, 255, 0.8)',
                'rgba(255, 159, 64, 0.8)',
                'rgba(201, 203, 207, 0.8)',
                'rgba(255, 99, 255, 0.8)',
            ]
            
            # Border colors
            border_colors = [
                'rgba(255, 99, 132, 1)',
                'rgba(54, 162, 235, 1)',
                'rgba(255, 205, 86, 1)',
                'rgba(75, 192, 192, 1)',
                'rgba(153, 102, 255, 1)',
                'rgba(255, 159, 64, 1)',
                'rgba(201, 203, 207, 1)',
                'rgba(255, 99, 255, 1)',
            ]
            
            # Country name mapping
            country_names = {
                'USA': 'United States',
                'CHN': 'China',
                'GBR': 'United Kingdom', 
                'DEU': 'Germany',
                'FRA': 'France',
                'JPN': 'Japan',
                'CAN': 'Canada',
                'AUS': 'Australia',
                'IND': 'India',
                'BRA': 'Brazil',
                'RUS': 'Russia',
                'MEX': 'Mexico',
                'ITA': 'Italy',
                'ESP': 'Spain',
                'KOR': 'South Korea',
                'IDN': 'Indonesia',
                'TUR': 'Turkey',
                'SAU': 'Saudi Arabia',
                'NLD': 'Netherlands',
                'CHE': 'Switzerland'
            }
            
            datasets = []
            for i, country_code in enumerate(countries):
                country_name = country_names.get(country_code, country_code)
                data_points = []
                
                for year in years:
                    value = country_data.get(country_code, {}).get(year, None)
                    data_points.append(value)
                
                datasets.append({
                    'label': country_name,
                    'data': data_points,
                    'backgroundColor': colors[i % len(colors)],
                    'borderColor': border_colors[i % len(border_colors)],
                    'borderWidth': 1,
                    'tension': 0.1,
                    'fill': False,
                })
            
            result = {
                'labels': [str(year) for year in years],
                'datasets': datasets
            }
            
            return result
            
        except Exception as e:
            logger.error(f"Error transforming data: {str(e)}")
            return self.get_empty_chart_data(countries, indicator_name)
    
    def get_empty_chart_data(self, countries, indicator_name):
        """Return empty chart data structure"""
        return {
            'labels': [],
            'datasets': []
        }

class GDPDataView(WorldBankDataView):
    """View for GDP per capita data"""
    
    def get(self, request):
        try:
            countries = request.GET.get('countries', 'USA,CHN').split(',')
            start_year = request.GET.get('start_year', '2010')
            end_year = request.GET.get('end_year', '2020')
            
            indicator = 'NY.GDP.PCAP.CD'
            raw_data = self.get_world_bank_data(countries, indicator, start_year, end_year)
            
            if raw_data is None:
                return Response(
                    {'error': 'Failed to fetch data from World Bank API'}, 
                    status=status.HTTP_500_INTERNAL_SERVER_ERROR
                )
            
            chart_data = self.transform_for_chart_js(raw_data, countries, 'GDP per Capita (USD)')
            return Response(chart_data)
            
        except Exception as e:
            logger.error(f"Error in GDP data view: {str(e)}")
            return Response(
                {'error': f'Internal server error: {str(e)}'}, 
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )

class PopulationDataView(WorldBankDataView):
    """View for population data"""
    
    def get(self, request):
        try:
            countries = request.GET.get('countries', 'USA,CHN').split(',')
            start_year = request.GET.get('start_year', '2010')
            end_year = request.GET.get('end_year', '2020')
            
            indicator = 'SP.POP.TOTL'
            raw_data = self.get_world_bank_data(countries, indicator, start_year, end_year)
            
            if raw_data is None:
                return Response(
                    {'error': 'Failed to fetch data from World Bank API'}, 
                    status=status.HTTP_500_INTERNAL_SERVER_ERROR
                )
            
            chart_data = self.transform_for_chart_js(raw_data, countries, 'Total Population')
            return Response(chart_data)
            
        except Exception as e:
            logger.error(f"Error in Population data view: {str(e)}")
            return Response(
                {'error': f'Internal server error: {str(e)}'}, 
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )