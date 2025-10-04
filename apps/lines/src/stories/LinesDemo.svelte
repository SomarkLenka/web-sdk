<script>
  export let title = 'Lines Slot Game';
  let spinning = false;
  let credits = 1000;
  
  const symbols = ['🍒', '🍋', '🍊', '🍇', '💎', '7️⃣'];
  let reels = [
    symbols[0],
    symbols[1],
    symbols[2]
  ];
  
  function spin() {
    spinning = true;
    credits -= 10;
    
    // Animate reels
    const interval = setInterval(() => {
      reels = reels.map(() => symbols[Math.floor(Math.random() * symbols.length)]);
    }, 100);
    
    // Stop after 2 seconds
    setTimeout(() => {
      clearInterval(interval);
      spinning = false;
      
      // Check for win
      if (reels[0] === reels[1] && reels[1] === reels[2]) {
        credits += 100;
      }
    }, 2000);
  }
</script>

<div class="slot-machine">
  <h1>{title}</h1>
  
  <div class="reels">
    {#each reels as symbol}
      <div class="reel" class:spinning>
        {symbol}
      </div>
    {/each}
  </div>
  
  <div class="controls">
    <button on:click={spin} disabled={spinning || credits < 10}>
      {spinning ? 'Spinning...' : 'SPIN (10 credits)'}
    </button>
    <div class="credits">Credits: {credits}</div>
  </div>
</div>

<style>
  .slot-machine {
    padding: 2rem;
    text-align: center;
    font-family: system-ui;
    max-width: 600px;
    margin: 0 auto;
  }
  
  h1 {
    color: #333;
    margin-bottom: 2rem;
  }
  
  .reels {
    display: flex;
    gap: 1rem;
    justify-content: center;
    margin-bottom: 2rem;
  }
  
  .reel {
    width: 100px;
    height: 100px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border: 3px solid #333;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 3rem;
    transition: transform 0.3s;
  }
  
  .reel.spinning {
    animation: spin 0.2s linear infinite;
  }
  
  @keyframes spin {
    from { transform: rotateX(0deg); }
    to { transform: rotateX(360deg); }
  }
  
  button {
    padding: 1rem 2rem;
    font-size: 1.2rem;
    background: #667eea;
    color: white;
    border: none;
    border-radius: 5px;
    cursor: pointer;
  }
  
  button:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
  
  .credits {
    margin-top: 1rem;
    font-size: 1.2rem;
    font-weight: bold;
  }
</style>