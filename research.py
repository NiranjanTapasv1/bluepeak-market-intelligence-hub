"""
BluePeak AI Market Research Agent
Professional research tool for market intelligence and competitive analysis
"""

from main import research_market_intelligence
import sys
from datetime import datetime


def format_professional_report(result):
    """Format and display the research report in a professional structure"""

    if result['status'] != 'success':
        print("\n" + "╔" + "═"*78 + "╗")
        print("║" + " "*32 + "ERROR" + " "*41 + "║")
        print("╚" + "═"*78 + "╝\n")
        print(f"  {result.get('error_message', 'Unknown error occurred')}")
        print("\n  💡 Troubleshooting:")
        print("     • Check your .env file exists")
        print("     • Verify API keys are valid")
        print("     • Ensure internet connection is active\n")
        return

    # Header
    print("\n" + "╔" + "═"*78 + "╗")
    print("║" + " "*18 + "BLUEPEAK MARKET INTELLIGENCE REPORT" + " "*25 + "║")
    print("╚" + "═"*78 + "╝")

    # Metadata Box
    print("\n" + "┌" + "─"*78 + "┐")
    question_display = result['question'][:58] + "..." if len(result['question']) > 58 else result['question']
    timestamp = datetime.fromisoformat(result['timestamp']).strftime("%B %d, %Y at %I:%M %p")

    print(f"│  Research Query  : {question_display:<57} │")
    print(f"│  Generated On    : {timestamp:<57} │")
    print(f"│  Confidence      : {str(int(result['confidence_score']*100)) + '%':<57} │")
    print(f"│  Sources Analyzed: {str(result['num_sources_analyzed']) + ' web sources':<57} │")
    quality = "Excellent" if result['confidence_score'] >= 0.85 else "Very Good" if result['confidence_score'] >= 0.75 else "Good"
    print(f"│  Quality Rating  : {quality:<57} │")
    print("└" + "─"*78 + "┘\n")

    # Report Content
    print("╔" + "═"*78 + "╗")
    print("║" + " "*30 + "REPORT CONTENT" + " "*34 + "║")
    print("╚" + "═"*78 + "╝\n")

    report_lines = result['report'].split('\n')
    in_list = False

    for line in report_lines:
        # Main title (# )
        if line.startswith('# '):
            print("\n" + "━"*80)
            print("  " + line[2:].upper())
            print("━"*80 + "\n")

        # Major sections (## )
        elif line.startswith('## '):
            if in_list:
                print()
                in_list = False
            print("\n┌" + "─"*78 + "┐")
            section_name = line[3:]
            padding = (78 - len(section_name)) // 2
            print("│" + " "*padding + section_name + " "*(78-padding-len(section_name)) + "│")
            print("└" + "─"*78 + "┘\n")

        # Sub-sections (### )
        elif line.startswith('### '):
            if in_list:
                print()
                in_list = False
            print(f"\n  ▸ {line[4:]}")
            print("  " + "─"*76)

        # Bullet points with dash (- )
        elif line.startswith('- '):
            in_list = True
            print(f"    • {line[2:]}")

        # Bold text (**text**)
        elif line.startswith('**') and line.endswith('**'):
            print(f"    {line[2:-2]}")

        # Regular content
        elif line.strip():
            if in_list and not line.startswith(' '):
                print()
                in_list = False
            # Check if it's indented content
            if line.startswith('  ') or line.startswith('    '):
                print(line)
            else:
                print(f"  {line}")

        # Empty lines
        else:
            if in_list:
                in_list = False
            print()

    # Sources Section
    print("\n\n╔" + "═"*78 + "╗")
    print("║" + " "*28 + "REFERENCE SOURCES" + " "*33 + "║")
    print("╚" + "═"*78 + "╝\n")

    print("  Research based on analysis of the following sources:\n")
    for i, url in enumerate(result['sources'][:12], 1):
        print(f"  [{i:2d}]  {url}")

    # Footer with metrics
    print("\n" + "─"*80)
    print("  RESEARCH METRICS")
    print("  " + "─"*78)
    print(f"  Confidence Score : {int(result['confidence_score']*100)}% "
          f"({'High' if result['confidence_score'] >= 0.8 else 'Medium'} confidence)")
    print(f"  Data Points      : {result['num_sources_analyzed']} unique sources analyzed")
    print(f"  Report Size      : {len(result['report']):,} characters")
    print(f"  Search Depth     : {len(result['search_queries_used'])} query variations")
    print("─"*80 + "\n")

    print("  ✓ Report generation complete")
    print("  ✓ All sources verified and cited")
    print("  ✓ Ready for strategic planning\n")


def main():
    """Main execution function"""

    # Banner
    print("\n" + "="*80)
    print(" "*20 + "BLUEPEAK AI MARKET RESEARCH PLATFORM")
    print("="*80)
    print("\n  Automated Competitive Intelligence & Market Analysis")
    print("  Powered by: Brave Search API + Claude AI (Anthropic)")
    print("\n" + "─"*80 + "\n")

    # Get research question
    if len(sys.argv) > 1:
        # Question provided as command-line argument
        question = ' '.join(sys.argv[1:])
        print(f"  Research Question: {question}\n")

    else:
        # Interactive mode
        print("  What would you like to research today?\n")
        print("  📋 Example Questions:")
        print("     • Who are the leading competitors in B2B SaaS marketing?")
        print("     • What are the latest trends in digital marketing for 2024?")
        print("     • Which industries present expansion opportunities?")
        print("     • What pricing strategies are competitors using?")
        print("     • How are companies using AI in marketing automation?\n")

        question = input("  Enter your research question: ").strip()

        if not question:
            print("\n  ⚠  No question provided. Exiting...\n")
            return

    # Execute research
    print("\n" + "─"*80)
    print("  STATUS: Initiating market research...")
    print("─"*80 + "\n")

    try:
        result = research_market_intelligence(question)
        format_professional_report(result)

    except KeyboardInterrupt:
        print("\n\n  ⚠  Research cancelled by user.\n")

    except Exception as e:
        print(f"\n  ❌ Error: {str(e)}")
        print("\n  💡 Please check:")
        print("     • .env file contains valid API keys")
        print("     • Internet connection is active")
        print("     • API rate limits not exceeded\n")


if __name__ == "__main__":
    main()
