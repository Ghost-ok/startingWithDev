class Animals{
    void sound(){
        System.out.println("Animal makes different sound");
    }
}
class Dog extends Animals{
    void sound(){

        System.out.println("wow Wow");
    }
}
class Cat extends Animals{
    void sound(){

        System.out.println("Meows");
    }
}

public class Poly {
   public static void main(String[]args){
    Animals a;
    a=new Dog();
    a.sound();
    a= new Cat();
    a.sound();
   } 
}
