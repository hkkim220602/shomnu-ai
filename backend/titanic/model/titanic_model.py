import csv
from pathlib import Path


class TitanicModel:
    def extract_train_data(self) -> list[dict[str, str]]:
        return self._read_csv("train.csv")

    def extract_test_data(self) -> list[dict[str, str]]:
        return self._read_csv("test.csv")

    def _read_csv(self, filename: str) -> list[dict[str, str]]:
        path = Path(__file__).resolve().parents[1] / "data" / filename
        with path.open(encoding="utf-8-sig", newline="") as csv_file:
            return list(csv.DictReader(csv_file))
