class student{
String name;
int rollno;
void display(){
System.out.println("Name"+name);
System.out.println("Roll NO:"+rollno);
}
}
public class Main{
public static void main(String[]args){
student s1=new student();
s1.name="krishna";
s1.rollno=36;

student s2=new student();
s2.name="rachit";
s2.rollno=315;

s1.display();
s2.display();

}
}