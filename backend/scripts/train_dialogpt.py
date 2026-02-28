#!/usr/bin/env python3
"""
Fine-tune DialoGPT-medium with Vietnamese tour dataset
Dataset: 2051 Q&A pairs from dialogpt_training_1000plus.jsonl

Requirements:
    pip install transformers torch datasets accelerate

Usage:
    python train_dialogpt.py --epochs 3 --batch_size 4
"""

import json
import torch
from torch.utils.data import Dataset
from transformers import (
    AutoTokenizer, 
    AutoModelForCausalLM,
    Trainer,
    TrainingArguments,
)
import argparse
import logging
from pathlib import Path

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

class TourDialogDataset(Dataset):
    """Dataset for DialoGPT fine-tuning"""
    
    def __init__(self, data_path, tokenizer, max_length=512):
        self.tokenizer = tokenizer
        self.max_length = max_length
        self.encodings = []
        
        logger.info(f"Loading dataset from {data_path}...")
        
        # Load JSONL data and encode
        with open(data_path, 'r', encoding='utf-8') as f:
            for line in f:
                item = json.loads(line)
                question = item['question']
                answer = item['answer']
                
                # DialoGPT format: concatenate question + answer with EOS
                conversation = f"{question}{tokenizer.eos_token}{answer}{tokenizer.eos_token}"
                
                # Tokenize
                encoded = tokenizer(
                    conversation,
                    max_length=self.max_length,
                    padding='max_length',
                    truncation=True,
                    return_tensors='pt'
                )
                
                self.encodings.append({
                    'input_ids': encoded['input_ids'].squeeze(),
                    'attention_mask': encoded['attention_mask'].squeeze(),
                    'labels': encoded['input_ids'].squeeze()
                })
        
        logger.info(f"Loaded {len(self.encodings)} training examples")
    
    def __len__(self):
        return len(self.encodings)
    
    def __getitem__(self, idx):
        return self.encodings[idx]


def train_dialogpt(args):
    """Main training function"""
    
    # Paths
    data_path = Path(args.data_path)
    output_dir = Path(args.output_dir)
    output_dir.mkdir(parents=True, exist_ok=True)
    
    logger.info("="*50)
    logger.info("DialoGPT Fine-tuning for Vietnamese Tour Chatbot")
    logger.info("="*50)
    
    # Load tokenizer and model
    logger.info("Loading DialoGPT-medium model and tokenizer...")
    tokenizer = AutoTokenizer.from_pretrained("microsoft/DialoGPT-medium")
    tokenizer.pad_token = tokenizer.eos_token
    
    model = AutoModelForCausalLM.from_pretrained("microsoft/DialoGPT-medium")
    logger.info(f"Model loaded: {model.config.model_type}")
    logger.info(f"Model parameters: {model.num_parameters():,}")
    
    # Prepare dataset
    logger.info(f"Loading training data from {data_path}...")
    train_dataset = TourDialogDataset(data_path, tokenizer, max_length=args.max_length)
    
    # Training arguments
    training_args = TrainingArguments(
        output_dir=str(output_dir),
        num_train_epochs=args.epochs,
        per_device_train_batch_size=args.batch_size,
        per_device_eval_batch_size=args.batch_size,
        warmup_steps=args.warmup_steps,
        weight_decay=0.01,
        logging_dir=str(output_dir / "logs"),
        logging_steps=50,
        save_steps=500,
        save_total_limit=3,
        learning_rate=args.learning_rate,
        fp16=torch.cuda.is_available(),  # Use mixed precision if GPU available
        dataloader_num_workers=2,
        report_to=["tensorboard"],
    )
    
    logger.info("Training arguments:")
    logger.info(f"  - Epochs: {args.epochs}")
    logger.info(f"  - Batch size: {args.batch_size}")
    logger.info(f"  - Learning rate: {args.learning_rate}")
    logger.info(f"  - Device: {'cuda' if torch.cuda.is_available() else 'cpu'}")
    logger.info(f"  - FP16: {training_args.fp16}")
    
    # Initialize Trainer
    trainer = Trainer(
        model=model,
        args=training_args,
        train_dataset=train_dataset,
    )
    
    # Train
    logger.info("Starting training...")
    trainer.train()
    
    # Save final model
    final_model_path = output_dir / "final_model"
    logger.info(f"Saving final model to {final_model_path}...")
    model.save_pretrained(final_model_path)
    tokenizer.save_pretrained(final_model_path)
    
    logger.info("="*50)
    logger.info("Training completed successfully!")
    logger.info(f"Model saved to: {final_model_path}")
    logger.info("="*50)
    
    return final_model_path


def main():
    parser = argparse.ArgumentParser(description="Fine-tune DialoGPT for Vietnamese tour chatbot")
    
    parser.add_argument(
        "--data_path",
        type=str,
        default="../data/training/dialogpt_training_1000plus.jsonl",
        help="Path to training data (JSONL format)"
    )
    
    parser.add_argument(
        "--output_dir",
        type=str,
        default="../models/dialogpt-nhatrang-tour",
        help="Output directory for model checkpoints"
    )
    
    parser.add_argument(
        "--epochs",
        type=int,
        default=3,
        help="Number of training epochs"
    )
    
    parser.add_argument(
        "--batch_size",
        type=int,
        default=4,
        help="Training batch size per device"
    )
    
    parser.add_argument(
        "--learning_rate",
        type=float,
        default=5e-5,
        help="Learning rate"
    )
    
    parser.add_argument(
        "--max_length",
        type=int,
        default=512,
        help="Maximum sequence length"
    )
    
    parser.add_argument(
        "--warmup_steps",
        type=int,
        default=100,
        help="Number of warmup steps"
    )
    
    args = parser.parse_args()
    
    # Train
    train_dialogpt(args)


if __name__ == "__main__":
    main()
