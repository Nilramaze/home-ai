FROM ollama/ollama:latest

# Pull the model during build
RUN ollama serve & sleep 5 && ollama pull mistral && pkill ollama

# Default command
CMD ["serve"]