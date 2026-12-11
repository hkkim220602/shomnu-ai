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
        # 승선항구 결측은 S로 판단
        if self._embarked is None:
            return 1
        return {"S": 1, "C": 2, "Q": 3}[self._embarked]

    def encode_fare(self) -> int:
        # train.csv 운임의 3분위 경계값: 상 1, 중 2, 하 3 (운임 결측은 하 3으로 판단)
        if self._fare is None:
            return 3
        if self._fare > 26.0:
            return 1
        if self._fare > 8.6625:
            return 2
        return 3

    def encode_title(self) -> int:
        # Mr 1, Miss 2(Ms·Mlle 포함), Mrs 3(Mme 포함), Master 4,
        # 성직자 5(Rev), 의사·박사·군인 6(Dr·Col·Major·Capt), 귀족 7(Sir·Lady·the Countess·Don·Dona·Jonkheer)
        title = self._name.split(",")[1].split(".")[0].strip()
        title_codes = {
            "Mr": 1,
            "Miss": 2,
            "Ms": 2,
            "Mlle": 2,
            "Mrs": 3,
            "Mme": 3,
            "Master": 4,
            "Rev": 5,
            "Dr": 6,
            "Col": 6,
            "Major": 6,
            "Capt": 6,
            "Sir": 7,
            "Lady": 7,
            "the Countess": 7,
            "Don": 7,
            "Dona": 7,
            "Jonkheer": 7,
        }
        return title_codes[title]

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
