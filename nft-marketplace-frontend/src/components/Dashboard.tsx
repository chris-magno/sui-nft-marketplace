import React from "react";
import Login from "./Login";
import MintNFT from "./MintNFT";
import ListNFT from "./ListNFT";
import BuyNFT from "./BuyNFT";
import MarketplaceBalance from "./MarketplaceBalance";
import EventsFeed from "./EventsFeed";

const Dashboard: React.FC = () => {
  return (
    <div style={{ padding: "20px", maxWidth: "900px", margin: "0 auto" }}>
      <h1 style={{ textAlign: "center" }}>NFT Marketplace Dashboard</h1>

      {/* Wallet Login */}
      <section style={{ marginBottom: "20px", borderBottom: "1px solid #ccc", paddingBottom: "10px" }}>
        <h2>Wallet Connection</h2>
        <Login />
      </section>

      {/* Marketplace Overview */}
      <section style={{ marginBottom: "20px", borderBottom: "1px solid #ccc", paddingBottom: "10px" }}>
        <h2>Marketplace Balance</h2>
        <MarketplaceBalance />
      </section>

      {/* NFT Actions */}
      <section style={{ marginBottom: "20px", borderBottom: "1px solid #ccc", paddingBottom: "10px" }}>
        <h2>Mint NFT</h2>
        <MintNFT />
      </section>

      <section style={{ marginBottom: "20px", borderBottom: "1px solid #ccc", paddingBottom: "10px" }}>
        <h2>List NFT for Sale</h2>
        <ListNFT />
      </section>

      <section style={{ marginBottom: "20px", borderBottom: "1px solid #ccc", paddingBottom: "10px" }}>
        <h2>Buy NFT</h2>
        <BuyNFT />
      </section>

      {/* Event Feed */}
      <section>
        <h2>Recent Marketplace Events</h2>
        <EventsFeed />
      </section>
    </div>
  );
};

export default Dashboard;
