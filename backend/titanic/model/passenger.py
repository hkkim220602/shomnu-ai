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

    @property
    def passenger_id(self) -> int:
        return self._passenger_id

    @passenger_id.setter
    def passenger_id(self, value: int) -> None:
        self._passenger_id = value

    @property
    def survived(self) -> int | None:
        return self._survived

    @survived.setter
    def survived(self, value: int | None) -> None:
        self._survived = value

    @property
    def pclass(self) -> int:
        return self._pclass

    @pclass.setter
    def pclass(self, value: int) -> None:
        self._pclass = value

    @property
    def name(self) -> str:
        return self._name

    @name.setter
    def name(self, value: str) -> None:
        self._name = value

    @property
    def gender(self) -> str:
        return self._gender

    @gender.setter
    def gender(self, value: str) -> None:
        self._gender = value

    @property
    def age(self) -> float | None:
        return self._age

    @age.setter
    def age(self, value: float | None) -> None:
        self._age = value

    @property
    def sib_sp(self) -> int:
        return self._sib_sp

    @sib_sp.setter
    def sib_sp(self, value: int) -> None:
        self._sib_sp = value

    @property
    def parch(self) -> int:
        return self._parch

    @parch.setter
    def parch(self, value: int) -> None:
        self._parch = value

    @property
    def ticket(self) -> str:
        return self._ticket

    @ticket.setter
    def ticket(self, value: str) -> None:
        self._ticket = value

    @property
    def fare(self) -> float | None:
        return self._fare

    @fare.setter
    def fare(self, value: float | None) -> None:
        self._fare = value

    @property
    def cabin(self) -> str | None:
        return self._cabin

    @cabin.setter
    def cabin(self, value: str | None) -> None:
        self._cabin = value

    @property
    def embarked(self) -> str | None:
        return self._embarked

    @embarked.setter
    def embarked(self, value: str | None) -> None:
        self._embarked = value
