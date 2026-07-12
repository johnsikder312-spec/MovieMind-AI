# MovieMind AI

AI-powered movie review sentiment analyzer using Hugging Face DistilBERT.

## Features

- 🎬 Real-time movie review sentiment analysis
- 😊 Positive / 😞 Negative sentiment classification
- 📊 Confidence score with visual progress bar
- 📜 Prediction history
- 🌙 Dark / Light mode toggle
- 📱 Responsive design for all devices
- 📚 Multiple pages (Home, About, Model Info, Team, Contact, Docs)

## Tech Stack

- **Backend**: Flask, Python
- **AI/ML**: Hugging Face Transformers, PyTorch, Datasets
- **Frontend**: HTML5, CSS3, Bootstrap 5, JavaScript

## Installation

1. Clone the repository
2. Install dependencies: `pip install -r requirements.txt`
3. (Optional) If you have trained model files, place them in the `results/` directory
4. Run the app: `python app.py`
5. Open your browser and go to `http://localhost:5000`

**Note**: The `results/` directory (containing large model checkpoints) is not included in this repo due to file size limits.

## Project Structure

```
MovieMind-AI/
├── app.py                 # Flask application
├── model.py               # AI model wrapper
├── requirements.txt       # Dependencies
├── static/
│   ├── css/
│   │   └── style.css      # Custom styles
│   └── js/
│       └── script.js      # Client-side JavaScript
├── templates/
│   ├── base.html          # Base template
│   ├── index.html         # Homepage
│   ├── about.html         # About page
│   ├── model_info.html    # Model info page
│   ├── contact.html       # Contact page
│   ├── team.html          # Team page
│   └── docs.html          # Documentation page
└── results/               # Model checkpoint directory
```

## License

MIT
