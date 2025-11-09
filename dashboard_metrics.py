"""
Dashboard Metrics Extractor
Extracts key metrics and data for UI visualizations
"""

import re
from typing import Dict, List
from datetime import datetime


def extract_dashboard_metrics(result: Dict) -> Dict:
    """
    Extract metrics for dashboard visualizations from research results

    Args:
        result: Output from research_market_intelligence()

    Returns:
        Dictionary with metrics ready for charts and visualizations
    """

    if result['status'] != 'success':
        return {
            'error': True,
            'message': result.get('error_message', 'Unknown error')
        }

    report = result['report']

    # Extract metrics
    metrics = {
        'overview': _extract_overview_metrics(result),
        'competitors': _extract_competitor_count(report),
        'trends': _extract_trends(report),
        'sources': _extract_source_metrics(result),
        'quality': _extract_quality_metrics(result),
        'insights': _extract_key_insights(report),
        'recommendations': _extract_recommendations(report),
        'timestamp': result['timestamp']
    }

    return metrics


def _extract_overview_metrics(result: Dict) -> Dict:
    """Extract high-level overview metrics"""

    confidence_pct = int(result['confidence_score'] * 100)

    # Determine quality label
    if confidence_pct >= 85:
        quality = 'Excellent'
        quality_color = '#10b981'  # Green
    elif confidence_pct >= 75:
        quality = 'Very Good'
        quality_color = '#3b82f6'  # Blue
    elif confidence_pct >= 65:
        quality = 'Good'
        quality_color = '#f59e0b'  # Orange
    else:
        quality = 'Fair'
        quality_color = '#ef4444'  # Red

    return {
        'confidence_score': confidence_pct,
        'quality_label': quality,
        'quality_color': quality_color,
        'sources_analyzed': result['num_sources_analyzed'],
        'report_length': len(result['report']),
        'search_queries': len(result['search_queries_used'])
    }


def _extract_competitor_count(report: str) -> Dict:
    """Extract competitor information for charts"""

    competitors = []

    # Find competitor sections (### 1., ### 2., etc.)
    competitor_pattern = r'###\s+(\d+)\.\s+([^\n]+)'
    matches = re.findall(competitor_pattern, report)

    for number, name in matches[:10]:  # Limit to 10 competitors
        # Extract description and strategies for this competitor
        competitor_section = re.search(
            rf'###\s+{number}\.\s+{re.escape(name)}(.*?)(?=###|\Z)',
            report,
            re.DOTALL
        )

        if competitor_section:
            section_text = competitor_section.group(1)

            # Count strategy points
            strategy_count = len(re.findall(r'[•\-]\s+', section_text))

            competitors.append({
                'rank': int(number),
                'name': name.strip(),
                'strategy_count': strategy_count
            })

    return {
        'count': len(competitors),
        'competitors': competitors
    }


def _extract_trends(report: str) -> Dict:
    """Extract market trends for visualization"""

    trends = []

    # Find trends section
    trends_section = re.search(
        r'##\s+Market Trends(.*?)(?=##|\Z)',
        report,
        re.DOTALL
    )

    if trends_section:
        trends_text = trends_section.group(1)

        # Find numbered trends (1., 2., 3., etc.)
        trend_pattern = r'(\d+)\.\s+\*\*([^*]+)\*\*'
        matches = re.findall(trend_pattern, trends_text)

        for number, trend_name in matches[:5]:  # Limit to 5 trends
            # Extract description
            trend_section = re.search(
                rf'{number}\.\s+\*\*{re.escape(trend_name)}\*\*(.*?)(?=\d+\.\s+\*\*|\Z)',
                trends_text,
                re.DOTALL
            )

            description = ''
            if trend_section:
                description = trend_section.group(1).strip()[:200]  # First 200 chars

            trends.append({
                'rank': int(number),
                'name': trend_name.strip(),
                'description': description,
                'impact': 'High' if int(number) <= 2 else 'Medium'
            })

    return {
        'count': len(trends),
        'trends': trends
    }


