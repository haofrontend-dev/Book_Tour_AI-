#!/usr/bin/env python3
"""
Expand dataset to 1000+ by creating more variations
"""

import json
import random

# Load current
with open("../data/training/dialogpt_training_final.json", "r", encoding="utf-8") as f:
    current = json.load(f)

# Create more variations from existing questions
expanded = list(current)  # Keep originals

# Question transformations
transformations = [
    (lambda q: f"Cho em hỏi {q.lower()}", 0.3),
    (lambda q: f"Anh ơi, {q.lower()}", 0.3),
    (lambda q: f"Chị ơi, {q.lower()}", 0.3),
    (lambda q: f"Mình muốn biết {q.lower()}", 0.3),
    (lambda q: f"Bạn có thể cho biết {q.lower()}", 0.3),
    (lambda q: q.replace("?", " không?") if not q.endswith("?") else q, 0.4),
    (lambda q: q.replace("không?", "được không?"), 0.3),
    (lambda q: q.replace("bao nhiêu?", "giá bao nhiêu?"), 0.4),
    (lambda q: q.replace("Tour ", "tour "), 0.5),
]

for item in current:
    question = item["question"]
    answer = item["answer"]
    
    # Apply transformations
    for transform, prob in transformations:
        if random.random() < prob:
            try:
                new_q = transform(question)
                if new_q != question and len(new_q) > 5:
                    expanded.append({"question": new_q, "answer": answer})
            except:
                pass

# Deduplicate
seen = set()
unique = []
for item in expanded:
    key = item["question"].lower().strip()
    if key not in seen:
        seen.add(key)
        unique.append(item)

random.shuffle(unique)

# Save
final_file = "../data/training/dialogpt_training_1000plus.json"
jsonl_file = final_file.replace(".json", ".jsonl")

with open(final_file, "w", encoding="utf-8") as f:
    json.dump(unique, f, ensure_ascii=False, indent=2)

with open(jsonl_file, "w", encoding="utf-8") as f:
    for item in unique:
        f.write(json.dumps(item, ensure_ascii=False) + "\n")

print(f"🚀 EXPANDED DATASET:")
print(f"📊 Total: {len(unique)} samples")
print(f"📁 Saved to {final_file}")
