const Input = ({ title, type }) => {
  return (
    <div>
      <label className="text-[#334155] text-[14px] font-semibold">
        {title}

        <span className="text-red-500"> *</span>
      </label>

      <input type={type} className=" p-3 rounded-lg border-2 w-full"></input>
    </div>
  );
};
export default Input;
