import React, { useState } from "react";
import { useCurrentAccount, useSignAndExecuteTransaction } from "@mysten/dapp-kit";
import { Transaction } from "@mysten/sui/transactions";
import { PACKAGE_ID, MODULE_NAME, MARKETPLACE_OBJECT_ID } from "../constants";

const BuyNFT: React.FC = () => {
  const currentAccount = useCurrentAccount();
  const { mutate: signAndExecute } = useSignAndExecuteTransaction();
  const [nftId, setNftId] = useState("");

  const handleBuy = async () => {
    if (!currentAccount) return alert("Connect wallet first");

    try {
      const tx = new Transaction();
      tx.moveCall({
        target: `${PACKAGE_ID}::${MODULE_NAME}::buy_and_take`,
        arguments: [
          tx.object(MARKETPLACE_OBJECT_ID),
          tx.object(nftId),
        ],
      });

      signAndExecute(
        { transaction: tx },
        {
          onSuccess: () => alert("NFT purchased successfully"),
          onError: (error) => {
            console.error(error);
            alert("Purchase failed");
          },
        }
      );
    } catch (e) {
      console.error(e);
      alert("Purchase failed");
    }
  };

  return (
    <div>
      <h2>Buy NFT</h2>
      <input placeholder="NFT ID" value={nftId} onChange={e => setNftId(e.target.value)} />
      <button onClick={handleBuy}>Buy NFT</button>
    </div>
  );
};

export default BuyNFT;