def _extract_source_metrics(result: Dict) -> Dict:
    """Extract source quality metrics"""

    sources = result.get('sources', [])

    # Categorize sources by domain type
    domains = {
        'industry': 0,  # .com, industry sites
        'news': 0,      # news sites
        'research': 0,  # .edu, .org
        'tech': 0       # tech blogs, platforms
    }

    news_keywords = ['news', 'forbes', 'techcrunch', 'wired', 'businessinsider']
    research_keywords = ['.edu', '.org', 'research', 'institute']
    tech_keywords = ['blog', 'medium', 'dev', 'tech']

    for url in sources:
        url_lower = url.lower()

        if any(kw in url_lower for kw in news_keywords):
            domains['news'] += 1
        elif any(kw in url_lower for kw in research_keywords):
            domains['research'] += 1
        elif any(kw in url_lower for kw in tech_keywords):
            domains['tech'] += 1
        else:
            domains['industry'] += 1

    # Calculate diversity score
    non_zero_categories = sum(1 for v in domains.values() if v > 0)
    diversity_score = int((non_zero_categories / 4) * 100)

    return {
        'total': len(sources),
        'domains': domains,
        'diversity_score': diversity_score,
        'top_sources': sources[:5]
    }


def _extract_quality_metrics(result: Dict) -> Dict:
    """Extract quality indicators for charts"""

    confidence = result['confidence_score']
    source_count = result['num_sources_analyzed']

    # Calculate different quality metrics
    metrics = {
        'data_quality': min(int((source_count / 20) * 100), 100),  # Based on source count
        'confidence': int(confidence * 100),
        'coverage': min(int((len(result['report']) / 3000) * 100), 100),  # Based on report depth
        'recency': 85  # Assume recent data (could be enhanced)
    }

    # Overall quality score (average)
    metrics['overall'] = int(sum(metrics.values()) / len(metrics))

    return metrics


def _extract_key_insights(report: str) -> List[str]:
    """Extract key insights/takeaways from report"""

    insights = []

    # Extract from Executive Summary
    exec_summary = re.search(
        r'##\s+Executive Summary(.*?)(?=##|\Z)',
        report,
        re.DOTALL
    )

    if exec_summary:
        summary_text = exec_summary.group(1).strip()
        # Split into sentences and take first 3
        sentences = re.split(r'[.!?]+', summary_text)
        insights.extend([s.strip() for s in sentences[:3] if s.strip()])

    # Extract from Strategic Recommendations
    recommendations = re.search(
        r'##\s+Strategic Recommendations(.*?)(?=##|\Z)',
        report,
        re.DOTALL
    )

    if recommendations:
        rec_text = recommendations.group(1)
        # Find numbered/bulleted items
        rec_items = re.findall(r'(?:\d+\.|[•\-])\s+\*\*([^*]+)\*\*', rec_text)
        insights.extend(rec_items[:3])

    return insights[:5]  # Return top 5 insights


def _extract_recommendations(report: str) -> List[Dict]:
    """Extract strategic recommendations for action items"""

    recommendations = []

    # Find recommendations section
    rec_section = re.search(
        r'##\s+Strategic Recommendations(.*?)(?=##|\Z)',
        report,
        re.DOTALL
    )

    if rec_section:
        rec_text = rec_section.group(1)

        # Find numbered recommendations
        rec_pattern = r'(\d+)\.\s+\*\*([^*]+)\*\*(.*?)(?=\d+\.\s+\*\*|\Z)'
        matches = re.findall(rec_pattern, rec_text, re.DOTALL)

        for number, title, description in matches[:5]:
            recommendations.append({
                'priority': int(number),
                'title': title.strip(),
                'description': description.strip()[:150],  # First 150 chars
                'status': 'pending'  # Can be updated by user
            })

    return recommendations


