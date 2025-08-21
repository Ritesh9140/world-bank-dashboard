import requests
import json

def test_fixed_worldbank_api():
    """Test with the corrected format"""
    
    print("=== Testing Fixed World Bank API Call ===")
    
    # Test GDP data with semicolon separator
    url = "https://api.worldbank.org/v2/country/US;CN/indicator/NY.GDP.PCAP.CD"
    params = {
        'date': '2010:2020',
        'format': 'json',
        'per_page': 1000
    }
    
    print(f"URL: {url}")
    print(f"Parameters: {params}")
    
    try:
        response = requests.get(url, params=params, timeout=30)
        print(f"Status Code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            print(f"Response Type: {type(data)}")
            print(f"Response Length: {len(data) if data else 'None'}")
            
            if isinstance(data, list) and len(data) >= 2:
                actual_data = data[1]
                print(f"Data array length: {len(actual_data) if actual_data else 'None'}")
                
                if actual_data:
                    # Count data points per country
                    countries = {}
                    years = set()
                    for item in actual_data:
                        if item and 'country' in item and 'date' in item:
                            country_id = item['country']['id']
                            year = item['date']
                            countries[country_id] = countries.get(country_id, 0) + 1
                            years.add(year)
                    
                    print(f"Countries found: {countries}")
                    print(f"Years covered: {sorted(years)}")
                    print(f"Sample data points:")
                    for i, item in enumerate(actual_data[:3]):
                        country = item['country']['value']
                        year = item['date']
                        value = item['value']
                        print(f"  {country} ({year}): {value}")
            else:
                print(f"Unexpected response: {json.dumps(data, indent=2)[:500]}...")
        else:
            print(f"Error Response: {response.text}")
            
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    test_fixed_worldbank_api()