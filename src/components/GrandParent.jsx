import Parent from "./Parent";

const GrandParent = () => {
  console.log("GrandParent Rendered");

  return (
    <>
      <h2>Grand Parent Component</h2>
      <Parent />
    </>
  );
};

export default GrandParent;
