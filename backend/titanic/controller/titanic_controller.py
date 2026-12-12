from typing import Literal

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

from ..model.passenger import Passenger
from ..service.titanic_service import PassengerDataset, TitanicService

router = APIRouter(prefix="/titanic", tags=["titanic"])
service = TitanicService()


class SurvivalPredictionRequest(BaseModel):
    sex: Literal["male", "female"]
    age: float = Field(ge=0, le=120)
    passenger_class: Literal[1, 2, 3]


class SurvivalPredictionResponse(BaseModel):
    survival_probability_percent: float


def _passenger_to_dict(passenger: Passenger) -> dict:
    # Passenger 도메인 객체의 private 속성(_name 등)을 API 응답 키(name 등)로 변환
    return {key.lstrip("_"): value for key, value in vars(passenger).items()}


@router.get("")
def get_titanic() -> dict[str, int | float | None]:
    """학습/테스트 데이터 통계 (프론트: GET /api/titanic)"""
    return service.extract_train_data()


@router.post("", response_model=SurvivalPredictionResponse)
def predict_survival(request: SurvivalPredictionRequest) -> SurvivalPredictionResponse:
    """생존 가능성 예측 (프론트: POST /api/titanic)"""
    try:
        probability = service.predict_survival(request.sex, request.age, request.passenger_class)
    except ValueError as error:
        raise HTTPException(status_code=422, detail=str(error)) from error
    return SurvivalPredictionResponse(survival_probability_percent=probability)


@router.get("/passengers/{dataset}")
def get_passengers(dataset: PassengerDataset) -> dict:
    """승객 목록 (프론트: GET /api/titanic/passengers/{train|test|survivors})"""
    passengers = [_passenger_to_dict(p) for p in service.get_passengers(dataset)]
    return {"dataset": dataset, "count": len(passengers), "passengers": passengers}
