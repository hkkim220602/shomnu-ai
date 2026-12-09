# 서비스는 OOP로 짠다
import csv
import logging
from pathlib import Path

from ..model.titanic_model import TitanicStatistic, TitanicStatisticsPayload

DATA_DIR = Path(__file__).resolve().parents[1] / "data"
logger = logging.getLogger(__name__)


# self는 TitanicService을 가리킨다.
class TitanicService:
    @staticmethod
    def _read_csv(filename: str) -> list[dict[str, str]]:
        with (DATA_DIR / filename).open(encoding="utf-8-sig", newline="") as csv_file:
            return list(csv.DictReader(csv_file))

    def extract_train_data(self) -> list[dict[str, str]]:
        rows = self._read_csv("train.csv")
        logger.info("타이타닉 학습 데이터 행 수: %d", len(rows))
        return rows

    def get_statistics(self) -> TitanicStatisticsPayload:
        train_rows = self.extract_train_data()
        train_count = len(train_rows)
        test_count = len(self._read_csv("test.csv"))
        outcomes = [row["Survived"] for row in train_rows]

        if not outcomes or set(outcomes) - {"0", "1"}:
            raise ValueError("학습 데이터의 생존 여부는 0 또는 1이어야 합니다.")

        survivor_count = outcomes.count("1")
        survival_rate = survivor_count / train_count

        return TitanicStatisticsPayload(
            statistics=[
                TitanicStatistic(label="학습 데이터", value=f"{train_count}명"),
                TitanicStatistic(label="테스트 데이터", value=f"{test_count}명"),
                TitanicStatistic(label="학습 데이터 생존자", value=f"{survivor_count}명"),
                TitanicStatistic(label="학습 데이터 생존율", value=f"{survival_rate:.1%}"),
            ]
        )


if __name__ == "__main__":
    logging.basicConfig(level=logging.INFO)
    TitanicService().extract_train_data()
