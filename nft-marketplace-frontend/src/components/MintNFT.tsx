import React, { useState } from "react";
import { useCurrentAccount, useSignAndExecuteTransaction } from "@mysten/dapp-kit";
import { Transaction } from "@mysten/sui/transactions";
import { PACKAGE_ID, MODULE_NAME } from "../constants";

const MintNFT: React.FC = () => {
  const currentAccount = useCurrentAccount();
  const { mutate: signAndExecute } = useSignAndExecuteTransaction();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [url, setUrl] = useState("");
  const [txResult, setTxResult] = useState("");

  const handleMint = async () => {
    if (!currentAccount) return alert("Connect wallet first");

    try {
      const tx = new Transaction();
      tx.moveCall({
        target: `${PACKAGE_ID}::${MODULE_NAME}::mint`,
        arguments: [
          tx.pure.string(name),
          tx.pure.string(description),
          tx.pure.string(url),
        ],
      });

      signAndExecute(
        { transaction: tx },
        {
          onSuccess: (result) => {
            setTxResult(JSON.stringify(result, null, 2));
            alert("NFT minted successfully!");
          },
          onError: (error) => {
            console.error(error);
            alert("Minting failed");
          },
        }
      );
    } catch (e) {
      console.error(e);
      alert("Minting failed");
    }
  };

  return (
    <div>
      <h2>Mint NFT</h2>
      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
      <input placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} />
      <input placeholder="Image URL" value={url} onChange={e => setUrl(e.target.value)} />
      <button onClick={handleMint}>Mint NFT</button>
      <pre>{txResult}</pre>
    </div>
  );
};

export default MintNFT;
