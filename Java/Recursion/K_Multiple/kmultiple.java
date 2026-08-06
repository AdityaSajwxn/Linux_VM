import java.util.Scanner;
public class kmultiple{

static void printmultiple(int num , int k){
if(k==1){
System.out.println(num);
return;
}
printmultiple(num,k-1);
System.out.println(num*k);
}

public static void main(String[] args){
Scanner sc= new Scanner(System.in);
System.out.println("Enter value of num");
int num = sc.nextInt();
System.out.println("Enter value of k");
int k = sc.nextInt();
System.out.println("Ans is: ");
printmultiple(num,k);
sc.close();
}
}

