#include<stdio.h>
 #include<string.h>
 union patient_details
 {
     int patient_id;
     char patient_name[20];
     float fee;
     
 };
 int main()
 {
     union patient_details pd1;
     pd1.patient_id=1;
     strcpy(pd1.patient_name,"hero");
     pd1.fee=400.3;
     printf("patient id is %d\n",pd1.patient_id);
     printf("patient name :%s\n",pd1.patient_name);
     printf("fee : %f\n",pd1.fee);
     return 0;
 }