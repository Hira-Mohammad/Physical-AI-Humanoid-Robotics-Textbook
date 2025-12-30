from typing import Optional

import trafilatura
import json
from services.ingest.sitemap import fetch_with_curl


def extract_content(url: str) -> Optional[dict]:
    SITEMAP_URL = "https://physical-ai-hira.vercel.app/sitemap.xml"
    """Downloads and extracts main text content and metadata from a URL."""
    try:
        downloaded = trafilatura.fetch_url(url)

        # Fallback to curl if trafilatura fails (returns None)
        if downloaded is None:
            print(f"Failed to fetch {url} with trafilatura. Trying curl fallback...")
            curl_content = fetch_with_curl(url)

            # If clean URL failed, try appending .html (Vercel static handling)
            if not curl_content and not url.endswith(".html"):
                html_url = f"{url}.html"
                print(f"Curl failed for clean URL. Trying {html_url}...")
                curl_content = fetch_with_curl(html_url)

            if curl_content:
                # trafilatura.extract accepts bytes or str
                downloaded = curl_content
            else:
                print(f"Failed to fetch {url} (and .html variant) with curl.")
                return None

        # Extract as JSON string to get metadata reliably
        json_output = trafilatura.extract(
            downloaded,
            include_comments=False,
            include_tables=True,
            no_fallback=False,
            output_format="json"
        )

        if not json_output:
            return None

        data = json.loads(json_output)

        return {
            "text": data.get("text"),
            "title": data.get("title"),
            "url": url,
            # "date": data.get("date"),
            # "fingerprint": data.get("fingerprint"),
        }
    except Exception as e:
        print(f"Error extracting {url}: {e}")
        return None
