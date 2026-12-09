import logging

from fastapi import APIRouter
from pydantic import BaseModel

from ..service.titanic_service import TitanicSevice

router = APIRouter()
logger = logging.getLogger(__name__)


class TitanicCount(BaseModel):
    count: int
    test_count: int
    train_survivor_count: int
    train_survival_rate_percent: float | None


@router.get("/titanic")
def get_titanic() -> TitanicCount:
    statistics = TitanicCount.model_validate(TitanicSevice().extract_train_data())
    logger.info("Titanic controller validated statistics: %s", statistics.model_dump_json())
    return statistics


if __name__ == "__main__":
    logging.basicConfig(level=logging.INFO)
    print(get_titanic().model_dump_json())
