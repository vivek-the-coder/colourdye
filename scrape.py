import urllib.request
import re
import json

urls = [
    "https://colourtex.co.in/",
    "https://colourtex.co.in/about-us/",
    "https://colourtex.co.in/products/",
    "https://colourtex.co.in/technical-service/",
    "https://colourtex.co.in/research-development/",
    "https://colourtex.co.in/sustainability/",
    "https://colourtex.co.in/sales-network/",
    "https://colourtex.co.in/news-updates/",
    "https://colourtex.co.in/career-apply-now/",
    "https://colourtex.co.in/contact-us/"
]

headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8',
}

results = {}

for url in urls:
    try:
        req = urllib.request.Request(url, headers=headers)
        with urllib.request.urlopen(req) as response:
            html = response.read().decode('utf-8')
            
            # Extract basic text (simplified)
            body_match = re.search(r'<body[^>]*>(.*?)</body>', html, re.IGNORECASE | re.DOTALL)
            body = body_match.group(1) if body_match else html
            
            # Clean scripts and tags
            body = re.sub(r'<script.*?</script>', '', body, flags=re.IGNORECASE | re.DOTALL)
            body = re.sub(r'<style.*?</style>', '', body, flags=re.IGNORECASE | re.DOTALL)
            
            # Extract images
            images = []
            for img_match in re.finditer(r'<img[^>]+src=["\']([^"\']+)["\']', html, re.IGNORECASE):
                src = img_match.group(1)
                if src and not src.startswith('data:'):
                    if src.startswith('/'):
                        src = 'https://colourtex.co.in' + src
                    images.append(src)
            
            # Extract text blocks
            texts = re.sub(r'<[^>]+>', ' ', body)
            texts = re.sub(r'\s+', ' ', texts).strip()
            
            # take chunks
            content_chunks = [t.strip() for t in texts.split('  ') if len(t.strip()) > 20]
            
            results[url] = {
                'images': list(set(images)),
                'text_sample': texts[:1000] # just getting an idea of content
            }
            print(f"Scraped {url}: {len(images)} images")
    except Exception as e:
        print(f"Error scraping {url}: {e}")

with open('scraped_data.json', 'w', encoding='utf-8') as f:
    json.dump(results, f, indent=2)

print("Done writing to scraped_data.json")
