import Education from "../components/Hero";
import { FaGraduationCap, FaLocationArrow } from "react-icons/fa";

const EducationSection = () => {
  const users = [
    {
        id:"0",
        img:"https://www.acetcbe.in/static/media/clg-bg.6fadb02bbc197a3758c3.jpg",
        school:"Asian College of Engineering and Technology",
        domain:"CSE",
        place:"Coimbatore",
        
    },
    {
        id:"1",
        img:"https://imagesvs.oneindia.com/webp/ta/img/2023/10/salem-down-1696666939.jpg",
        school:"Government Girls Higher Secondary School",
        domain:"Bio Maths",
        place:"Thiruthuraipoondi",
        

    },
    {
        id:"2",
       img:"https://www.joonsquare.com/usermanage/image/business/v-s-boys-higher-secondary-school-tiruvarur-10298/v-s-boys-higher-secondary-school-tiruvarur-vs-boys-1.jpg",
        school:"Government High School",
        domain:"State Board",
        place:"Maruthavanam",
        
    },
  ];

  return (
    
    <div className="text-xl ">
      <h1 className="text-2xl bg-white font-semibold flex justify-center items-center">EDUCATION </h1>
     
    <div className="">
        {/* <header className="text-2xl justify-center items-center  m-3 bg-white font-semibold">EDUCATION </header> */}
      <ul className="grid grid-cols-3 gap-5 bg-slate-50 p-4 ">
        {users.map((edu) => (
          <li key={edu.id} className="h-full  p- bg-white rounded-md">
            <div className="h-60">
              <img src={edu.img} alt="" className="flex justify-center w-full rounded-3xl h-full" />
            </div>
            <div className="p-3">
              <h1 className="text-xl gap-2 font-bold">{edu.school}</h1>
              
              <h2 className="text-gray-500 flex items-center gap-3"><FaGraduationCap color="black"/>{edu.domain}</h2>
              <h3 className="text-gray-500 flex items-center gap-3"><FaLocationArrow color="black"/>{edu.place}</h3>
            </div>
          </li>
        ))}
      </ul>
    </div>
    </div>
  );
};

export default EducationSection;
