"""
Brave Search Engine Module
Handles web searches using Brave Search API (Free Tier)
"""

import os
import requests
from dotenv import load_dotenv
from typing import List, Dict

load_dotenv()


class BraveSearchEngine:
    """
    Free web search using Brave Search API
    Free tier: 2,000 searches/month
    """

    def __init__(self):
        self.api_key = os.getenv("BRAVE_API_KEY")
        self.base_url = "https://api.search.brave.com/res/v1/web/search"

        if not self.api_key:
            raise ValueError("BRAVE_API_KEY not found in environment variables")

    def search(self, query: str, num_results: int = 10) -> List[Dict]:
        """
        Perform a web search and return results

        Args:
            query: The search query
            num_results: How many results to return (max 20)

        Returns:
            List of search results with title, url, description
        """
        headers = {
            "Accept": "application/json",
            "X-Subscription-Token": self.api_key
        }

        params = {
            "q": query,
            "count": min(num_results, 20)  # Max 20 per request
        }

        try:
            response = requests.get(
                self.base_url,
                headers=headers,
                params=params,
                timeout=10
            )
            response.raise_for_status()

            data = response.json()

            # Extract clean results
            results = []
            for item in data.get('web', {}).get('results', []):
                results.append({
                    'title': item.get('title', ''),
                    'url': item.get('url', ''),
                    'description': item.get('description', ''),
                    'age': item.get('age', ''),  # How recent
                    'source': 'brave'
                })

            return results

        except requests.exceptions.HTTPError as e:
            if e.response.status_code == 429:
                print(f"   ⚠️  Rate limit exceeded. Wait a moment.")
            elif e.response.status_code == 401:
                print(f"   ❌ Invalid API key. Check your BRAVE_API_KEY")
            else:
                print(f"   ❌ HTTP Error: {e}")
            return []

        except Exception as e:
            print(f"   ❌ Search error: {e}")
            return []


# Test the search engine
if __name__ == "__main__":
    print("🧪 Testing Brave Search Engine\n")

    try:
        engine = BraveSearchEngine()

        # Test search
        test_query = "B2B SaaS marketing trends 2024"
        print(f"Test query: '{test_query}'\n")

        results = engine.search(test_query, num_results=5)

        if results:
            print(f"\n✅ Success! Got {len(results)} results:\n")
            for i, result in enumerate(results, 1):
                print(f"{i}. {result['title']}")
                print(f"   URL: {result['url']}")
                print(f"   Description: {result['description'][:100]}...")
                print()
        else:
            print("❌ No results found. Check your API key in .env file")

    except ValueError as e:
        print(f"❌ Setup Error: {e}")
        print("\nMake sure you:")
        print("1. Created a .env file")
        print("2. Added BRAVE_API_KEY=your_key_here")
        print("3. Get free key from: https://brave.com/search/api/")
