from transformers import AutoTokenizer, AutoModelForSequenceClassification
import torch


class SentimentAnalyzer:
    def __init__(self):
        self.model_name = "distilbert-base-uncased-finetuned-sst-2-english"
        self.tokenizer = AutoTokenizer.from_pretrained(self.model_name)
        self.model = AutoModelForSequenceClassification.from_pretrained(
            self.model_name, 
            num_labels=2, 
            ignore_mismatched_sizes=True
        )
        self.model.eval()  # Set model to evaluation mode

    def predict(self, text):
        # Tokenize the input
        inputs = self.tokenizer(text, return_tensors="pt", truncation=True, padding=True)
        
        # Make prediction
        with torch.no_grad():
            outputs = self.model(**inputs)
            probs = torch.nn.functional.softmax(outputs.logits, dim=-1)
            prediction = torch.argmax(probs, dim=-1).item()
            
        # Prepare results
        sentiment = "Positive" if prediction == 1 else "Negative"
        emoji = "😊" if prediction == 1 else "😞"
        confidence = round(probs[0][prediction].item() * 100, 2)
        explanation = "This review expresses a positive opinion about the movie." if prediction == 1 else "This review expresses a negative opinion about the movie."
        
        return {
            "sentiment": sentiment,
            "emoji": emoji,
            "confidence": confidence,
            "explanation": explanation,
            "review": text
        }
