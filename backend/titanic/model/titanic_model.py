# 모델은 OOP로 짠다
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field


class TitanicPayload(BaseModel):
    model_config = ConfigDict(extra="forbid")

    sex: Literal["female", "male"]
    age: int = Field(strict=True, ge=0, le=120)
    passenger_class: int = Field(strict=True, ge=1, le=3)


class TitanicStatistic(BaseModel):
    model_config = ConfigDict(extra="forbid")

    label: Literal["학습 데이터", "테스트 데이터", "학습 데이터 생존자", "학습 데이터 생존율"]
    value: str = Field(pattern=r"^(\d+명|\d+(\.\d+)?%)$")


class TitanicStatisticsPayload(BaseModel):
    model_config = ConfigDict(extra="forbid")

    statistics: list[TitanicStatistic] = Field(min_length=4, max_length=4)
