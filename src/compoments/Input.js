const Input = ({ title, type, handleInputValue, error, message }) => {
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
        style={error === true ? { border: "1px solid #E14942" } : null}
        onChange={handleOnChange}
        type={type}
        className=" p-3 rounded-lg border-2 w-full text-black"
      ></input>
      {error && <p className="text-red-500">{message}</p>}
    </div>
  );
};
export default Input;
