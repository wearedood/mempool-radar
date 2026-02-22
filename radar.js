async function checkMempool() {
  console.log("\n📡 Scan de la mempool en cours...");
  const response = await fetch('https://api.mainnet.hiro.so/extended/v1/tx/mempool?limit=5');
  const data = await response.json();
  
  console.log("⏳ Top 5 des transactions en attente :");
  data.results.forEach((tx, i) => {
    console.log(`[${i + 1}] TxID: ${tx.tx_id}`);
    console.log(`    Type: ${tx.tx_type}`);
  });
  console.log("\n");
}

checkMempool();
