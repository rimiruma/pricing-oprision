import PricingFeatures from "./PricingFeatures";


const PricingCart = ({ pricing }) => {
    const {name, price, description, features} = pricing;
    return (
            <div className='border flex flex-col h-[400px] bg-amber-600 rounded-xl p-4 text-white'>
               <div>
                 <h1 className='text-2xl'>{name}</h1>
                <h4 className='text-xl'>{price}</h4>
               </div>
               
            
            <div className='text-white bg-amber-400 p-4 flex-1 rounded-xl mt-3'>
                 <p>{description}</p>
                {
                    features.map((feature, index) => <PricingFeatures feature={feature} key={index}></PricingFeatures>)
                }
            </div>
            <button className="btn bg-black text-white w-full mt-3">Subscribe</button>
            </div>
    );
};

export default PricingCart;