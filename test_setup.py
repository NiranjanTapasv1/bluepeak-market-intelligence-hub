"""
Quick Setup Test
Run this to verify your API keys are working correctly
"""

import os
from dotenv import load_dotenv

load_dotenv()


def test_env_file():
    """Check if .env file exists and has required keys"""
    print("🔍 Checking environment setup...\n")

    # Check if .env exists
    if not os.path.exists('.env'):
        print("❌ .env file not found!")
        print("\n📝 Create a .env file with:")
        print("   BRAVE_API_KEY=your_brave_key")
        print("   ANTHROPIC_API_KEY=your_anthropic_key")
        return False

    # Check for API keys
    brave_key = os.getenv("BRAVE_API_KEY")
    anthropic_key = os.getenv("ANTHROPIC_API_KEY")

    if not brave_key:
        print("❌ BRAVE_API_KEY not found in .env")
        print("   Get free key from: https://brave.com/search/api/")
        return False
    else:
        print(f"✅ BRAVE_API_KEY found: {brave_key[:10]}...")

    if not anthropic_key:
        print("❌ ANTHROPIC_API_KEY not found in .env")
        print("   Get free key from: https://console.anthropic.com/")
        return False
    else:
        print(f"✅ ANTHROPIC_API_KEY found: {anthropic_key[:10]}...")

    print("\n✅ Environment setup looks good!\n")
    return True


def test_brave_search():
    """Test Brave Search API"""
    print("🔍 Testing Brave Search API...\n")

    try:
        from search_engine import BraveSearchEngine

        engine = BraveSearchEngine()
        results = engine.search("test query", num_results=3)

        if results:
            print(f"✅ Brave Search working! Found {len(results)} results")
            print(f"   First result: {results[0]['title'][:50]}...")
            return True
        else:
            print("⚠️  No results returned (might be API issue)")
            return False

    except Exception as e:
        print(f"❌ Brave Search failed: {e}")
        return False


def test_claude_ai():
    """Test Claude AI API"""
    print("\n🤖 Testing Claude AI API...\n")

    try:
        from ai_analyzer import ClaudeAnalyzer

        analyzer = ClaudeAnalyzer()

        # Simple test with mock data
        mock_results = [{
            'title': 'Test Article',
            'url': 'https://example.com',
            'description': 'Test description'
        }]

        report = analyzer.analyze_competitors(
            "Test question",
            mock_results
        )

        if report and len(report) > 100:
            print(f"✅ Claude AI working! Generated {len(report)} character report")
            print(f"   Preview: {report[:80]}...")
            return True
        else:
            print("⚠️  AI returned empty or short response")
            return False

    except Exception as e:
        print(f"❌ Claude AI failed: {e}")
        return False


def test_full_pipeline():
    """Test the complete research pipeline"""
    print("\n🔬 Testing complete research pipeline...\n")

    try:
        from main import research_market_intelligence

        result = research_market_intelligence(
            "What are B2B marketing trends?"
        )

        if result['status'] == 'success':
            print(f"✅ Full pipeline working!")
            print(f"   Sources found: {result['num_sources_analyzed']}")
            print(f"   Report length: {len(result['report'])} characters")
            print(f"   Confidence: {result['confidence_score']}")
            return True
        else:
            print(f"❌ Pipeline failed: {result.get('error_message')}")
            return False

    except Exception as e:
        print(f"❌ Pipeline test failed: {e}")
        return False


if __name__ == "__main__":
    print("\n" + "="*80)
    print("🧪 BLUEPEAK AI AGENT - SETUP TEST")
    print("="*80)
    print("\nThis will verify your API keys and setup are working correctly.\n")

    # Run all tests
    env_ok = test_env_file()

    if env_ok:
        print("-"*80)
        brave_ok = test_brave_search()

        print("-"*80)
        claude_ok = test_claude_ai()

        if brave_ok and claude_ok:
            print("-"*80)
            pipeline_ok = test_full_pipeline()

            if pipeline_ok:
                print("\n" + "="*80)
                print("🎉 ALL TESTS PASSED!")
                print("="*80)
                print("\n✅ Your AI Research Agent is ready to use!")
                print("\n📝 Next steps:")
                print("   1. Run: python main.py (to see a full demo)")
                print("   2. Share main.py with Person C for integration")
                print("   3. Start building your solution!")
            else:
                print("\n⚠️  Pipeline test failed. Check errors above.")
        else:
            print("\n⚠️  API tests failed. Check your API keys.")
    else:
        print("\n⚠️  Environment setup failed. Create .env file first.")

    print("\n")
