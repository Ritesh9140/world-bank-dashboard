import requests
import json

def test_single_country():
    """Test with a single country first"""
    print("=== Testing Single Country (US) ===")
    url = "https://api.worldbank.org/v2/country/US/indicator/NY.GDP.PCAP.CD"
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
            print(f"Response: {json.dumps(data, indent=2)[:500]}...")
        else:
            print(f"Error: {response.text}")
            
    except Exception as e:
        print(f"Exception: {e}")

def test_different_date_formats():
    """Test different date formats"""
    print("\n=== Testing Different Date Formats ===")
    
    formats_to_test = [
        '2010:2020',
        '2020',  # Single year
        '2019;2020',  # Semicolon separator
    ]
    
    for date_format in formats_to_test:
        print(f"\nTesting date format: {date_format}")
        url = "https://api.worldbank.org/v2/country/US/indicator/NY.GDP.PCAP.CD"
        params = {
            'date': date_format,
            'format': 'json',
            'per_page': 10
        }
        
        try:
            response = requests.get(url, params=params, timeout=30)
            print(f"  Status: {response.status_code}")
            
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list) and len(data) >= 2 and data[1]:
                    print(f"  Success! Got {len(data[1])} data points")
                    if data[1]:
                        print(f"  Sample: {data[1][0]}")
                elif isinstance(data, list) and len(data) == 1 and 'message' in data[0]:
                    print(f"  Error: {data[0]['message']}")
                else:
                    print(f"  Unexpected response: {json.dumps(data, indent=2)[:200]}...")
            else:
                print(f"  HTTP Error: {response.text[:200]}...")
                
        except Exception as e:
            print(f"  Exception: {e}")

def test_different_indicators():
    """Test different indicators"""
    print("\n=== Testing Different Indicators ===")
    
    indicators = [
        ('NY.GDP.PCAP.CD', 'GDP per capita (current US$)'),
        ('SP.POP.TOTL', 'Population, total'),
        ('NY.GDP.MKTP.CD', 'GDP (current US$)'),
    ]
    
    for indicator, description in indicators:
        print(f"\nTesting indicator: {indicator} ({description})")
        url = f"https://api.worldbank.org/v2/country/US/indicator/{indicator}"
        params = {
            'date': '2020',  # Single recent year
            'format': 'json',
            'per_page': 10
        }
        
        try:
            response = requests.get(url, params=params, timeout=30)
            print(f"  Status: {response.status_code}")
            
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list) and len(data) >= 2 and data[1]:
                    print(f"  Success! Got {len(data[1])} data points")
                    if data[1]:
                        print(f"  Sample: {data[1][0]}")
                elif isinstance(data, list) and len(data) == 1 and 'message' in data[0]:
                    print(f"  Error: {data[0]['message']}")
                else:
                    print(f"  Response: {json.dumps(data, indent=2)[:200]}...")
            else:
                print(f"  HTTP Error: {response.text[:200]}...")
                
        except Exception as e:
            print(f"  Exception: {e}")

def test_multiple_countries():
    """Test multiple countries with working parameters"""
    print("\n=== Testing Multiple Countries ===")
    
    country_combinations = [
        'US,CN',
        'US;CN', 
        'USA,CHN',  # 3-letter codes
    ]
    
    for countries in country_combinations:
        print(f"\nTesting countries: {countries}")
        url = f"https://api.worldbank.org/v2/country/{countries}/indicator/NY.GDP.PCAP.CD"
        params = {
            'date': '2020',
            'format': 'json',
            'per_page': 10
        }
        
        try:
            response = requests.get(url, params=params, timeout=30)
            print(f"  Status: {response.status_code}")
            
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list) and len(data) >= 2 and data[1]:
                    print(f"  Success! Got {len(data[1])} data points")
                    countries_found = set()
                    for item in data[1][:3]:  # Show first 3 items
                        if item and 'country' in item:
                            country_id = item['country']['id']
                            countries_found.add(country_id)
                            print(f"  Sample: {item}")
                    print(f"  Countries in response: {countries_found}")
                elif isinstance(data, list) and len(data) == 1 and 'message' in data[0]:
                    print(f"  Error: {data[0]['message']}")
                else:
                    print(f"  Response: {json.dumps(data, indent=2)[:200]}...")
            else:
                print(f"  HTTP Error: {response.text[:200]}...")
                
        except Exception as e:
            print(f"  Exception: {e}")

def test_basic_api_call():
    """Test the most basic API call"""
    print("\n=== Testing Basic API Structure ===")
    
    # Just get countries list
    url = "https://api.worldbank.org/v2/country"
    params = {
        'format': 'json',
        'per_page': 5
    }
    
    try:
        response = requests.get(url, params=params, timeout=30)
        print(f"Countries API Status: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            print(f"Countries Response Length: {len(data)}")
            if len(data) >= 2:
                print("Sample countries:")
                for country in data[1][:3]:
                    print(f"  {country['id']}: {country['name']}")
    except Exception as e:
        print(f"Countries API Exception: {e}")

if __name__ == "__main__":
    test_basic_api_call()
    test_single_country()
    test_different_date_formats()
    test_different_indicators()
    test_multiple_countries()