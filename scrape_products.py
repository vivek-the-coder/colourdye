import urllib.request

url = "https://colourtex.co.in/products/"
headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
}

req = urllib.request.Request(url, headers=headers)
try:
    with urllib.request.urlopen(req) as response:
        html = response.read().decode('utf-8')
        with open('products_page.html', 'w', encoding='utf-8') as f:
            f.write(html)
        print("Success")
except Exception as e:
    print("Error:", e)
