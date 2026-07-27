import Input from "./Input";

const StepTwo = ({ handleInputValue }) => {
  return (
    <>
      <Input
        title="Email"
        type="password"
        handleInputValue={handleInputValue}
      ></Input>
      <Input title="Phone number" handleInputValue={handleInputValue}></Input>
      <Input
        title="Password"
        type="Password"
        handleInputValue={handleInputValue}
      ></Input>
      <Input
        title="Confirm password"
        type="password"
        handleInputValue={handleInputValue}
      ></Input>
    </>
  );
};
export default StepTwo;
