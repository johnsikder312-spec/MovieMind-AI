from flask import Flask, render_template, request, jsonify
from model import SentimentAnalyzer

app = Flask(__name__)

# Initialize the sentiment analyzer when the app starts
analyzer = SentimentAnalyzer()

# Store prediction history in memory (for demonstration purposes)
prediction_history = []

@app.route("/")
def index():
    return render_template("index.html", history=prediction_history)

@app.route("/predict", methods=["POST"])
def predict():
    try:
        review = request.form.get("review")
        if not review:
            return jsonify({"error": "Please enter a movie review"}), 400
        
        result = analyzer.predict(review)
        
        # Add to history
        prediction_history.insert(0, result)  # Insert at beginning to show latest first
        # Keep only last 10 predictions to avoid memory issues
        if len(prediction_history) > 10:
            prediction_history.pop()
        
        return jsonify(result)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route("/about")
def about():
    return render_template("about.html")

@app.route("/model-info")
def model_info():
    return render_template("model_info.html")

@app.route("/contact")
def contact():
    return render_template("contact.html")

@app.route("/team")
def team():
    return render_template("team.html")

@app.route("/docs")
def docs():
    return render_template("docs.html")

if __name__ == "__main__":
    app.run(debug=True)
