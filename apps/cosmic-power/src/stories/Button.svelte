<script>
  export let label = 'Button';
  export let primary = false;
  export let size = 'medium';
  export let onClick = () => {};
</script>

<button
  class:primary
  class:secondary={!primary}
  class:small={size === 'small'}
  class:medium={size === 'medium'}
  class:large={size === 'large'}
  on:click={onClick}
>
  {label}
</button>

<style>
  button {
    font-family: 'Nunito Sans', 'Helvetica Neue', Helvetica, Arial, sans-serif;
    font-weight: 700;
    border: 0;
    border-radius: 3em;
    cursor: pointer;
    display: inline-block;
    line-height: 1;
  }
  
  .primary {
    color: white;
    background-color: #1ea7fd;
  }
  
  .secondary {
    color: #333;
    background-color: transparent;
    box-shadow: rgba(0, 0, 0, 0.15) 0px 0px 0px 1px inset;
  }
  
  .small {
    font-size: 12px;
    padding: 10px 16px;
  }
  
  .medium {
    font-size: 14px;
    padding: 11px 20px;
  }
  
  .large {
    font-size: 16px;
    padding: 12px 24px;
  }
</style>