import logging

from ..model.titanic_model import TitanicModel

logger = logging.getLogger(__name__)


class TitanicSevice:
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
    TitanicSevice().extract_train_data()
