import React from 'react';
import { CircleCheckBig } from 'lucide-react';

const PricingFeatures = ({feature}) => {
    return (
        <div>
           <p className='flex gap-2'>  <CircleCheckBig className='mt-2' />{feature}</p> 
        </div>
    );
};

export default PricingFeatures;