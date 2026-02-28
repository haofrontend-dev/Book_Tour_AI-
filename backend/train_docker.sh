#!/bin/bash
# Script to run DialoGPT training in Docker

echo "🚀 Starting DialoGPT Training in Docker..."
echo "=========================================="

# Check if GPU is available
if command -v nvidia-smi &> /dev/null; then
    echo "✅ GPU detected"
    GPU_FLAG="--gpus all"
else
    echo "⚠️  No GPU detected - training will run on CPU (slower)"
    GPU_FLAG=""
fi

# Build training image
echo ""
echo "📦 Building training image..."
docker-compose build training

# Run training
echo ""
echo "🎯 Starting training..."
echo "   - Dataset: 2,051 samples"
echo "   - Epochs: 3"
echo "   - Batch size: 4"
echo ""

docker-compose --profile training up training

echo ""
echo "✅ Training completed!"
echo "📁 Model saved to: ./models/dialogpt-nhatrang-tour/final_model"
echo ""
echo "Next steps:"
echo "1. Update llm_service.py: llm_service = LLMService(use_dialogpt=True)"
echo "2. Restart backend: docker-compose restart backend"
