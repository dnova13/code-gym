public class Main {
    static class Account {
        private final String owner;
        private int balance;

        Account(String owner, int balance) { // 생성자: 이름이 클래스와 같다
            this.owner = owner;
            this.balance = balance;
        }

        void deposit(int amount) {
            if (amount <= 0) throw new IllegalArgumentException("금액은 0보다 커야 합니다");
            balance += amount;
        }

        static Account guest() { // 객체 없이 부르는 메서드
            return new Account("손님", 0);
        }

        @Override
        public String toString() {
            return owner + ": " + balance;
        }
    }

    public static void main(String[] args) {
        Account a = new Account("kim", 100);
        a.deposit(50);
        System.out.println(a);
        System.out.println(Account.guest());
    }
}
