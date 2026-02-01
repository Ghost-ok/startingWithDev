class Person {
    void show() {
        System.out.println("This is a person");
    }
}

class Student extends Person {
    void display() {
        System.out.println("This is the student");
    }
}

public class Multileve {
    public static void main(String[] args) {
        Student s = new Student();
        s.show();
        s.display();
    }
}
