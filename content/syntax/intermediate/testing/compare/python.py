import sys
import unittest


def grade(score: int) -> str:
    if not 0 <= score <= 100:
        raise ValueError("점수는 0~100")
    return "A" if score >= 90 else "B" if score >= 80 else "C"


class GradeTest(unittest.TestCase):
    def test_boundaries(self):  # 이름이 test로 시작해야 실행된다
        for score, want in [(100, "A"), (90, "A"), (89, "B"), (80, "B"), (0, "C")]:
            with self.subTest(score=score):
                self.assertEqual(grade(score), want)

    def test_out_of_range(self):  # 예외가 나는지도 확인한다
        with self.assertRaises(ValueError):
            grade(101)


runner = unittest.TextTestRunner(stream=sys.stdout, verbosity=2)
runner.run(unittest.defaultTestLoader.loadTestsFromTestCase(GradeTest))
