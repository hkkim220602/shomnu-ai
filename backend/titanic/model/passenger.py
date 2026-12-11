class Passenger:

    def __init__(
        self,
        passenger_id: int,
        survived: int | None,
        pclass: int,
        name: str,
        gender: str,
        age: float | None,
        sib_sp: int,
        parch: int,
        ticket: str,
        fare: float | None,
        cabin: str | None,
        embarked: str | None,
    ):
        self._passenger_id = passenger_id
        self._survived = survived
        self._pclass = pclass
        self._name = name
        self._gender = gender
        self._age = age
        self._sib_sp = sib_sp
        self._parch = parch
        self._ticket = ticket
        self._fare = fare
        self._cabin = cabin
        self._embarked = embarked

    def encode_gender(self) -> int:
        return {"male": 1, "female": 2}[self._gender]

    def encode_embarked(self) -> int:
        return {"S": 1, "C": 2, "Q": 3}[self._embarked]

    def encode_fare(self) -> int:
        # train.csv 운임의 3분위 경계값: 상 1, 중 2, 하 3
        if self._fare > 26.0:
            return 1
        if self._fare > 8.6625:
            return 2
        return 3

    def encode_age(self) -> int:
        # 나이 모름 0, 유아기 1(0~12), 청소년기 2(13~18), 청년 3(19~39), 중년 4(40~64), 노년 5(65~)
        if self._age is None:
            return 0
        if self._age < 13:
            return 1
        if self._age < 19:
            return 2
        if self._age < 40:
            return 3
        if self._age < 65:
            return 4
        return 5
