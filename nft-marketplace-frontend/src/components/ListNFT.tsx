import React, { useState } from "react";
import { useCurrentAccount, useSignAndExecuteTransaction } from "@mysten/dapp-kit";
import { Transaction } from "@mysten/sui/transactions";
import { PACKAGE_ID, MODULE_NAME, MARKETPLACE_OBJECT_ID } from "../constants";

const ListNFT: React.FC = () => {
  const currentAccount = useCurrentAccount();
  const { mutate: signAndExecute } = useSignAndExecuteTransaction();
  const [nftId, setNftId] = useState("");
  const [price, setPrice] = useState(0);

  const handleList = async () => {
    if (!currentAccount) return alert("Connect wallet first");

    try {
      const tx = new Transaction();
      tx.moveCall({
        target: `${PACKAGE_ID}::${MODULE_NAME}::list`,
        arguments: [
          tx.object(MARKETPLACE_OBJECT_ID),
          tx.object(nftId),
          tx.pure.u64(price),
        ],
      });

      signAndExecute(
        { transaction: tx },
        {
          onSuccess: () => alert("NFT listed successfully"),
          onError: (error) => {
            console.error(error);
            alert("Listing failed");
          },
        }
      );
    } catch (e) {
      console.error(e);
      alert("Listing failed");
    }
  };

  return (
    <div>
      <h2>List NFT</h2>
      <input placeholder="NFT ID" value={nftId} onChange={e => setNftId(e.target.value)} />
      <input type="number" placeholder="Price" value={price} onChange={e => setPrice(Number(e.target.value))} />
      <button onClick={handleList}>List NFT</button>
    </div>
  );
};

export default ListNFT;
