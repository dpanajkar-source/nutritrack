"""Basic unit tests for calorie_service.
"""
import pytest
from app.services import calorie_service
from unittest.mock import patch

FAKE_RESPONSE = {
    "foods": [
        {
            "description": "Test Food",
            "foodNutrients": [
                {"nutrientName": "Energy", "value": 200},
                {"nutrientName": "Protein", "value": 10},
                {"nutrientName": "Carbohydrate, by difference", "value": 30},
                {"nutrientName": "Total lipid (fat)", "value": 5}
            ]
        }
    ]
}


def fake_get(*args, **kwargs):
    class R:
        def json(self): return FAKE_RESPONSE
    return R()


@patch('app.services.calorie_service.requests.get', side_effect=fake_get)
def test_fetch_and_match(mock_get):
    res, cached = calorie_service.fetch_and_match("test food")
    assert res["matched_dish"] == "Test Food"
    assert res["calories_per_serving"] == 200
    assert res["protein_per_serving"] == 10
