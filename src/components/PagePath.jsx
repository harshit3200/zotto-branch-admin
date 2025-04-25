import { useNavigate } from "react-router-dom";
import { CircleArrowLeft } from 'lucide-react';



const PagePath = ({to, title, arrowhiddenClass}) => {
    const navigate = useNavigate();
  return (
    <div className="heading flex gap-4 items-center p-6 bg-white">
        <CircleArrowLeft onClick={() => navigate(to)} className={`${arrowhiddenClass} size-10  font-bold cursor-pointer`} />
      <h1 className="text-2xl text-start font-medium">{title}</h1>
    </div>
  );
};


export default PagePath;