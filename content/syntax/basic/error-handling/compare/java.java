public class Main {
    static class NotEnoughException extends Exception { // 검사 예외
        final int shortBy;

        NotEnoughException(int shortBy) {
            super("잔액이 " + shortBy + " 부족합니다");
            this.shortBy = shortBy;
        }
    }

    static int withdraw(int balance, int amount) throws NotEnoughException { // 던질 수 있음을 적는다
        if (amount <= 0) throw new IllegalArgumentException("금액은 0보다 커야 합니다");
        if (amount > balance) throw new NotEnoughException(amount - balance);
        return balance - amount;
    }

    public static void main(String[] args) {
        for (int amount : new int[]{30, 200, -1}) {
            try {
                System.out.println(withdraw(100, amount));
            } catch (NotEnoughException e) {
                System.out.println(e.getMessage() + " (" + e.shortBy + ")");
            } catch (IllegalArgumentException e) {
                System.out.println("잘못된 값: " + e.getMessage());
            } finally {
                System.out.println("-");
            }
        }
    }
}
