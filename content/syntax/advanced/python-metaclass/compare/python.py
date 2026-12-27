class Registry(type):
    classes = {}

    def __new__(mcls, name, bases, namespace):
        cls = super().__new__(mcls, name, bases, namespace)
        if bases:  # 부모가 있는 것만 등록
            Registry.classes[name.lower()] = cls
        return cls

    def __len__(cls):  # 클래스 자체에 len()을 쓸 수 있게
        return len(cls.fields)

class Model(metaclass=Registry):
    fields = ()

class User(Model):
    fields = ("name", "age")

print(Registry.classes, len(User))
print(type(User), type(type))

Point = type("Point", (), {"x": 1, "double": lambda self: self.x * 2})  # class 없이 만들기
print(Point().double())

class Plugin:  # 더 쉬운 방법
    names = []
    def __init_subclass__(cls, **kwargs):
        super().__init_subclass__(**kwargs)
        Plugin.names.append(cls.__name__)

class Search(Plugin): ...
class Export(Plugin): ...
print(Plugin.names)
