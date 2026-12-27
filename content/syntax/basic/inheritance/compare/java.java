import java.util.List;

public class Main {
    interface Shape { // 약속
        double area();

        default String show() { // 기본 구현
            return getClass().getSimpleName() + " " + area();
        }
    }

    static class Rect implements Shape {
        private final double w, h;

        Rect(double w, double h) {
            this.w = w;
            this.h = h;
        }

        @Override public double area() { return w * h; }
    }

    static class Square extends Rect {
        Square(double side) {
            super(side, side); // 부모 생성자를 먼저 부른다
        }

        @Override public String show() { return "정사각형 = " + super.show(); }
    }

    public static void main(String[] args) {
        List<Shape> shapes = List.of(new Rect(2, 3), new Square(2));
        for (Shape s : shapes) System.out.println(s.show());
        System.out.println(shapes.get(1) instanceof Rect);
    }
}
