#include <stdio.h>
int main(){
    int num;
    int fact = 1;
    scanf("%d", &num);
    while(num > 1)
    do{
    fact = fact * num;
    num--;
    }
    printf("%d", fact);
}