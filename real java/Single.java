class Employee{
    int salary=40000;

}

public class Single extends Employee {
    int bonus=10000;
    public static void main(String[]args){
     Single s= new Single();
     System.out.println("Salary : "+s.salary);
     System.out.println("Bonus:"+s.bonus);
    }
    
}
