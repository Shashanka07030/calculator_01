import math
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

OPERATIONS = {
    "+": lambda a, b: a + b,
    "-": lambda a, b: a - b,
    "*": lambda a, b: a * b,
    "/": lambda a, b: a / b,
}


def error(message):
    return jsonify({"error": message}), 400


@app.post("/calculate")
def calculate():
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return error("Send the input as a JSON object.")

    try:
        a = float(data["a"])
        b = float(data["b"])
    except (KeyError, TypeError, ValueError, OverflowError):
        return error("Enter valid numbers in both fields.")

    if not (math.isfinite(a) and math.isfinite(b)):
        return error("Numbers must be finite.")

    op = data.get("op")
    if op not in ("+", "-", "*", "/"):
        return error("Choose +, -, * or /.")

    if op == "/" and b == 0:
        return error("Cannot divide by zero.")

    result = OPERATIONS[op](a, b)

    if not math.isfinite(result):
        return error("The result is too large.")
    if result < 0:
        return error("Negative results are not allowed.")

    # adding 0.0 turns -0.0 into 0.0
    return jsonify({"result": round(result, 10) + 0.0})


if __name__ == "__main__":
    app.run(port=5000, debug=True)
