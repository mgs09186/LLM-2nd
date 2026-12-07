// 간단한 공정 관리 예제: 작업 목록을 만들고 총 공사 기간을 계산한다
public class Main {

    // 작업(Task) 하나를 표현하는 클래스
    static class Task {
        String name;   // 작업 이름
        int days;      // 소요 일수

        // 생성자: 객체를 만들 때 호출됨 (Python의 __init__)
        Task(String name, int days) {
            this.name = name;
            this.days = days;
        }
    }

    // 프로그램 시작점 (Python의 if __name__ == "__main__":)
    public static void main(String[] args) {
        Task[] tasks = {
            new Task("기초 공사", 10),
            new Task("골조 공사", 25),
            new Task("마감 공사", 15)
        };

        int total = 0;
        for (Task t : tasks) {
            System.out.println(t.name + ": " + t.days + "일");
            total += t.days;
        }

        System.out.println("총 공사 기간: " + total + "일");

        if (total > 45) {
            System.out.println("→ 공기 초과! 일정 조정 필요");
        } else {
            System.out.println("→ 공기 내 완료 가능");
        }
    }
}
