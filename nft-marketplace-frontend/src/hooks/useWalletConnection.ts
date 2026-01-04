import { useCurrentAccount, useConnectWallet, useDisconnectWallet } from "@mysten/dapp-kit";

export const useWalletConnection = () => {
  const currentAccount = useCurrentAccount();
  const { mutate: connect } = useConnectWallet();
  const { mutate: disconnect } = useDisconnectWallet();

  return { 
    wallet: currentAccount, 
    connect, 
    disconnect 
  };
};
