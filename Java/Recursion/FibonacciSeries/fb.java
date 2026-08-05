import java.util.Scanner;
public class fb{

	static int fbSeries(int n){
		if(n==0){
			return 0;
		}
		if(n==1){
			return 1;
		}
		return fbSeries(n-1)+fbSeries(n-2);
	}

	public static void main(String[] args){
		Scanner sc = new Scanner(System.in);
		System.out.println("Enter  until where you want to print the Fibonacci Series");
		int n = sc.nextInt();
		System.out.println("Fibonnaci Series until"+ n + "is: ");
		for(int i =0;i<n;i++){
			System.out.println(fbSeries(i));
		}
		sc.close();
	}
}
