import Input from "./Input";

const StepOne = ({ handleInputValue }) => {
  return (
    <div>
      <Input title="First name" handleInputValue={handleInputValue}></Input>
      <Input title="last name" handleInputValue={handleInputValue}></Input>
      <Input title="Username" handleInputValue={handleInputValue}></Input>
    </div>
  );
};
export default StepOne;
// 8-1 4tsagiin hoorond