# Chart configuration helpers
def get_chart_configs(metrics: Dict) -> Dict:
    """
    Generate chart.js / recharts compatible configurations
    """

    configs = {}

    # 1. Confidence Score Gauge Chart
    configs['confidence_gauge'] = {
        'type': 'gauge',
        'data': {
            'value': metrics['overview']['confidence_score'],
            'max': 100,
            'label': metrics['overview']['quality_label']
        },
        'colors': {
            'good': metrics['overview']['quality_color']
        }
    }

    # 2. Competitor Comparison Bar Chart
    if metrics['competitors']['count'] > 0:
        configs['competitor_chart'] = {
            'type': 'bar',
            'data': {
                'labels': [c['name'] for c in metrics['competitors']['competitors']],
                'datasets': [{
                    'label': 'Number of Strategies',
                    'data': [c['strategy_count'] for c in metrics['competitors']['competitors']],
                    'backgroundColor': '#3b82f6'
                }]
            }
        }

    # 3. Source Distribution Pie Chart
    configs['source_distribution'] = {
        'type': 'pie',
        'data': {
            'labels': ['Industry Sites', 'News Sources', 'Research', 'Tech Blogs'],
            'datasets': [{
                'data': [
                    metrics['sources']['domains']['industry'],
                    metrics['sources']['domains']['news'],
                    metrics['sources']['domains']['research'],
                    metrics['sources']['domains']['tech']
                ],
                'backgroundColor': ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6']
            }]
        }
    }

    # 4. Quality Metrics Radar Chart
    configs['quality_radar'] = {
        'type': 'radar',
        'data': {
            'labels': ['Data Quality', 'Confidence', 'Coverage', 'Recency'],
            'datasets': [{
                'label': 'Quality Score',
                'data': [
                    metrics['quality']['data_quality'],
                    metrics['quality']['confidence'],
                    metrics['quality']['coverage'],
                    metrics['quality']['recency']
                ],
                'backgroundColor': 'rgba(59, 130, 246, 0.2)',
                'borderColor': '#3b82f6',
                'borderWidth': 2
            }]
        }
    }

    # 5. Trend Impact Chart
    if metrics['trends']['count'] > 0:
        configs['trends_chart'] = {
            'type': 'horizontalBar',
            'data': {
                'labels': [t['name'] for t in metrics['trends']['trends']],
                'datasets': [{
                    'label': 'Impact Level',
                    'data': [3 if t['impact'] == 'High' else 2 for t in metrics['trends']['trends']],
                    'backgroundColor': ['#10b981' if t['impact'] == 'High' else '#3b82f6'
                                       for t in metrics['trends']['trends']]
                }]
            }
        }

    return configs


# Example usage and testing
if __name__ == "__main__":
    import json
    from main import research_market_intelligence

    print("Testing dashboard metrics extraction...\n")

    # Run a sample research
    result = research_market_intelligence(
        "Who are the top competitors in B2B SaaS marketing?"
    )

    # Extract metrics
    metrics = extract_dashboard_metrics(result)

    # Display metrics
    print("="*80)
    print("DASHBOARD METRICS")
    print("="*80)

    print("\n📊 OVERVIEW:")
    print(f"  Confidence: {metrics['overview']['confidence_score']}%")
    print(f"  Quality: {metrics['overview']['quality_label']}")
    print(f"  Sources: {metrics['overview']['sources_analyzed']}")

    print("\n🏢 COMPETITORS:")
    print(f"  Count: {metrics['competitors']['count']}")
    for comp in metrics['competitors']['competitors'][:3]:
        print(f"  {comp['rank']}. {comp['name']} ({comp['strategy_count']} strategies)")

    print("\n📈 TRENDS:")
    print(f"  Count: {metrics['trends']['count']}")
    for trend in metrics['trends']['trends']:
        print(f"  {trend['rank']}. {trend['name']} ({trend['impact']} impact)")

    print("\n🌐 SOURCE DISTRIBUTION:")
    for domain, count in metrics['sources']['domains'].items():
        print(f"  {domain.capitalize()}: {count}")
    print(f"  Diversity Score: {metrics['sources']['diversity_score']}%")

    print("\n⭐ QUALITY METRICS:")
    for metric, score in metrics['quality'].items():
        print(f"  {metric.replace('_', ' ').title()}: {score}%")

    print("\n💡 KEY INSIGHTS:")
    for i, insight in enumerate(metrics['insights'][:3], 1):
        print(f"  {i}. {insight[:80]}...")

    print("\n" + "="*80)

    # Save chart configs
    chart_configs = get_chart_configs(metrics)
    print("\n📊 Chart configurations generated:")
    for chart_name in chart_configs.keys():
        print(f"  ✓ {chart_name}")

    # Export as JSON for frontend
    output = {
        'metrics': metrics,
        'charts': chart_configs
    }

    with open('dashboard_data.json', 'w') as f:
        json.dump(output, f, indent=2)

    print("\n✅ Dashboard data saved to: dashboard_data.json")
    print("   Person A can use this JSON for charts!\n")
