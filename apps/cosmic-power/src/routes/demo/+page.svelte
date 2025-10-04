<script>
  import { onMount } from 'svelte';
  
  let reels = [
    ['⭐', '🌙', '☄️', '🪐', '🌌'],
    ['✨', '🔮', '💫', '⭐', '🌙'],
    ['☄️', '🪐', '🌌', '✨', '🔮'],
    ['💫', '⭐', '🌙', '☄️', '🪐'],
    ['🌌', '✨', '🔮', '💫', '⭐']
  ];
  
  let spinning = false;
  let balance = 10000;
  let bet = 100;
  let win = 0;
  let message = 'Welcome to Cosmic Power!';
  
  function spin() {
    if (spinning || balance < bet) return;
    
    spinning = true;
    balance -= bet;
    win = 0;
    message = 'Spinning...';
    
    // Animate reels
    const interval = setInterval(() => {
      reels = reels.map(reel => {
        const first = reel.shift();
        reel.push(first);
        return reel;
      });
    }, 100);
    
    // Stop after 2 seconds
    setTimeout(() => {
      clearInterval(interval);
      spinning = false;
      
      // Simple win check (middle row)
      const middleRow = reels.map(reel => reel[2]);
      const matches = middleRow.filter(s => s === middleRow[0]).length;
      
      if (matches >= 3) {
        win = bet * matches;
        balance += win;
        message = `WIN! ${matches} matches! +${win} credits`;
      } else {
        message = 'Try again!';
      }
    }, 2000);
  }
  
  function changeBet(amount) {
    if (!spinning) {
      bet = Math.max(100, Math.min(1000, bet + amount));
    }
  }
</script>

<div class="game-container">
  <header>
    <h1>🌌 Cosmic Power Slot 🌌</h1>
    <p>Demo Mode - No Backend Required</p>
  </header>
  
  <div class="game-area">
    <div class="reels-container">
      {#each reels as reel, i}
        <div class="reel" class:spinning>
          {#each reel.slice(1, 4) as symbol}
            <div class="symbol">{symbol}</div>
          {/each}
        </div>
      {/each}
    </div>
    
    <div class="win-line"></div>
  </div>
  
  <div class="info-panel">
    <div class="info-item">
      <span>Balance:</span>
      <span class="value">{balance}</span>
    </div>
    <div class="info-item">
      <span>Bet:</span>
      <span class="value">{bet}</span>
    </div>
    <div class="info-item">
      <span>Win:</span>
      <span class="value win-amount">{win}</span>
    </div>
  </div>
  
  <div class="message">{message}</div>
  
  <div class="controls">
    <button class="bet-btn" on:click={() => changeBet(-100)} disabled={spinning}>
      Bet -
    </button>
    
    <button class="spin-btn" on:click={spin} disabled={spinning || balance < bet}>
      {spinning ? 'SPINNING...' : 'SPIN'}
    </button>
    
    <button class="bet-btn" on:click={() => changeBet(100)} disabled={spinning}>
      Bet +
    </button>
  </div>
</div>

<style>
  :global(body) {
    margin: 0;
    padding: 0;
    background: linear-gradient(135deg, #0f0f23, #1a1a3e, #2d2d5e);
    min-height: 100vh;
    font-family: 'Orbitron', system-ui, sans-serif;
  }
  
  .game-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 2rem;
    color: white;
    min-height: 100vh;
  }
  
  header {
    text-align: center;
    margin-bottom: 2rem;
  }
  
  h1 {
    font-size: 3rem;
    margin: 0;
    background: linear-gradient(45deg, #b794f4, #9f7aea, #805ad5);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    text-shadow: 0 0 30px rgba(183, 148, 244, 0.5);
  }
  
  .game-area {
    position: relative;
    padding: 2rem;
    background: radial-gradient(ellipse at center, rgba(128, 90, 213, 0.1), transparent);
    border-radius: 20px;
    box-shadow: 0 0 50px rgba(128, 90, 213, 0.3);
  }
  
  .reels-container {
    display: flex;
    gap: 1rem;
    padding: 1rem;
    background: linear-gradient(135deg, #1a1a3e, #0f0f23);
    border-radius: 15px;
    border: 3px solid #805ad5;
  }
  
  .reel {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    transition: transform 0.3s;
  }
  
  .reel.spinning {
    animation: reelSpin 0.2s linear infinite;
  }
  
  @keyframes reelSpin {
    0% { transform: translateY(0); }
    100% { transform: translateY(-20px); }
  }
  
  .symbol {
    width: 80px;
    height: 80px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 3rem;
    background: linear-gradient(135deg, #2d3748, #1a202c);
    border: 2px solid #4a5568;
    border-radius: 10px;
    box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.5);
  }
  
  .win-line {
    position: absolute;
    top: 50%;
    left: 10px;
    right: 10px;
    height: 3px;
    background: linear-gradient(90deg, transparent, #ffd700, transparent);
    opacity: 0.8;
    pointer-events: none;
  }
  
  .info-panel {
    display: flex;
    gap: 3rem;
    margin: 2rem 0;
    padding: 1rem 2rem;
    background: rgba(0, 0, 0, 0.3);
    border-radius: 10px;
  }
  
  .info-item {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  
  .info-item span:first-child {
    font-size: 0.9rem;
    color: #a0aec0;
    margin-bottom: 0.5rem;
  }
  
  .value {
    font-size: 1.5rem;
    font-weight: bold;
    color: #e2e8f0;
  }
  
  .win-amount {
    color: #48bb78;
  }
  
  .message {
    font-size: 1.2rem;
    margin: 1rem 0;
    color: #ffd700;
    text-align: center;
    min-height: 1.5rem;
  }
  
  .controls {
    display: flex;
    gap: 1rem;
    margin-top: 2rem;
  }
  
  button {
    padding: 1rem 2rem;
    font-size: 1.1rem;
    font-weight: bold;
    border: none;
    border-radius: 50px;
    cursor: pointer;
    transition: all 0.3s;
    text-transform: uppercase;
  }
  
  .spin-btn {
    padding: 1rem 3rem;
    background: linear-gradient(135deg, #805ad5, #6b46c1);
    color: white;
    box-shadow: 0 4px 15px rgba(128, 90, 213, 0.4);
  }
  
  .spin-btn:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(128, 90, 213, 0.6);
  }
  
  .bet-btn {
    background: linear-gradient(135deg, #4a5568, #2d3748);
    color: white;
  }
  
  .bet-btn:hover:not(:disabled) {
    background: linear-gradient(135deg, #5a6578, #3d4758);
  }
  
  button:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
</style>