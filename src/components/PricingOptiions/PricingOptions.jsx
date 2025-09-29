import { use } from "react";
import PricingCart from "../PricingCart/PricingCart";
import DaisyPricingCart from "../DaisyPricingCart/DaisyPricingCart";


const PricingOptions = ({pricingPromise}) => {
    
    const pricingData = use(pricingPromise);
    console.log(pricingData);
    return (
        <div>
           <h2 className="text-2xl">Get Our Membership</h2> 
           <div className="grid lg:grid-cols-3 gap-8">
            {
                // pricingData.map(pricing => <PricingCart key={pricing.id} pricing={pricing}></PricingCart>)
            }
            {
                pricingData.map(pricing => <DaisyPricingCart
                pricing={pricing}
                key={pricing.id}
                ></DaisyPricingCart>)
            }
           </div>
        </div>
    );
};

export default PricingOptions;