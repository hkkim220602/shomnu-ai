import logging
from typing import Literal

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, ConfigDict, Field

from ..service.titanic_service import TitanicSevice

router = APIRouter()
logger = logging.getLogger(__name__)


class TitanicCount(BaseModel):
    count: int
    test_count: int
    train_survivor_count: int
    train_survival_rate_percent: float | None


class TitanicPredictionRequest(BaseModel):
    model_config = ConfigDict(strict=True, extra="forbid")

    sex: Literal["female", "male"]
    age: float = Field(ge=0, le=120)
    passenger_class: int = Field(ge=1, le=3)


class TitanicPredictionResponse(BaseModel):
    survival_probability_percent: float = Field(ge=0, le=100)


@router.get("/titanic")
def get_titanic() -> TitanicCount:
    statistics = TitanicCount.model_validate(TitanicSevice().extract_train_data())
    logger.info("Titanic controller validated statistics: %s", statistics.model_dump_json())
    return statistics


@router.post("/titanic")
def predict_titanic(passenger: TitanicPredictionRequest) -> TitanicPredictionResponse:
    try:
        probability = TitanicSevice().predict_survival(
            passenger.sex, passenger.age, passenger.passenger_class
        )
    except (OSError, ValueError):
        logger.exception("Titanic prediction failed")
        raise HTTPException(status_code=503, detail="Titanic prediction is unavailable.")

    return TitanicPredictionResponse(survival_probability_percent=probability)


if __name__ == "__main__":
    logging.basicConfig(level=logging.INFO)
    print(get_titanic().model_dump_json())
