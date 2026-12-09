# 칸트롤러는 FP로 짠다.
from fastapi import APIRouter

from ..model.titanic_model import TitanicPayload, TitanicStatisticsPayload
from ..service.titanic_service import TitanicService

router = APIRouter()
titanic_service = TitanicService()


@router.get("/titanic")
async def get_titanic_data():
    return {"message": "Hello, Titanic!"}


@router.post("/titanic")
async def receive_titanic_payload(payload: TitanicPayload):
    return {"status": "received", "payload": payload}


@router.get("/titanic/statistics")
def get_titanic_statistics() -> TitanicStatisticsPayload:
    return titanic_service.get_statistics()
