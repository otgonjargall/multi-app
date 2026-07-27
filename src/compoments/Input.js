const Input = ({ title, type, handleInputValue }) => {
  const handleOnChange = (event) => {
    handleInputValue(event.target.value, title);
  };
  return (
    <div>
      <label className="text-[#334155] text-[14px] font-semibold">
        {title}

        <span className="text-red-500"> *</span>
      </label>

      <input
        onChange={handleOnChange}
        type={type}
        className=" p-3 rounded-lg border-2 w-full text-black"
      ></input>
    </div>
  );
};
export default Input;
