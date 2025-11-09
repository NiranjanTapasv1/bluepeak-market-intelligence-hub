"""
AI Analyzer Module using Anthropic Claude
Analyzes search results and generates market research reports
"""

import os
from anthropic import Anthropic
from dotenv import load_dotenv
from typing import List, Dict

load_dotenv()


class ClaudeAnalyzer:
    """
    AI analyzer using Anthropic Claude
    Model: Claude 3.5 Haiku (best balance of cost and quality)
    Cost: $0.80 per 1M input tokens, $4 per 1M output tokens
    Free tier: $5 credit (approximately 5,000-6,000 reports)
    """

    def __init__(self):
        api_key = os.getenv("ANTHROPIC_API_KEY")
        if not api_key:
            raise ValueError("ANTHROPIC_API_KEY not found in environment variables")

        self.client = Anthropic(api_key=api_key)
        # Using Claude 3.5 Haiku - excellent quality at lowest cost
        self.model = "claude-3-5-haiku-20241022"

    def analyze_competitors(self, question: str, search_results: List[Dict]) -> str:
        """
        Analyze search results and create a competitor analysis report

        Args:
            question: The original research question
            search_results: List of search results from Brave

        Returns:
            Formatted markdown report
        """

        # Prepare context from search results
        context = self._format_search_context(search_results)

        # Create the analysis prompt
        prompt = f"""You are a senior market research analyst at BluePeak Marketing, a B2B SaaS digital marketing agency.

Your client has asked: "{question}"

You've conducted web research and gathered the following information:

{context}

Based on this research, create a comprehensive market intelligence report with these sections:

## Executive Summary
Provide 2-3 sentences summarizing the key findings.

## Key Competitors
List the top 3-5 competitors you identified. For each competitor:
- Name and brief description
- Their main value proposition
- Key strategies they're using

## Market Trends
Identify 2-3 major trends in this market. Be specific and cite what you found.

## Competitive Insights
What strategies and tactics are competitors using? What's working in the market?

## Strategic Recommendations
Provide 3-5 actionable recommendations for BluePeak Marketing based on your findings.

## Sources
List the most relevant sources you used (URLs from the research).

---

Important guidelines:
- Be specific and use concrete examples from the research
- Focus on actionable insights, not generic advice
- Use professional but clear language
- Format everything in clean markdown
- If the research data is limited, acknowledge it but still provide your best analysis
"""

        try:
            # Call Anthropic API
            message = self.client.messages.create(
                model=self.model,
                max_tokens=4000,
                temperature=0.7,
                system="You are an expert market research analyst specializing in B2B SaaS and digital marketing. You provide detailed, actionable insights based on data.",
                messages=[
                    {
                        "role": "user",
                        "content": prompt
                    }
                ]
            )

            report = message.content[0].text
            return report

        except Exception as e:
            print(f"   ❌ AI Analysis error: {e}")
            return self._create_fallback_report(question, search_results)

    def _format_search_context(self, results: List[Dict]) -> str:
        """Format search results into readable context for the AI"""

        if not results:
            return "No search results available."

        context = ""
        for i, result in enumerate(results[:15], 1):  # Use top 15 results
            context += f"\n### Source {i}:\n"
            context += f"**Title:** {result['title']}\n"
            context += f"**URL:** {result['url']}\n"
            context += f"**Description:** {result['description']}\n"
            if result.get('age'):
                context += f"**Published:** {result['age']}\n"
            context += "---\n"

        return context

    def _create_fallback_report(self, question: str, results: List[Dict]) -> str:
        """Create a basic report if AI analysis fails"""

        report = f"""# Market Research Report

## Question
{question}

## Executive Summary
Analysis in progress. We found {len(results)} relevant sources for this research question.

## Sources Found
"""
        for i, result in enumerate(results[:10], 1):
            report += f"{i}. [{result['title']}]({result['url']})\n"

        report += "\n*Note: Full AI analysis encountered an error. Please check API keys and try again.*"

        return report


# Test the AI analyzer
if __name__ == "__main__":
    print("🧪 Testing Claude AI Analyzer\n")

    try:
        analyzer = ClaudeAnalyzer()

        # Mock search results for testing
        mock_results = [
            {
                'title': 'Top 10 B2B SaaS Marketing Agencies 2024',
                'url': 'https://example.com/top-agencies',
                'description': 'Comprehensive list of leading B2B SaaS marketing agencies, including HubSpot, Demandbase, and others specializing in account-based marketing.',
                'age': '2 days ago'
            },
            {
                'title': 'B2B Marketing Trends Report 2024',
                'url': 'https://example.com/trends',
                'description': 'AI-powered marketing automation is transforming B2B SaaS. Key trends include personalization at scale and intent-based targeting.',
                'age': '1 week ago'
            },
            {
                'title': 'How Top SaaS Companies Win Customers',
                'url': 'https://example.com/strategies',
                'description': 'Leading SaaS marketing agencies are using data-driven ABM, content marketing, and marketing automation to drive growth.',
                'age': '3 days ago'
            }
        ]

        test_question = "Who are the top competitors in B2B SaaS marketing?"

        print(f"Test question: '{test_question}'\n")
        print(f"Mock data: {len(mock_results)} search results\n")

        report = analyzer.analyze_competitors(test_question, mock_results)

        if report:
            print("\n" + "="*80)
            print("GENERATED REPORT")
            print("="*80)
            print(report)
            print("="*80)
            print("\n✅ Test successful!")
        else:
            print("❌ No report generated")

    except ValueError as e:
        print(f"❌ Setup Error: {e}")
        print("\nMake sure you:")
        print("1. Created a .env file")
        print("2. Added ANTHROPIC_API_KEY=your_key_here")
        print("3. Get free key from: https://console.anthropic.com/")
