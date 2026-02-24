1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?

Ans:
getElemetById: When we use getElementById it target only one element , and the whole project id should be unique.Only works if the element has that specific ID.

getElementsByClassName: It gives us HTML collection.And it select all elements with a specific class.

querySelector: Return only first element that matches any CSS selector.
querySelectorAll:Return all elements that matches any CSS selector.

2. How do you create and insert a new element into the DOM?
=> First create a element:
   const newDiv = document.createElement('div');

   then , we can append it with the parent.
   parent.apendChild('newDiv');

3. What is Event Bubbling? And how does it work?
=>  <div id="parent-div">
        <button id="child-btn">Click Me</button>
    </div>

    document.getElementById("child-btn").addEventListener("click", () => {
            console.log("Button clicked!");
        });

    document.getElementById("parent-div").addEventListener("click", () => {
            console.log("Div clicked!");
        });

    when we clicked the button , the console shows that ;
    => Button clicked!
    => Div clicked!

4. What is Event Delegation in JavaScript? Why is it useful?

=> Event Delegation is a technique where i can attach a single event listener to a parent element instead of adding listeners to multiple child elements.

    => save memory.
    => no need to add listeners to every child individually.

5. What is the difference between preventDefault() and stopPropagation() methods?

=>preventDefault(): it stops the default browser behavior for an event.
=>stopPropagation() : Stop the event from bubbling up the DOM.