import React from 'react'
import LeftArrow from '../../../assets/LeftArrow.svg'
import { Link} from 'react-router-dom'
const TermsCondition = () => {


  return (
    <div className="min-h-screen bg-gray-50 p-4   ">
      {/* Header */}
      <div className="heading flex gap-4 items-center bg-white py-4 px-4 mx-4 mb-2 mr-5">
    
            
           <Link to='/settings'> <img src={LeftArrow} alt="" className="size-10 font-bold cursor-pointer" />  </Link>       
            <div className='flex flex-row justify-between items-center w-full'>
           
            <h1 className="text-3xl my-4 font-[500]">Setting</h1>
           
            </div>
          </div>
    

      {/* Content wrapper */}
      <div className="space-y-6 max-w-8xl mx-4 mr-6">

        {/* Privacy Policy Section */}
        <div className="bg-white   border border-gray-100 p-6 mb-0">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-800 mb-3 ml-2 mt-2">Terms & Conditions</h2>
            
          </div>
          <ul className="list-disc pl-5 text-gray-700 space-y-2 text-sm leading-relaxed text-justify ml-5 mr-4"> 
            <li>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatum odit sapiente ratione, alias consequuntur nobis est, temporibus voluptate quis amet, architecto dolorum placeat vel reiciendis dolore ut tempora officia assumenda?
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat quam, modi corporis eos aspernatur quia animi necessitatibus maiores libero dolorem deleniti rerum nesciunt laudantium perferendis quaerat provident sunt error. Suscipit.
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente itaque aspernatur accusamus praesentium ea dignissimos ex minus delectus dolor beatae libero quasi expedita, debitis magni pariatur molestiae iure, similique iste!
            </li>
            <li>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ipsa perferendis harum neque atque quod maiores earum odit fugiat molestiae quisquam, iure nemo! Molestiae deserunt error, eum repellat necessitatibus rem ullam!
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis odio dolorem ratione rem qui perferendis consectetur, exercitationem at hic omnis quod inventore aspernatur ipsam sunt rerum nostrum natus voluptates facere!
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo maxime quidem dolor quam sapiente corporis similique voluptate quod! Magnam possimus laborum doloribus atque exercitationem minus iste corporis facere sit temporibus.
            </li>
            <li>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Maxime officiis quae distinctio quisquam adipisci temporibus atque, quis commodi fugit quam consequuntur, architecto accusamus iusto eos assumenda alias dolorum unde nostrum. 
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat quam, modi corporis eos aspernatur quia animi necessitatibus maiores libero dolorem deleniti rerum nesciunt laudantium perferendis quaerat provident sunt error. Suscipit.
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente itaque aspernatur accusamus praesentium ea dignissimos ex minus delectus dolor beatae libero quasi expedita, debitis magni pariatur molestiae iure, similique iste!
            </li>
            <li>Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia dolore doloribus consectetur labore cum voluptate iusto illum debitis quae, ipsum magni nam alias tenetur rem numquam molestias ducimus temporibus maxime.
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis odio dolorem ratione rem qui perferendis consectetur, exercitationem at hic omnis quod inventore aspernatur ipsam sunt rerum nostrum natus voluptates facere!
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo maxime quidem dolor quam sapiente corporis similique voluptate quod! Magnam possimus laborum doloribus atque exercitationem minus iste corporis facere sit temporibus.
            </li>
          </ul>
          
        </div>

        
          

        

      </div>
    




    </div>
  )
}

export default TermsCondition

