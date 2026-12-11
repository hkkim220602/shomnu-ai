from fastapi import APIRouter
from ..service.titanic_service import TitanicService

router = APIRouter()
service = TitanicService().extract_train_data()


@router.post("/titanic")
def get_titanic() -> dict[str, int | float]:
    return TitanicService().extract_train_data()


@router.post("/titanic/train")
def get_train_passengers():
    return None


@router.post("/titanic/test")
def get_test_passengers():
    return None


@router.post("/titanic/surviors")
def get_surviors_passengers():
    return None
