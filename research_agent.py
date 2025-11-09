"""
Research Agent - Main Orchestration Module
Combines search and AI analysis to produce comprehensive market research reports
"""

import os
from datetime import datetime
from dotenv import load_dotenv
from search_engine import BraveSearchEngine
from ai_analyzer import ClaudeAnalyzer
from typing import List, Dict

load_dotenv()


class ResearchAgent:
    """
    Main AI Research Agent
    Orchestrates web search and AI analysis to answer market research questions
    """

    def __init__(self):
        """Initialize the research agent with search and AI capabilities"""
        try:
            self.search_engine = BraveSearchEngine()
            self.ai_analyzer = ClaudeAnalyzer()
        except ValueError as e:
            raise

    def research(self, question: str) -> dict:
        """
        Main research function - takes a question, returns a complete report

        Args:
            question: Research question from user

        Returns:
            dict with report, sources, metadata
        """

        # Step 1: Generate multiple search queries
        search_queries = self._generate_search_queries(question)

        # Step 2: Perform searches
        all_results = []
        for query in search_queries:
            results = self.search_engine.search(query, num_results=10)
            all_results.extend(results)

        # Step 3: Remove duplicates
        unique_results = self._deduplicate_results(all_results)

        # Step 4: Analyze with AI
        report = self.ai_analyzer.analyze_competitors(question, unique_results)

        # Step 5: Calculate confidence and package results
        confidence = self._calculate_confidence(unique_results)

        result = {
            "question": question,
            "report": report,
            "sources": [r['url'] for r in unique_results[:15]],
            "num_sources_analyzed": len(unique_results),
            "search_queries_used": search_queries,
            "timestamp": datetime.now().isoformat(),
            "confidence_score": confidence,
            "status": "success"
        }

        return result

    def _generate_search_queries(self, question: str) -> List[str]:
        """
        Generate multiple search queries from one question
        This helps get more comprehensive and diverse results
        """

        # Start with the original question
        queries = [question]

        # Add temporal variation (2024 for recency)
        queries.append(f"{question} 2024")

        # Add analytical angle
        if "competitor" in question.lower():
            queries.append(question.replace("competitor", "top companies"))
            queries.append(f"{question} comparison analysis")
        elif "trend" in question.lower():
            queries.append(f"{question} latest insights")
        elif "market" in question.lower():
            queries.append(f"{question} industry analysis")
        else:
            queries.append(f"{question} trends analysis")

        # Limit to 3 queries to save API calls
        return queries[:3]

    def _deduplicate_results(self, results: List[Dict]) -> List[Dict]:
        """
        Remove duplicate URLs from search results
        Keep the first occurrence of each unique URL
        """

        seen_urls = set()
        unique = []

        for result in results:
            url = result['url']
            # Normalize URL (remove trailing slashes, etc.)
            normalized_url = url.rstrip('/')

            if normalized_url not in seen_urls:
                seen_urls.add(normalized_url)
                unique.append(result)

        return unique

    def _calculate_confidence(self, results: List[Dict]) -> float:
        """
        Calculate confidence score based on result quality
        More sources = higher confidence
        """

        num_sources = len(results)

        if num_sources >= 20:
            return 0.95
        elif num_sources >= 15:
            return 0.90
        elif num_sources >= 10:
            return 0.85
        elif num_sources >= 5:
            return 0.75
        elif num_sources >= 3:
            return 0.65
        else:
            return 0.50


def run_research(question: str) -> dict:
    """
    Main entry point for Person C to use

    This is the function that Person C will import and call from their backend.

    Args:
        question (str): The research question from the user

    Returns:
        dict: Complete research results including report, sources, metadata

    Example:
        from research_agent import run_research
        result = run_research("What are top B2B SaaS competitors?")
        print(result['report'])
    """
    try:
        agent = ResearchAgent()
        return agent.research(question)
    except Exception as e:
        print(f"❌ Research failed: {e}")
        return {
            "question": question,
            "report": f"# Research Error\n\nFailed to complete research: {str(e)}",
            "sources": [],
            "num_sources_analyzed": 0,
            "search_queries_used": [],
            "timestamp": datetime.now().isoformat(),
            "confidence_score": 0.0,
            "status": "error",
            "error_message": str(e)
        }


# Test the complete research agent
if __name__ == "__main__":
    print("\n" + "🧪 TESTING COMPLETE RESEARCH AGENT" + "\n")

    # Test question
    test_question = "Who are the top 3 competitors in the B2B SaaS email marketing space?"

    print(f"Running research on: '{test_question}'\n")

    # Run research
    result = run_research(test_question)

    # Display results
    if result['status'] == 'success':
        print("\n" + "📊 FINAL REPORT")
        print("="*80)
        print(result['report'])
        print("\n" + "="*80)
        print("\n📈 METADATA:")
        print(f"  • Sources analyzed: {result['num_sources_analyzed']}")
        print(f"  • Confidence score: {result['confidence_score']}")
        print(f"  • Queries used: {len(result['search_queries_used'])}")
        print(f"  • Timestamp: {result['timestamp']}")
        print("\n🔗 TOP SOURCES:")
        for i, url in enumerate(result['sources'][:5], 1):
            print(f"  {i}. {url}")
    else:
        print(f"\n❌ Research failed: {result.get('error_message', 'Unknown error')}")
