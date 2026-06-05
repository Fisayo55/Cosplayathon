"use client";
const Button = ({ onClick }) => {
  return (
    <div>
      <button onClick={onClick} className="bg-[#68398e] p-3 rounded-full">
        Get Your Tickets
      </button>
    </div>
  );
};

export default Button;
