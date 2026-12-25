#include<iostream>
#include<bits/stdc++.h>
using namespace std;
int main(){
    string s="catty";
    int n=s.size();
    if(n==1){
        cout<<1;
    }
   int count=0;
   for(int i=2;i<=n;i++){
    int size=i;
    int j=0;
    while(j+size<=n){
string result=s.substr(j,size);
unordered_map<int,int>mp;
for(auto ch:result){
    mp[ch]++;
}
j++;
count+=mp.size();
    }
   }
   cout<<count+n;
    return 0;
}
