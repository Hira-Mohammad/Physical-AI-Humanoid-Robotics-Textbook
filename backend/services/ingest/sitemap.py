import xml.etree.ElementTree as ET
from typing import List, Optional
import subprocess
import requests


from urllib.parse import urlparse, urlunparse

def fetch_sitemap(url: str, whitelist_pattern: Optional[str] = None) -> List[str]:
    """Fetches and parses a sitemap XML to extract URLs."""
    content = None
    try:
        response = requests.get(url, timeout=10)
        response.raise_for_status()
        content = response.content
    except Exception as e:
        print(f"Error fetching sitemap with requests: {e}. Trying curl fallback...")
        content = fetch_with_curl(url)

    if not content:
        print("Failed to fetch sitemap content.")
        return []

    try:
        root = ET.fromstring(content)
        parsed_sitemap_url = urlparse(url)
        base_netloc = parsed_sitemap_url.netloc
        base_scheme = parsed_sitemap_url.scheme

        urls = []
        for child in root.iter():
            if 'loc' in child.tag:
                if child.text:
                    loc = child.text.strip()
                    # Rewrite domain if it doesn't match sitemap's domain
                    # This handles Vercel preview deployments where sitemap has production URLs
                    parsed_loc = urlparse(loc)
                    if parsed_loc.netloc != base_netloc:
                        new_loc = parsed_loc._replace(netloc=base_netloc, scheme=base_scheme)
                        # Remove trailing slash if original didn't have it?
                        # Or just use urlunparse
                        loc = urlunparse(new_loc)

                    urls.append(loc)

        return filter_urls(urls, whitelist_pattern)
    except Exception as e:
        print(f"Error parsing sitemap: {e}")
        return []

def fetch_with_curl(url: str) -> Optional[bytes]:
    """Fetches URL content using curl as fallback."""
    try:
        # -L follows redirects, -s silent, -f fail on HTTP errors (404, 500)
        result = subprocess.run(
            ["curl", "-f", "-L", "-s", url],
            capture_output=True,
            text=False, # Return bytes
            check=True
        )
        return result.stdout
    except subprocess.CalledProcessError as e:
        print(f"Curl failed for {url}: {e}")
        return None
    except Exception as e:
        print(f"Error running curl: {e}")
        return None

def filter_urls(urls: List[str], whitelist_pattern: Optional[str] = None) -> List[str]:
    """Excludes generated pages like tags, authors, archives."""
    excluded_patterns = [
        "/tags/",
        "/authors/",
        "/blog/archive",
        "/search",
        "/blog/tags",  # Common docusaurus
        "/markdown-page" # Example of generated page
    ]

    filtered = []
    for url in urls:
        # Global exclusion
        if any(pattern in url for pattern in excluded_patterns):
            continue

        # Whitelist inclusion (if pattern provided)
        if whitelist_pattern and whitelist_pattern not in url:
            continue

        filtered.append(url)

    return filtered
