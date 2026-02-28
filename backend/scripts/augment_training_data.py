#!/usr/bin/env python3
"""
Data Augmentation Script - Tạo thêm variations để đạt 1000+ samples
Sử dụng các kỹ thuật:
1. Paraphrasing (thay đổi cách diễn đạt)
2. Adding context
3. Typos simulation (lỗi đánh máy phổ biến)
4. Mixed language (Việt-Anh)
"""

import json
import random
import re

# Synonym mappings for paraphrasing
SYNONYMS = {
    "giá": ["giá cả", "chi phí", "mức giá", "tiền"],
    "bao nhiêu": ["bao nhiêu tiền", "giá thế nào", "hết bao nhiêu"],
    "tour": ["chuyến du lịch", "package", "gói tour"],
    "có gì": ["bao gồm gì", "gồm những gì", "được những gì"],
    "thời gian": ["thời lượng", "kéo dài", "diễn ra"],
    "đặt": ["book", "đăng ký", "mua"],
    "hủy": ["cancel", "không đi nữa", "huỷ bỏ"],
    "thanh toán": ["payment", "trả tiền", "pay"],
}

# Common typos
TYPO_PATTERNS = {
    "thế nào": ["the nao", "thê nào", "thế naò"],
    "bao nhiêu": ["bao nhieu", "bn", "bnhiu"],
    "giá": ["gia", "giá"],
    "được": ["duoc", "dc"],
    "không": ["khong", "k", "ko"],
    "có": ["co", "c"],
}

# Contextual prefixes
CONTEXT_PREFIXES = [
    "Tôi muốn hỏi, ",
    "Cho tôi biết, ",
    "Bạn ơi, ",
    "Mình muốn biết, ",
    "Có ai biết ",
    "Xin hỏi, ",
]

# Contextual suffixes
CONTEXT_SUFFIXES = [
    " được không?",
    " ạ?",
    " nhé?",
    " không bạn?",
    " vậy?",
]

def load_base_data():
    """Load the generated base dataset"""
    with open("../data/training/dialogpt_training_data.json", "r", encoding="utf-8") as f:
        return json.load(f)

def paraphrase_question(question):
    """Generate paraphrased versions using synonym replacement"""
    variations = [question]
    
    for word, synonyms in SYNONYMS.items():
        if word in question.lower():
            for syn in synonyms[:2]:  # Limit to 2 synonyms per word
                new_q = re.sub(rf'\b{word}\b', syn, question, flags=re.IGNORECASE)
                if new_q not in variations:
                    variations.append(new_q)
    
    return variations[:3]  # Return max 3 variations

def add_context_variations(question):
    """Add contextual prefixes/suffixes"""
    variations = []
    
    # Add prefix
    if random.random() < 0.3:
        prefix = random.choice(CONTEXT_PREFIXES)
        # Lowercase first char after prefix
        q_lower = question[0].lower() + question[1:]
        variations.append(prefix + q_lower)
    
    # Add suffix
    if random.random() < 0.3 and not question.endswith("?"):
        suffix = random.choice(CONTEXT_SUFFIXES)
        variations.append(question + suffix)
    
    return variations

def add_typo_version(question):
    """Generate version with common typos"""
    typo_version = question
    
    for correct, typos in TYPO_PATTERNS.items():
        if correct in typo_version.lower():
            if random.random() < 0.3:  # 30% chance to apply typo
                typo = random.choice(typos)
                typo_version = re.sub(rf'\b{correct}\b', typo, typo_version, flags=re.IGNORECASE)
    
    return typo_version if typo_version != question else None

def augment_dataset(base_data):
    """Apply all augmentation techniques"""
    augmented = []
    
    for item in base_data:
        question = item["question"]
        answer = item["answer"]
        
        # Keep original
        augmented.append(item)
        
        # Paraphrasing
        paraphrases = paraphrase_question(question)
        for pq in paraphrases[1:]:  # Skip first (original)
            augmented.append({"question": pq, "answer": answer})
        
        # Context variations
        context_vars = add_context_variations(question)
        for cv in context_vars:
            augmented.append({"question": cv, "answer": answer})
        
        # Typo version
        typo = add_typo_version(question)
        if typo:
            augmented.append({"question": typo, "answer": answer})
    
    return augmented

def add_multi_turn_conversations(base_data):
    """Create multi-turn conversation samples"""
    conversations = []
    
    # Example: Follow-up questions
    followups = [
        {
            "pattern": "giá",
            "followup": "Còn tour nào khác không?",
            "response": "Chúng tôi có nhiều tour khác. Bạn thích tour biển đảo hay tour tham quan?"
        },
        {
            "pattern": "Tour 3 Đảo",
            "followup": "Lịch trình như thế nào?",
            "response": "Sẽ tìm trong dữ liệu"  # Will be replaced
        },
        {
            "pattern": "giá",
            "followup": "Có giảm giá không?",
            "response": "Hiện chúng tôi đang có chương trình ưu đãi cho một số tour. Bạn quan tâm tour nào để tôi check giúp?"
        },
    ]
    
    return conversations

def main():
    print("🔄 Bắt đầu augmentation...")
    
    # Load base data
    base_data = load_base_data()
    print(f"📊 Loaded {len(base_data)} base samples")
    
    # Augment
    augmented_data = augment_dataset(base_data)
    print(f"✅ After augmentation: {len(augmented_data)} samples")
    
    # Remove duplicates
    seen = set()
    unique_data = []
    for item in augmented_data:
        key = item["question"].lower().strip()
        if key not in seen:
            seen.add(key)
            unique_data.append(item)
    
    print(f"🔍 After deduplication: {len(unique_data)} unique samples")
    
    # Shuffle
    random.shuffle(unique_data)
    
    # Save augmented dataset
    output_file = "../data/training/dialogpt_training_augmented.json"
    with open(output_file, "w", encoding="utf-8") as f:
        json.dump(unique_data, f, ensure_ascii=False, indent=2)
    
    # Also save as JSONL
    jsonl_file = output_file.replace(".json", ".jsonl")
    with open(jsonl_file, "w", encoding="utf-8") as f:
        for item in unique_data:
            f.write(json.dumps(item, ensure_ascii=False) + "\n")
    
    print(f"\n🎉 HOÀN THÀNH!")
    print(f"📁 Saved {len(unique_data)} augmented samples to:")
    print(f"   - {output_file}")
    print(f"   - {jsonl_file}")

if __name__ == "__main__":
    main()
