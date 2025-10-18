
from flask import Flask, request, jsonify
from sklearn.linear_model import LinearRegression
import numpy as np

app = Flask(__name__)

# Modelo mínimo (hardcoded demo). Entrena una línea simple por rol.
role_factor = {
    "developer": 1.0,
    "qa": 0.8,
    "tech lead": 1.2,
    "devops": 1.1,
    "ux": 0.7
}

@app.post("/predict")
def predict():
    data = request.get_json(force=True) or {}
    rol = (data.get("rol") or "developer").lower()
    proyectos_activos = int(data.get("proyectos_activos") or 1)
    seniority = float(data.get("seniority", 1))  # 1 junior, 2 mid, 3 senior

    base = 25  # horas semana base
    factor = role_factor.get(rol, 1.0)
    pred = base * factor * (1 + (seniority-1)*0.2) * (1 + (proyectos_activos-1)*0.1)
    return jsonify({"prediccion_horas_semana": round(pred, 1)}), 200

@app.get("/health")
def health():
    return jsonify({"ok": True})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5001)
