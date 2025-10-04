<script>
  export let name = 'World';
  let count = 0;
  
  const symbols = ['⭐', '🌙', '☄️', '🪐', '🌌', '✨', '🔮', '💫'];
  let currentSymbol = 0;
  
  function nextSymbol() {
    currentSymbol = (currentSymbol + 1) % symbols.length;
  }
</script>

<div class="container">
  <h1>🎰 {name} Slot Game</h1>
  <p>Testing Svelte components in Cosmic Power</p>
  
  <div class="slot-preview">
    <div class="symbol" on:click={nextSymbol}>
      <span class="symbol-display">{symbols[currentSymbol]}</span>
    </div>
    <p>Click to spin!</p>
  </div>
  
  <div class="counter">
    <button on:click={() => count--}>-</button>
    <span>Credits: {count}</span>
    <button on:click={() => count++}>+</button>
  </div>
</div>

<style>
  .container {
    padding: 2rem;
    text-align: center;
    font-family: 'Orbitron', system-ui, -apple-system, sans-serif;
    background: linear-gradient(135deg, #1e1e3f, #2a2a5e);
    min-height: 100vh;
    color: white;
  }
  
  h1 {
    background: linear-gradient(45deg, #b794f4, #9f7aea, #805ad5);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    margin-bottom: 1rem;
    font-size: 2.5rem;
  }
  
  .slot-preview {
    margin: 2rem auto;
    width: 150px;
    height: 150px;
  }
  
  .symbol {
    width: 150px;
    height: 150px;
    background: linear-gradient(135deg, #4a5568, #2d3748);
    border: 3px solid #805ad5;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 10px 30px rgba(128, 90, 213, 0.3);
  }
  
  .symbol:hover {
    transform: scale(1.05);
    box-shadow: 0 15px 40px rgba(128, 90, 213, 0.5);
  }
  
  .symbol-display {
    font-size: 4rem;
  }
  
  .counter {
    margin-top: 2rem;
    display: flex;
    gap: 1rem;
    justify-content: center;
    align-items: center;
  }
  
  button {
    padding: 0.5rem 1.5rem;
    background: linear-gradient(135deg, #805ad5, #6b46c1);
    color: white;
    border: none;
    border-radius: 25px;
    cursor: pointer;
    font-size: 1.2rem;
    transition: all 0.3s ease;
  }
  
  button:hover {
    background: linear-gradient(135deg, #6b46c1, #553c9a);
    transform: translateY(-2px);
  }
  
  span {
    font-size: 1.2rem;
    min-width: 120px;
  }
</style>