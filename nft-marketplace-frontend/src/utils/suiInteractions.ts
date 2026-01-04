import { SuiClient } from "@mysten/sui/client";
import { RPC_URL } from "../constants";

export const client = new SuiClient({ url: RPC_URL });

export const callMoveFunction = async () => {
  // This is a placeholder - actual execution requires a signer from the dapp-kit
  // Use useSignAndExecuteTransaction from @mysten/dapp-kit in components instead
  return null;
};
