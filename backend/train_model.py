from sklearn.ensemble import RandomForestClassifier
from sklearn.datasets import load_iris
import joblib

# Load dataset
data = load_iris()

# Create model
model = RandomForestClassifier()

# Train model
model.fit(data.data, data.target)

# Save model
joblib.dump(model, "model.pkl")

print("Model saved successfully!")