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


if __name__ == "__main__":
    logging.basicConfig(level=logging.INFO)
    TitanicSevice().extract_train_data()
