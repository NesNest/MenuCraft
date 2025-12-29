from fastapi import FastAPI

@app.post("/week")
def post_week():
    week = {"week_id": 1, "meals": [{"day": "Monday", "meal": "Pasta"}, {"day": "Tuesday", "meal": "Tacos"}]}
    return week