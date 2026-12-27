import java.util.*;

public class Main {
    static class Account {
        private int balance;                               // 안에서만
        private final List<String> log = new ArrayList<>();
        protected String memo = "";                        // 자식과 같은 패키지
        String branch = "본점";                            // 안 적으면 같은 패키지

        public int getBalance() { return balance; }        // 읽기만 열어 준다
        public List<String> getLog() { return List.copyOf(log); } // 복사본

        public void deposit(int amount) {
            balance += amount;
            record("입금 " + amount);
        }

        private void record(String text) { log.add(text); }
    }

    public static void main(String[] args) {
        Account a = new Account();
        a.deposit(100);
        System.out.println(a.getBalance() + " " + a.getLog() + " " + a.branch);
        try {
            a.getLog().add("몰래 추가");
        } catch (UnsupportedOperationException e) {
            System.out.println("바꿀 수 없음");
        }
    }
}
