
/**
 * 
 * @param {*} param0 
 * @returns 
 */
const Badge = ({blog}) => {
  
  //================================================
  return (
    <div class="flex flex-row">
      <div className="px-2 py-[3px] mr-2 text-[12px] font-semibold bg-[#081E3F] text-[#FFFFFF] rounded-sm self-start">
        {blog?.category}
      </div>

      <div className="px-2 py-[3px] mr-2 text-[12px] font-semibold bg-[#081E3F] text-[#FFFFFF] rounded-sm self-start">
        {blog?.language}
      </div>
    </div>
  );
};


export default Badge;


