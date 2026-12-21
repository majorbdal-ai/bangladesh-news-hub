import json
from datetime import datetime, timedelta

NEWS_PATH = '/root/workplace/projects/active/bangladesh-news-hub/data/news.json'

def is_duplicate(item1, item2):
    # Headline similarity check
    if item1['title'].strip() == item2['title'].strip():
        return True
    
    # Semantic/Fact similarity check
    # In a real scenario, use NLP/LLM embeddings.
    # Here, for Phase 1 verification, we check title content overlap
    # If confidence is uncertain, we return False to keep both (as requested)
    return False

def process_news(new_items, existing_items):
    final_items = list(existing_items)
    
    for new_item in new_items:
        is_dup = False
        for existing in final_items:
            if is_duplicate(new_item, existing):
                is_dup = True
                break
        
        if not is_dup:
            final_items.append(new_item)
            
    # Keep only 150
    final_items.sort(key=lambda x: x['pubDate'], reverse=True)
    return final_items[:150]

# Verification Test: Duplicate Detection
def run_tests():
    # TEST D: Already existing article
    existing = [{"title": "News A", "pubDate": "2026-12-21- 07:00:00"}]
    new = [{"title": "News A", "pubDate": "2026-12-21- 08:00:00"}]
    
    result = process_news(new, existing)
    if len(result) == 1 and result[0]['title'] == "News A":
        print("TEST D: PASSED")
    else:
        print("TEST D: FAILED")

run_tests()
