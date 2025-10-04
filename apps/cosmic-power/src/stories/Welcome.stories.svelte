<script>
  export let name = 'Cosmic Power';
  let count = 0;
</script>

<div class="container">
  <h1>Welcome to {name}!</h1>
  <p>This is a Ladle story for the Cosmic Power slot game.</p>
  
  <div class="counter">
    <button on:click={() => count--}>-</button>
    <span>Count: {count}</span>
    <button on:click={() => count++}>+</button>
  </div>
</div>

<style>
  .container {
    padding: 2rem;
    text-align: center;
    font-family: system-ui, -apple-system, sans-serif;
  }
  
  h1 {
    color: #6b46c1;
    margin-bottom: 1rem;
  }
  
  .counter {
    margin-top: 2rem;
    display: flex;
    gap: 1rem;
    justify-content: center;
    align-items: center;
  }
  
  button {
    padding: 0.5rem 1rem;
    background: #6b46c1;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 1.2rem;
  }
  
  button:hover {
    background: #553c9a;
  }
  
  span {
    font-size: 1.2rem;
    min-width: 100px;
  }
</style>