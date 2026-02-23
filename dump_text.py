from bs4 import BeautifulSoup

with open("products_page.html", "r", encoding="utf-8") as f:
    html = f.read()

soup = BeautifulSoup(html, 'html.parser')

with open("text_dump.txt", "w", encoding="utf-8") as out:
    for t in soup.stripped_strings:
        if len(t) > 3:
            out.write(t + "\n")
