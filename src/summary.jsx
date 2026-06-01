/**
 * Component
 * JSX
 * Props
 * state
 * Events
 *
 * 
 ***[conditional rendering]***
 * Api :url https://jsonplaceholder.typicode.com/users
 * 
 */


fetch('https://jsonplaceholder.typicode.com/users')
  .then(response => response.json())
  .then(data => console.log(data));
 

  const loadData = async() =>{
   const res = await fetch ('https://jsonplaceholder.typicode.com/users')
   const data = res.json();
   return data;
  }