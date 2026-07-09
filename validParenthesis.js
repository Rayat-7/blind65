var isValid = function(s) {
    let stack=[];
    let map={
        ')':'(',
        ']':'[',
        '}':'{'
    };
    for(let char of s){
        if(char==='(' || char==='{'|| char==='['){
            stack.push(char);

        }else{
            if(stack.length === 0|| stack[stack.length-1] !== map[char]){
                return false;
            }
            stack.pop();
        }
    }
    return stack.length === 0;

};

//we used a object map to store the key value pair  then we used a stack push if it is and starting parenthesis ,if clossing bracket was found then we check if the last in parentehesis is the map of the  currrent closing bracket or not o
//if it matched with the last in bracket valid or else invalid//
// we used last in first out (LIFO)
