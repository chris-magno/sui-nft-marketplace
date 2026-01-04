import React, { useEffect, useState } from "react";
import { client } from "../utils/suiInteractions";
import { MARKETPLACE_OBJECT_ID } from "../constants";

const MarketplaceBalance: React.FC = () => {
  const [balance, setBalance] = useState(0);

  useEffect(() => {
    const fetchBalance = async () => {
      try {
        const obj = await client.getObject({ id: MARKETPLACE_OBJECT_ID, options: { showContent: true } });
        const content = obj.data?.content as any;
        setBalance(Number(content?.fields?.balance?.fields?.value || 0));
      } catch (error) {
        console.error("Error fetching balance:", error);
      }
    };
    fetchBalance();
  }, []);

  return (
    <div>
      <h2>Marketplace Balance</h2>
      <p>{balance} MIST</p>
    </div>
  );
};

export default MarketplaceBalance;
