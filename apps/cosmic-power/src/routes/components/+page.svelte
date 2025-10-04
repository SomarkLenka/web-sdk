<script>
  import TestComponent from '../../TestComponent.svelte';
  import Game from '../../components/Game.svelte';
  
  let activeComponent = 'test';
  let components = {
    test: TestComponent,
    game: Game
  };
</script>

<div class="viewer">
  <nav>
    <h2>Cosmic Power Components</h2>
    <button 
      class:active={activeComponent === 'test'}
      on:click={() => activeComponent = 'test'}>
      Test Component
    </button>
    <button 
      class:active={activeComponent === 'game'}
      on:click={() => activeComponent = 'game'}>
      Game Component
    </button>
  </nav>
  
  <main>
    {#if activeComponent === 'test'}
      <TestComponent name="Cosmic Power" />
    {:else if activeComponent === 'game'}
      <Game />
    {/if}
  </main>
</div>

<style>
  .viewer {
    display: flex;
    height: 100vh;
  }
  
  nav {
    width: 250px;
    background: #1e1e3f;
    padding: 1rem;
    color: white;
  }
  
  nav h2 {
    margin-bottom: 1rem;
    color: #b794f4;
  }
  
  nav button {
    display: block;
    width: 100%;
    padding: 0.75rem;
    margin-bottom: 0.5rem;
    background: transparent;
    color: white;
    border: 1px solid #4a5568;
    border-radius: 4px;
    cursor: pointer;
    text-align: left;
  }
  
  nav button:hover {
    background: #2d3748;
  }
  
  nav button.active {
    background: #805ad5;
    border-color: #805ad5;
  }
  
  main {
    flex: 1;
    overflow: auto;
    background: #f7fafc;
  }
</style>