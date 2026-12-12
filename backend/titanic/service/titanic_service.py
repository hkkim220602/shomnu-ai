import logging
from typing import Literal

from ..model.passenger import Passenger
from ..model.titanic_model import TitanicModel

logger = logging.getLogger(__name__)

PassengerDataset = Literal["train", "test", "survivors"]


def _optional_float(value: str) -> float | None:
    return float(value) if value else None


def _to_passenger(row: dict[str, str]) -> Passenger:
    survived = row.get("Survived", "")
    return Passenger(
        passenger_id=int(row["PassengerId"]),
        survived=int(survived) if survived else None,
        pclass=int(row["Pclass"]),
        name=row["Name"],
        gender=row["Sex"],
        age=_optional_float(row["Age"]),
        sib_sp=int(row["SibSp"]),
        parch=int(row["Parch"]),
        ticket=row["Ticket"],
        fare=_optional_float(row["Fare"]),
        cabin=row["Cabin"] or None,
        embarked=row["Embarked"] or None,
    )


class TitanicService:
    def get_passengers(self, dataset: PassengerDataset) -> list[Passenger]:
        model = TitanicModel()
        rows = model.extract_test_data() if dataset == "test" else model.extract_train_data()
        if dataset == "survivors":
            rows = [row for row in rows if row["Survived"] == "1"]
        return [_to_passenger(row) for row in rows]

    def extract_train_data(self) -> dict[str, int | float | None]:
        model = TitanicModel()
        train_rows = model.extract_train_data()
        count = len(train_rows)
        survivors = sum(row["Survived"] == "1" for row in train_rows)
        statistics = {
            "count": count,
            "test_count": len(model.extract_test_data()),
            "train_survivor_count": survivors,
            "train_survival_rate_percent": round(survivors * 100 / count, 2) if count else None,
        }
        logger.info("Titanic dataset statistics: %s", statistics)
        return statistics

    def predict_survival(self, sex: str, age: float, passenger_class: int) -> float:
        neighbors = []
        for row in TitanicModel().extract_train_data():
            if row["Sex"] != sex or row["Pclass"] != str(passenger_class):
                continue
            if not row["Age"] or row["Survived"] not in {"0", "1"}:
                continue
            neighbors.append((abs(float(row["Age"]) - age), int(row["Survived"])))

        if not neighbors:
            raise ValueError("No labeled Titanic passengers match the prediction inputs")

        neighbors.sort()
        # Include every passenger tied at the 15th neighbor's age distance.
        cutoff = neighbors[min(15, len(neighbors)) - 1][0]
        outcomes = [survived for distance, survived in neighbors if distance <= cutoff]
        return round(sum(outcomes) * 100 / len(outcomes), 2)


if __name__ == "__main__":
    logging.basicConfig(level=logging.INFO)
    TitanicService().extract_train_data()
