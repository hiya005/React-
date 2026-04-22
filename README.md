# notes 
-life cycle 


- so thats why we shifted ti functional component
-we cant re render 


# hooks 
- hooks are function
- hooks allows to use statae and other features without writing a class 

>two rules to use hook
 1. only call hook at the top level : <p> do not call hooks inside loops, conditions or nexted functions . Hooks should always be used at the top level os the react functions.
 2. only call hooks from react functions.<p> you cant call hooks from regular js function instead you can call hooks from react functional component.
 
important notes : # usestate 
 we can't re-render or update ht evalue declared in normal js variable. 

 SetCount((prev)=>): here prev target the latest prevoius value of the state.
  
# use effect
-mostly used in api fetching 
 - it is used to manage all the lifecycle method 
- ui render hogya - kuch extra kaam karo 

use effect will take two parameters : dependency-arrray and useCallback