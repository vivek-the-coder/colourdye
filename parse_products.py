from bs4 import BeautifulSoup
import json

with open("products_page.html", "r", encoding="utf-8") as f:
    html = f.read()

soup = BeautifulSoup(html, 'html.parser')
products = []

# Looking at standard WordPress/Elementor or custom site structures
# For colourtex, often products are listed in accordions, tabs, or lists
# Let's extract all headings and their subsequent lists

for heading in soup.find_all(['h2', 'h3', 'h4']):
    cat_name = heading.get_text(strip=True)
    if not cat_name:
        continue
    
    # Try to find a list following this heading
    next_node = heading.find_next_sibling()
    items = []
    while next_node and next_node.name not in ['h2', 'h3', 'h4', 'div']:
        if next_node.name in ['ul', 'ol']:
            for li in next_node.find_all('li'):
                items.append(li.get_text(strip=True))
        next_node = next_node.find_next_sibling()
    
    if items:
        products.append({"category": cat_name, "items": items})

print(json.dumps(products, indent=2))
