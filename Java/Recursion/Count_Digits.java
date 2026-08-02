import java.util.Scanner;
public class Count_Digits{

	static int NumberOfDigits(int n){
		if(n<=9 && n>=0){
			return 1;
		}

		return NumberOfDigits(n/10)+1;
	}

	public static void main(String[] args){
		Scanner sc = new Scanner(System.in);
		System.out.println("Enter the value to count the number of digits");
			int n = sc.nextInt();
		System.out.println("Total number of digits in the given number are: " + NumberOfDigits(n));
		sc.close();
	}

}
