function totalFine( fare ) {
          // You have to write your code here
          const extraCharge= 30;
          let percentage= fare*(20/100);
          let fine = fare+ percentage+ extraCharge;
          if(fare>0 && typeof fare ==="number")
          {
            return fine;
          }
          else
          {
            return "Invalid";
          }
}


function  onlyCharacter( str ) {
       // You have to write your code here
       if( typeof str!=="string")
       {
        return "Invalid";
       }
      let capitalCharacter= str.split(" ").join("").toUpperCase();
       return capitalCharacter;
}



function  bestTeam( player1, player2 ) {
          // You have to write your code here
        if(typeof player1 && typeof player2 !=="object")
        {
          return "Invalid";
        }

          let report1= player1.foul+player1.cardY+player1.cardR;
          let report2= player2.foul+player2.cardY+player2.cardR;

          if(report1>report2)
          {
            return player2.name;
          }
          else if(report1<report2)
          {
            return player1.name;
          }
          else
          {
            return "Tie";
          }
}


function  isSame(arr1 , arr2 ) {
          // You have to write your code here

          if(!Array.isArray(arr1) || !Array.isArray(arr2))
          {
            return "Invalid";
          }
    
          if(arr1.length!==arr2.length)
          {
            return false ;
          }

        for(let i=0;i<arr1.length;i++)
        {
          if(arr1[i]!==arr2[i])
          {
            return false;
          }
        }

        return true;
}


function  resultReport( marks ) {
          // You have to write your code here
          if(!Array.isArray(marks))
          {
            return "Invalid";
          }

          let average;
          let Passed=0;
          let Failed=0;
          let total=0;

          for(let i=0;i<marks.length;i++)
          {
            total+=marks[i];

            if(marks[i]>40)
            {
              Passed+=1;
            }
            else
            {
              Failed+=1;
            }

          }
          average= total/marks.length;

          let object={
            finalScore : Math.round(average),
            pass: Passed,
            fail: Failed  

          }

          if(marks.length===0)
          {
            object={
             finalScore : 0,
            pass: 0,
            fail: 0   
            }
          }

          return object;
}