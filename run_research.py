"""
BluePeak AI Research Agent - Simple Runner
Run this to perform market research with your own questions!
"""

from main import research_market_intelligence
import sys


def print_professional_report(result):
    """Display the report in a professional format"""

    if result['status'] != 'success':
        print("\n❌ ERROR:")
        print(f"   Status: {result['status']}")
        print(f"   Message: {result.get('error_message', 'Unknown error')}")
        return

    # Report Header
    print("\n" + "╔" + "═"*78 + "╗")
    print("║" + " "*22 + "BLUEPEAK MARKET RESEARCH REPORT" + " "*25 + "║")
    print("╚" + "═"*78 + "╝")

    print("\n┌" + "─"*78 + "┐")
    print("│" + " "*30 + "REPORT SUMMARY" + " "*34 + "│")
    print("├" + "─"*78 + "┤")

    # Safely truncate long questions
    question = result['question'][:60] if len(result['question']) > 60 else result['question']
    timestamp = result['timestamp'][:19]  # Remove microseconds

    print(f"│ Question     : {question:<60} │")
    print(f"│ Generated    : {timestamp:<60} │")
    print(f"│ Confidence   : {str(int(result['confidence_score']*100)) + '%':<60} │")
    print(f"│ Sources      : {str(result['num_sources_analyzed']) + ' unique sources':<60} │")
    print(f"│ Quality      : {'High' if result['confidence_score'] > 0.8 else 'Medium':<60} │")
    print("└" + "─"*78 + "┘")

    # Full Report
    print("\n\n" + "╔" + "═"*78 + "╗")
    print("║" + " "*26 + "DETAILED ANALYSIS" + " "*35 + "║")
    print("╚" + "═"*78 + "╝\n")

    # Format the report content
    report_lines = result['report'].split('\n')
    for line in report_lines:
        if line.startswith('# '):
            # Main title
            print("\n" + "="*80)
            print("  " + line[2:])
            print("="*80)
        elif line.startswith('## '):
            # Section headers
            print("\n" + "─"*80)
            print("📌 " + line[3:])
            print("─"*80)
        elif line.startswith('### '):
            # Sub-section headers
            print("\n  🔹 " + line[4:])
        elif line.startswith('- '):
            # Bullet points
            print("    • " + line[2:])
        elif line.startswith('**') or line.startswith('*'):
            # Bold/italic text
            print("  " + line)
        elif line.strip():
            # Regular content
            print("  " + line)
        else:
            # Empty lines
            print()

    # Sources Section
    print("\n\n" + "╔" + "═"*78 + "╗")
    print("║" + " "*30 + "SOURCES CITED" + " "*35 + "║")
    print("╚" + "═"*78 + "╝\n")

    for i, url in enumerate(result['sources'][:10], 1):
        print(f"  [{i:2d}] {url}")

    # Footer
    print("\n" + "="*80)
    print("✅ RESEARCH COMPLETE")
    print("="*80)
    print(f"\n📊 Report Metrics:")
    print(f"   • Confidence Score : {int(result['confidence_score']*100)}%")
    print(f"   • Sources Analyzed : {result['num_sources_analyzed']}")
    print(f"   • Report Length    : {len(result['report'])} characters")
    print(f"   • Search Queries   : {len(result['search_queries_used'])}")
    print("\n" + "─"*80 + "\n")


def main():
    """Main function to run the research agent"""

    print("\n" + "="*80)
    print("🔍 BLUEPEAK AI MARKET RESEARCH AGENT")
    print("="*80)
    print("\nAI-Powered Market Intelligence for B2B SaaS Marketing")
    print("Powered by: Brave Search + Claude AI (Anthropic)\n")
    print("─"*80)

    # Get question from user
    print("\nWhat would you like to research?")
    print("\n💡 Example questions:")
    print("   • Who are the top competitors in B2B SaaS marketing?")
    print("   • What are the latest digital marketing trends in 2024?")
    print("   • Which industries should BluePeak target for expansion?")
    print("   • What are the best strategies for B2B content marketing?")
    print()

    # Check if question provided as command line argument
    if len(sys.argv) > 1:
        question = ' '.join(sys.argv[1:])
        print(f"📝 Question (from args): {question}\n")
    else:
        question = input("Enter your question: ").strip()
        print()

    # Validate question
    if not question:
        print("❌ No question provided. Exiting...")
        return

    # Run research
    print("⏳ Starting AI research... (this may take 10-20 seconds)")
    print("─"*80 + "\n")

    try:
        result = research_market_intelligence(question)
        print_professional_report(result)

    except KeyboardInterrupt:
        print("\n\n⚠️  Research cancelled by user.")
    except Exception as e:
        print(f"\n❌ Error during research: {e}")
        print("💡 Check your .env file and API keys")


if __name__ == "__main__":
    main()
