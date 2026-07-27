import Input from "./Input";

const StepThree = ({ handleInputValue }) => {
  return (
    <>
      <Input
        title={"Date of birth"}
        type="date"
        handleInputValue={handleInputValue}
      ></Input>
      <Input
        title={"Profile image"}
        handleInputValue={handleInputValue}
      ></Input>
    </>
  );
};

export default StepThree;
