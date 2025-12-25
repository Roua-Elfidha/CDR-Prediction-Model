from flask import Flask, request, jsonify, render_template
from flask_cors import CORS
import joblib
import pandas as pd
import sys

# ----------------------------
# 1️⃣ Initialisation de l'application
# ----------------------------

app = Flask(__name__)
CORS(app)

try:
    # Chemins vers les fichiers du modèle
    model_path = "C:\\Users\\elfid\\Desktop\\projetML\\backend\\random_forest_pipeline.pkl"
    features_path = "C:\\Users\\elfid\\Downloads\\features (1).pkl"

    # Chargement du modèle et des features
    model = joblib.load(model_path)
    features = joblib.load(features_path)

    print("✅ Modèle et features chargés avec succès.")

except FileNotFoundError:
    print("❌ ERREUR: Les fichiers du modèle n'ont pas été trouvés.")
    sys.exit(1)

except Exception as e:
    print(f"❌ ERREUR lors du chargement: {e}")
    sys.exit(1)


# ----------------------------
# 4️⃣ API de prédiction
# ----------------------------
@app.route("/predict", methods=["POST"])
def predict():
    """
    Réceptionne le JSON du frontend, applique le modèle, renvoie la prédiction.
    """
    data = request.get_json()

    if not data:
        return jsonify({"error": "Aucune donnée reçue."}), 400

    try:
        # Features dans le bon ordre
        input_data = pd.DataFrame([[data.get(f) for f in features]], columns=features)

        # Prédiction avec le pipeline complet
        pred_result = model.predict(input_data)
        pred = float(pred_result[0])

        return jsonify({"prediction_CDR": pred})

    except Exception as e:
        print(f"Erreur lors de la prédiction: {e}")
        return jsonify({"error": str(e)}), 400


# ----------------------------
# 5️⃣ Lancer le serveur
# ----------------------------
if __name__ == "__main__":
    app.run(debug=True, port=5000)
