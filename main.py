"""
BluePeak AI Market Research Agent
AI-Powered Market Intelligence Platform

Automated research and analysis for competitive intelligence and market trends.
"""

from research_agent import run_research
from typing import Dict


def research_market_intelligence(question: str) -> Dict:
    """
    Main research function - generates comprehensive market intelligence reports

    This function takes a research question and returns an AI-analyzed report
    with competitive insights, market trends, and strategic recommendations.

    Args:
        question (str): The research question from the user
                       Examples:
                       - "Who are the top competitors in B2B SaaS marketing?"
                       - "What are the latest trends in digital marketing?"
                       - "Which industries should we target for expansion?"

    Returns:
        dict: {
            'question': str,              # Original question
            'report': str,                # Full markdown-formatted report
            'sources': list,              # List of URLs used in research
            'num_sources_analyzed': int,  # Total sources analyzed
            'search_queries_used': list,  # Search queries generated
            'timestamp': str,             # ISO format timestamp
            'confidence_score': float,    # 0.0 to 1.0 confidence rating
            'status': str                 # 'success' or 'error'
        }

    Example Usage:
        from main import research_market_intelligence

        # Call the function
        result = research_market_intelligence(
            "What are the top 3 competitors for BluePeak Marketing?"
        )

        # Use the results
        if result['status'] == 'success':
            print(result['report'])           # Display the report
            print(result['confidence_score']) # Check confidence
            print(result['sources'])          # Get source URLs
        else:
            print(f"Error: {result.get('error_message')}")

    Performance:
        - Average response time: 10-20 seconds
        - API calls per request: 3-4 searches + 1 AI analysis
        - Rate limits:
          * Brave Search: 2,000/month (free tier)
          * Groq AI: 14,400/day (free tier)

    Error Handling:
        - Returns error dict if API fails
        - Check result['status'] for 'success' or 'error'
        - Error details in result['error_message']
    """
    return run_research(question)


# Convenience function for batch processing
def research_multiple_questions(questions: list) -> list:
    """
    Process multiple research questions in sequence

    Args:
        questions: List of question strings

    Returns:
        List of result dictionaries
    """
    results = []
    for i, question in enumerate(questions, 1):
        print(f"\n{'='*80}")
        print(f"Processing question {i}/{len(questions)}")
        print(f"{'='*80}\n")
        result = research_market_intelligence(question)
        results.append(result)

    return results


# Testing and demonstration
if __name__ == "__main__":
    print("\n" + "="*80)
    print("🔍 BLUEPEAK AI MARKET RESEARCH AGENT")
    print("="*80)
    print("\nAI-Powered Market Intelligence for B2B SaaS Marketing\n")

    # Get question from user input
    print("Enter your research question (or press Enter for demo):")
    print("Examples:")
    print("  • Who are the top competitors in B2B SaaS marketing?")
    print("  • What are the latest digital marketing trends?")
    print("  • Which industries should we target for expansion?")
    print()

    user_question = input("Your question: ").strip()

    # Use demo question if user presses Enter
    if not user_question:
        test_question = "What are the top 3 competitors for BluePeak Marketing in the B2B SaaS space?"
        print(f"\n📝 Using demo question: {test_question}")
    else:
        test_question = user_question
        print(f"\n📝 Researching: {test_question}")

    print("\n⏳ Starting research... (this may take 10-20 seconds)\n")
    print("-" * 80)

    # Call the main function
    result = research_market_intelligence(test_question)

    # Display results with professional formatting
    print("\n" + "="*80)
    print("📊 MARKET RESEARCH REPORT")
    print("="*80)

    if result['status'] == 'success':
        # Report Header
        print("\n" + "┌" + "─"*78 + "┐")
        print("│" + " "*30 + "REPORT SUMMARY" + " "*34 + "│")
        print("├" + "─"*78 + "┤")
        print(f"│ Question     : {result['question'][:60]:<60} │")
        print(f"│ Generated    : {result['timestamp'][:60]:<60} │")
        print(f"│ Confidence   : {str(int(result['confidence_score']*100)) + '%':<60} │")
        print(f"│ Sources      : {str(result['num_sources_analyzed']) + ' unique sources analyzed':<60} │")
        print(f"│ Search Depth : {str(len(result['search_queries_used'])) + ' query variations':<60} │")
        print("└" + "─"*78 + "┘")

        # Full Report
        print("\n\n" + "╔" + "═"*78 + "╗")
        print("║" + " "*26 + "DETAILED ANALYSIS" + " "*35 + "║")
        print("╚" + "═"*78 + "╝")
        print()

        # Format the report content with proper indentation
        report_lines = result['report'].split('\n')
        for line in report_lines:
            if line.startswith('# '):
                # Main title
                print("\n" + "="*80)
                print(line[2:].center(80))
                print("="*80)
            elif line.startswith('## '):
                # Section headers
                print("\n" + "─"*80)
                print("📌 " + line[3:].upper())
                print("─"*80)
            elif line.startswith('### '):
                # Sub-section headers
                print("\n  🔹 " + line[4:])
            elif line.startswith('- '):
                # Bullet points
                print("    • " + line[2:])
            elif line.startswith('**') or line.startswith('*'):
                # Bold text
                print("  " + line)
            elif line.strip():
                # Regular content
                print("  " + line)
            else:
                # Empty lines
                print()

        # Sources Section
        print("\n\n" + "╔" + "═"*78 + "╗")
        print("║" + " "*29 + "SOURCES CITED" + " "*36 + "║")
        print("╚" + "═"*78 + "╝")
        print()
        for i, url in enumerate(result['sources'][:10], 1):
            print(f"  [{i:2d}] {url}")

        # Footer
        print("\n" + "="*80)
        print("✅ RESEARCH COMPLETE - Report ready for use")
        print("="*80)
        print(f"\n💡 Confidence Score: {int(result['confidence_score']*100)}%")
        print(f"📊 Quality Metrics: {result['num_sources_analyzed']} sources | "
              f"{len(result['report'])} characters | "
              f"{len(result['search_queries_used'])} queries")
        print("\n" + "─"*80)

    else:
        print("\n❌ ERROR:")
        print(f"   Status: {result['status']}")
        print(f"   Message: {result.get('error_message', 'Unknown error')}")
        print("\n💡 Check your .env file and API keys")

    print("\n")
