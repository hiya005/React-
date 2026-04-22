import Child from "./Child";

const Parent = () => {
  const fullname = "Hiya";
  function Alert(){
    alert('Button Clickd')
  }

  return (
    <>
      <div>Parent</div>
      <h1>{fullname}</h1>
     
      <Child name={fullname} alert={Alert}/>
    </>
  );
};

export default Parent;