import React, { useState } from 'react';

const GiftCardSelector = () => {
  const [selectedAmount, setSelectedAmount] = useState(400);

  const giftCardOptions = [50, 100, 200, 300, 400, 499, 599, 649, 699];
  const imageUrl = "https://static.sites.cgmasteracademy.com/sites/6374f8659e43a6053287eeb0/theme/images/gift-card.jpg?1741179132";

  return (
    <div className="bg-gray-100 flex items-center justify-center min-h-screen p-4">
      <div className="w-full max-w-6xl">
        <fieldset>
          <legend className="sr-only">Choose a gift card amount</legend>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {giftCardOptions.map((amount) => (
              <div key={amount}>
                <input
                  type="radio"
                  name="gift_card_amount"
                  id={`card${amount}`}
                  value={amount}
                  checked={selectedAmount === amount}
                  onChange={() => setSelectedAmount(amount)}
                  className="hidden peer"
                />
                <label htmlFor={`card${amount}`} className="cursor-pointer">
                  <div className="relative block bg-white  shadow-md overflow-hidden  rounded-2xl">
                    <img className="w-full h-auto" src={imageUrl} alt={`Gift Card for $${amount}`} onClick={()=>{}}/>
                    <div className="absolute bottom-5 right-5 text-white text-2xl font-bold">${amount}</div>
                  </div>
                  <div className={`text-center text-gray-600 font-semibold py-3 mt-2 rounded-lg ${selectedAmount === amount ? 'bg-gray-300 font-bold text-black' : ''}`}>
                    CHOOSE ${amount}
                  </div>
                </label>
              </div>
            ))}
          </div>
        </fieldset>
      </div>
    </div>
  );
};

export default GiftCardSelector;