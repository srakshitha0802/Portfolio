import urllib.request
response = urllib.request.urlopen('https://srakshitha0802.github.io/portfolio/')
html = response.read().decode('utf-8')
for line in html.split('\n'):
    if 'script' in line or 'link' in line:
        print(line.strip())
