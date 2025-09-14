import Child from "./Child";

function Parent() {
  console.log("Parent Rendered");

  return (
    <>
      <h3>Parent component</h3>
      <Child />
    </>
  );
}

export default Parent;
