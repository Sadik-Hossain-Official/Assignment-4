// Problem 1

// function totalFine( fare ) {
//           // You have to write your code here
//           const extraCharge= 30;
//           let percentage= fare*(20/100);
//           let fine = fare+ percentage+ extraCharge;
//           if(fare>0 && typeof fare ==="number")
//           {
//             return fine;
//           }
//           else
//           {
//             return "Invalid";
//           }
// }
// console.log(totalFine(5));
// console.log(totalFine(-5));
// console.log(totalFine("5"));

// Problem 2 

// function  onlyCharacter( str ) {
//        // You have to write your code here
//        if( typeof str!=="string")
//        {
//         return "Invalid";
//        }
//       let capitalCharacter= str.split(" ").join("").toUpperCase();
//        return capitalCharacter;
// }

// console.log(onlyCharacter(["hack", "me"]));


// Problem 3

// function  bestTeam( player1, player2 ) {
//           // You have to write your code here
//         if(typeof player1 && typeof player2 !=="object")
//         {
//           return "Invalid";
//         }

//           let report1= player1.foul+player1.cardY+player1.cardR;
//           let report2= player2.foul+player2.cardY+player2.cardR;

//           if(report1>report2)
//           {
//             return player2.name;
//           }
//           else if(report1<report2)
//           {
//             return player1.name;
//           }
//           else
//           {
//             return "Tie";
//           }
// }

// let player1= { name: "France", foul: 10, cardY: 2, cardR: 1 };
// let player2= { name: "Germany", foul: 10, cardY: 1, cardR: 1 };

// console.log(bestTeam(player1,player2));


// Problem 4

// function  isSame(arr1 , arr2 ) {
//           // You have to write your code here

//           if(!Array.isArray(arr1) || !Array.isArray(arr2))
//           {
//             return "Invalid";
//           }
    
//           if(arr1.length!==arr2.length)
//           {
//             return false ;
//           }

//         for(let i=0;i<arr1.length;i++)
//         {
//           if(arr1[i]!==arr2[i])
//           {
//             return false;
//           }
//         }

//         return true;
          
// }
// let arr1= [1 , 4, 4];
// let arr2=  [1 , 4 , 4];

// console.log(isSame(arr1,arr2));

// Problem 5

// function  resultReport( marks ) {
//           // You have to write your code here
//           if(!Array.isArray(marks))
//           {
//             return "Invalid";
//           }

//           let average;
//           let Passed=0;
//           let Failed=0;
//           let total=0;

//           for(let i=0;i<marks.length;i++)
//           {
//             total+=marks[i];

//             if(marks[i]>40)
//             {
//               Passed+=1;
//             }
//             else
//             {
//               Failed+=1;
//             }

//           }
//           average= total/marks.length;

//           let object={
//             finalScore : Math.round(average),
//             pass: Passed,
//             fail: Failed  

//           }

//           if(marks.length===0)
//           {
//             object={
//              finalScore : 0,
//             pass: 0,
//             fail: 0   
//             }
//           }

//           return object;
         
// }

// let marks= [];
// console.log(resultReport(marks));

